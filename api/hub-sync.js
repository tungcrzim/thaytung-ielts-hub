// Vercel Serverless Function: /api/hub-sync (v2.0)
// Supports:
//  - GET  /api/hub-sync          -> health check
//  - POST /api/hub-sync (ping)   -> verify HUB_SYNC_SECRET & record Lab heartbeat
//  - POST /api/hub-sync (attempt)-> sync single Reading / Listening / Writing / Speaking result by Gmail
//  - POST /api/hub-sync (class_join) -> sync student joining a class by classCode
//  - POST /api/hub-sync (bulk_sync)  -> bulk import existing classes & students from any Lab

import crypto from "node:crypto";
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

function getDb() {
  if (!getApps().length) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!raw) throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_JSON");
    initializeApp({ credential: cert(JSON.parse(raw)) });
  }
  return getFirestore();
}

function safeCompare(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function normalizeClassCode(code) {
  return String(code || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24);
}

function slugifyClassId(codeOrName) {
  const clean = String(codeOrName || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean ? `cls-${clean.slice(0, 40)}` : "cls-int-65";
}

function roundBand(val) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return null;
  return Math.round(Math.min(9, Math.max(1, num)) * 2) / 2;
}

function makeInitials(name, email) {
  const base = (name || email.split("@")[0] || "HV").trim();
  const parts = base.split(/\s+/);
  return ((parts[0]?.[0] || "H") + (parts[parts.length - 1]?.[0] || "V")).toUpperCase();
}

function normalizeExistingScores(existingScores) {
  const sc = existingScores || {};
  const legacyRl = Number(sc.rl || 0);
  return {
    listening: Number(sc.listening || legacyRl || 5.5),
    reading: Number(sc.reading || legacyRl || 5.5),
    writing: Number(sc.writing || sc.wr || 5.5),
    speaking: Number(sc.speaking || sc.sp || 5.5)
  };
}

function resolveSkillKey(lab, rawSkill) {
  const s = String(rawSkill || "").trim().toLowerCase();
  if (s === "listening" || s === "reading" || s === "writing" || s === "speaking") return s;
  if (lab === "wr") return "writing";
  if (lab === "sp") return "speaking";
  return "reading";
}

async function recordLabSyncTelemetry(db, lab, info) {
  const nowIso = new Date().toISOString();
  await db.collection("hubMeta").doc("syncStatus").set(
    {
      [lab]: {
        connected: true,
        lastSyncAt: nowIso,
        lastEventType: info.type || "attempt",
        lastSummary: String(info.summary || "Đồng bộ thành công").slice(0, 140),
        syncedCount: FieldValue.increment(Number(info.count || 1))
      },
      updatedAt: FieldValue.serverTimestamp()
    },
    { merge: true }
  );
}

async function ensureClassDoc(db, { classCode, className, lab, schedule, meetUrl, classroomUrl }) {
  const code = normalizeClassCode(classCode);
  const id = slugifyClassId(code || className);
  const ref = db.collection("classes").doc(id);
  const snap = await ref.get();
  if (!snap.exists) {
    await ref.set({
      id,
      code: code || id.replace(/^cls-/, "").toUpperCase(),
      name: String(className || code || "Lớp học mới").trim(),
      schedule: String(schedule || "Cập nhật lịch trên Hub"),
      nextSession: "Xem trên Google Classroom",
      meetUrl: String(meetUrl || "https://meet.google.com/"),
      classroomUrl: String(classroomUrl || "https://classroom.google.com/"),
      syncedFrom: lab,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
  } else if (code && !snap.data()?.code) {
    await ref.set({ code, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  }
  return { id, code: code || snap.data()?.code || "", name: String(className || snap.data()?.name || code) };
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-hub-secret");

  if (req.method === "OPTIONS") return res.status(204).end();

  if (req.method === "GET") {
    return res.status(200).json({
      ok: true,
      service: "thaytung-ielts-hub-sync",
      version: "2.0",
      configured: Boolean(process.env.HUB_SYNC_SECRET && process.env.FIREBASE_SERVICE_ACCOUNT_JSON)
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const expectedSecret = process.env.HUB_SYNC_SECRET;
  const incomingSecret = req.headers["x-hub-secret"];
  if (!expectedSecret || !safeCompare(incomingSecret, expectedSecret)) {
    return res.status(401).json({ ok: false, error: "Unauthorized sync secret" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const type = String(body.type || "attempt");
    const lab = ["rl", "wr", "sp"].includes(body.lab) ? body.lab : null;
    if (!lab) {
      return res.status(400).json({ ok: false, error: "Valid lab ('rl' | 'wr' | 'sp') is required" });
    }

    const db = getDb();

    // 1. Connection Test (Ping)
    if (type === "ping") {
      await recordLabSyncTelemetry(db, lab, { type: "ping", summary: "Kiểm tra kết nối thành công", count: 0 });
      return res.status(200).json({ ok: true, pong: true, lab, serverTime: new Date().toISOString() });
    }

    // 2. Bulk Sync (Historical classes & students from any Lab)
    if (type === "bulk_sync") {
      const incomingClasses = Array.isArray(body.classes) ? body.classes.slice(0, 60) : [];
      const incomingStudents = Array.isArray(body.students) ? body.students.slice(0, 250) : [];

      for (const cls of incomingClasses) {
        if (cls?.classCode || cls?.className || cls?.name) {
          await ensureClassDoc(db, {
            classCode: cls.classCode || cls.code,
            className: cls.className || cls.name,
            lab,
            schedule: cls.schedule,
            meetUrl: cls.meetUrl,
            classroomUrl: cls.classroomUrl
          });
        }
      }

      let syncedStudents = 0;
      for (const item of incomingStudents) {
        const email = normalizeEmail(item?.email);
        if (!email || !email.includes("@")) continue;

        const studentRef = db.collection("students").doc(email);
        const snap = await studentRef.get();
        const existing = snap.exists ? snap.data() : null;
        const scores = normalizeExistingScores(existing?.scores);

        // Merge only valid scores provided in this bulk item
        const lBand = roundBand(item.listeningBand ?? item.scores?.listening);
        const rBand = roundBand(item.readingBand ?? item.scores?.reading);
        const wBand = roundBand(item.writingBand ?? item.scores?.writing ?? (lab === "wr" ? item.band : null));
        const sBand = roundBand(item.speakingBand ?? item.scores?.speaking ?? (lab === "sp" ? item.band : null));
        if (lBand !== null) scores.listening = lBand;
        if (rBand !== null) scores.reading = rBand;
        if (wBand !== null) scores.writing = wBand;
        if (sBand !== null) scores.speaking = sBand;
        if (lab === "rl" && lBand === null && rBand === null) {
          const fallback = roundBand(item.band);
          if (fallback !== null) {
            scores.reading = fallback;
            scores.listening = fallback;
          }
        }

        let resolvedClassId = existing?.classId || "cls-int-65";
        let resolvedClassName = existing?.className || "";
        if (item.classCode || item.className) {
          const ensured = await ensureClassDoc(db, {
            classCode: item.classCode,
            className: item.className,
            lab
          });
          resolvedClassId = ensured.id;
          resolvedClassName = ensured.name;
        }

        const displayName = String(item.displayName || item.name || existing?.name || email.split("@")[0]).trim();
        await studentRef.set(
          {
            id: email,
            email,
            name: displayName,
            initials: existing?.initials || makeInitials(displayName, email),
            classId: resolvedClassId,
            className: resolvedClassName,
            target: Number(item.targetBand || existing?.target || 6.5),
            weekDone: Math.max(Number(existing?.weekDone || 0), Number(item.weekDone || 0)),
            weekGoal: Number(existing?.weekGoal || 5),
            streak: Math.max(Number(existing?.streak || 0), Number(item.streak || 0)),
            inactive: existing?.inactive ?? 0,
            scores,
            note: existing?.note || "Đã đồng bộ dữ liệu từ phòng Lab.",
            logs: Array.isArray(existing?.logs) ? existing.logs : [],
            lastSyncedLab: lab,
            updatedAt: FieldValue.serverTimestamp()
          },
          { merge: true }
        );
        syncedStudents += 1;
      }

      await recordLabSyncTelemetry(db, lab, {
        type: "bulk_sync",
        summary: `Đồng bộ hàng loạt: ${syncedStudents} học viên, ${incomingClasses.length} lớp`,
        count: syncedStudents
      });

      return res.status(200).json({ ok: true, type: "bulk_sync", lab, syncedStudents, syncedClasses: incomingClasses.length });
    }

    // 3. Single Attempt or Class Join
    const email = normalizeEmail(body.email);
    if (!email || !email.includes("@")) {
      return res.status(400).json({ ok: false, error: "Valid student email is required" });
    }

    const studentRef = db.collection("students").doc(email);
    const existingSnap = await studentRef.get();
    const existing = existingSnap.exists ? existingSnap.data() : null;

    const displayName = String(body.displayName || existing?.name || email.split("@")[0]).trim();
    const scores = normalizeExistingScores(existing?.scores);

    let resolvedClassId = existing?.classId || "cls-int-65";
    let resolvedClassName = existing?.className || "";
    if (body.classCode || body.className) {
      const ensured = await ensureClassDoc(db, {
        classCode: body.classCode,
        className: body.className,
        lab
      });
      resolvedClassId = ensured.id;
      resolvedClassName = ensured.name;
    }

    const logs = Array.isArray(existing?.logs) ? [...existing.logs] : [];
    let weekDone = Number(existing?.weekDone || 0);
    let summaryText = `${displayName} tham gia lớp ${resolvedClassName || resolvedClassId}`;

    if (type === "attempt") {
      const skillKey = resolveSkillKey(lab, body.skill);
      const band = roundBand(body.band);
      if (band !== null) {
        scores[skillKey] = band;
      }
      weekDone += 1;
      const nowLabel = new Date().toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
      const title = String(body.title || "Bài luyện mới").slice(0, 120);
      logs.unshift({
        lab,
        skill: skillKey,
        title,
        band: band ?? scores[skillKey],
        date: nowLabel,
        note: String(body.note || "").slice(0, 220),
        source: lab
      });
      summaryText = `${displayName} · ${title} (Band ${(band ?? scores[skillKey]).toFixed(1)})`;
    }

    await studentRef.set(
      {
        id: email,
        email,
        name: displayName,
        initials: existing?.initials || makeInitials(displayName, email),
        classId: resolvedClassId,
        className: resolvedClassName,
        target: Number(existing?.target || 6.5),
        weekDone,
        weekGoal: Number(existing?.weekGoal || 5),
        streak: Math.max(1, Number(existing?.streak || 0)),
        inactive: 0,
        scores,
        note: existing?.note || "Dữ liệu đã đồng bộ tự động từ phòng Lab.",
        logs: logs.slice(0, 25),
        lastSyncedLab: lab,
        lastActiveAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      },
      { merge: true }
    );

    await recordLabSyncTelemetry(db, lab, { type, summary: summaryText, count: 1 });

    return res.status(200).json({ ok: true, email, lab, type, classId: resolvedClassId, scores });
  } catch (err) {
    console.error("[api/hub-sync] Error:", err);
    return res.status(500).json({ ok: false, error: "Internal sync error" });
  }
}
