// Vercel Serverless Function: /api/hub-sync (v4.0 — Production Classroom Sync)
// Key v4.0 upgrades:
//  - Alias-aware class resolution (supports merged classes via aliasCodes so 3 Labs never duplicate classes)
//  - Respects classLockedByTeacher & scoresLockedByTeacher flags set by Teacher on Hub
//  - Untested IELTS skills remain `null` (displayed as "—") instead of fabricating 5.5
//  - Saves `createdAtIso` on every log & `lastActiveAtIso` for real-time Monday-reset weekly & inactivity KPIs
//  - Batched Firestore reads/writes (`db.getAll` + `WriteBatch`) so bulk_sync finishes in <1s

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
  return clean ? `cls-${clean.slice(0, 40)}` : "";
}

function sanitizeDocId(raw) {
  return String(raw || "")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 90);
}

function roundBand(val) {
  if (val === null || val === undefined || val === "") return null;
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
  const legacyRl = roundBand(sc.rl);
  return {
    listening: roundBand(sc.listening) ?? legacyRl,
    reading: roundBand(sc.reading) ?? legacyRl,
    writing: roundBand(sc.writing ?? sc.wr),
    speaking: roundBand(sc.speaking ?? sc.sp)
  };
}

function resolveSkillKey(lab, rawSkill) {
  const s = String(rawSkill || "").trim().toLowerCase();
  if (s === "listening" || s === "reading" || s === "writing" || s === "speaking") return s;
  if (lab === "wr") return "writing";
  if (lab === "sp") return "speaking";
  return "reading";
}

function formatDueLabel(dueDateIso, fallbackDue) {
  if (fallbackDue && String(fallbackDue).trim()) return String(fallbackDue).trim().slice(0, 60);
  if (!dueDateIso) return "Không giới hạn";
  try {
    const d = new Date(dueDateIso);
    if (Number.isNaN(d.getTime())) return String(dueDateIso).slice(0, 60);
    return `Hạn: ${d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" })} · ${d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}`;
  } catch (_) {
    return String(dueDateIso).slice(0, 60);
  }
}

async function loadClassDirectory(db) {
  const snap = await db.collection("classes").get();
  const byId = new Map();
  const byCode = new Map();
  for (const d of snap.docs) {
    const data = { id: d.id, ...(d.data() || {}) };
    byId.set(d.id, data);
    const primary = normalizeClassCode(data.code);
    if (primary) byCode.set(primary, data);
    if (Array.isArray(data.aliasCodes)) {
      for (const al of data.aliasCodes) {
        const norm = normalizeClassCode(al);
        if (norm) byCode.set(norm, data);
      }
    }
  }
  return { byId, byCode };
}

async function recordLabSyncTelemetry(db, lab, info) {
  const nowIso = new Date().toISOString();
  await db.collection("hubMeta").doc("syncStatus").set(
    {
      [lab]: {
        connected: true,
        lastSyncAt: nowIso,
        lastEventType: info.type || "attempt",
        lastSummary: String(info.summary || "Đồng bộ thành công").slice(0, 160),
        syncedCount: FieldValue.increment(Number(info.count || 1))
      },
      updatedAt: FieldValue.serverTimestamp()
    },
    { merge: true }
  );
}

async function ensureClassDoc(db, dir, { classCode, className, lab, schedule, meetUrl, classroomUrl, targetBand }) {
  const code = normalizeClassCode(classCode);
  const existingByCode = code ? dir.byCode.get(code) : null;
  if (existingByCode) {
    return {
      id: existingByCode.id,
      code: existingByCode.code || code,
      name: existingByCode.name || className || code
    };
  }

  const id = slugifyClassId(code || className);
  if (!id) return { id: "", code: "", name: "" };

  const existingById = dir.byId.get(id);
  const ref = db.collection("classes").doc(id);
  if (!existingById) {
    const docData = {
      id,
      code: code || id.replace(/^cls-/, "").toUpperCase(),
      aliasCodes: [],
      name: String(className || code || "Lớp học mới").trim(),
      schedule: String(schedule || "Cập nhật lịch trên Hub"),
      nextSession: "Xem trên Google Classroom",
      meetUrl: String(meetUrl || "https://meet.google.com/"),
      classroomUrl: String(classroomUrl || "https://classroom.google.com/"),
      targetBand: Number(targetBand || 6.5),
      syncedFrom: lab,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    };
    await ref.set(docData);
    dir.byId.set(id, docData);
    if (docData.code) dir.byCode.set(normalizeClassCode(docData.code), docData);
    return { id, code: docData.code, name: docData.name };
  }

  const patch = { updatedAt: FieldValue.serverTimestamp() };
  if (code && !existingById.code) patch.code = code;
  if (className && existingById.name === existingById.code) patch.name = String(className).trim();
  if (schedule && existingById.schedule === "Cập nhật lịch trên Hub") patch.schedule = String(schedule);
  await ref.set(patch, { merge: true });
  return {
    id,
    code: code || existingById.code || "",
    name: String(existingById.name || className || code)
  };
}

async function upsertAssignmentDoc(db, dir, lab, item) {
  const rawId = item.assignmentId || item.id || `${Date.now()}`;
  const docId = sanitizeDocId(`${lab}_${rawId}`);
  let classId = "";
  if (item.classCode || item.className) {
    const cls = await ensureClassDoc(db, dir, {
      classCode: item.classCode,
      className: item.className,
      lab
    });
    classId = cls.id;
  } else if (item.classId) {
    classId = slugifyClassId(item.classId);
  }

  const completedEmails = Array.isArray(item.completedByEmails)
    ? item.completedByEmails.map(normalizeEmail).filter((e) => e.includes("@"))
    : [];

  const ref = db.collection("assignments").doc(docId);
  const snap = await ref.get();
  const existingEmails = Array.isArray(snap.data()?.completedByEmails) ? snap.data().completedByEmails : [];
  const mergedEmails = Array.from(new Set([...existingEmails, ...completedEmails]));

  await ref.set(
    {
      id: docId,
      externalId: String(rawId),
      classId,
      classCode: normalizeClassCode(item.classCode || ""),
      lab,
      skill: item.skill ? resolveSkillKey(lab, item.skill) : null,
      title: String(item.title || "Bài tập từ phòng Lab").slice(0, 140),
      due: formatDueLabel(item.dueDateIso || item.dueAt, item.due),
      dueDateIso: item.dueDateIso || item.dueAt || null,
      done: Boolean(item.done),
      completedByEmails: mergedEmails,
      sourceLab: lab,
      updatedAt: FieldValue.serverTimestamp()
    },
    { merge: true }
  );
  return { id: docId, classId };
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
      version: "4.0",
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

    // 1. Ping
    if (type === "ping") {
      await recordLabSyncTelemetry(db, lab, { type: "ping", summary: "Kiểm tra kết nối thành công", count: 0 });
      return res.status(200).json({ ok: true, pong: true, lab, version: "4.0", serverTime: new Date().toISOString() });
    }

    const dir = await loadClassDirectory(db);

    // 2. Class Created / Updated
    if (type === "class_upsert") {
      const ensured = await ensureClassDoc(db, dir, {
        classCode: body.classCode || body.code,
        className: body.className || body.name,
        lab,
        schedule: body.schedule,
        meetUrl: body.meetUrl,
        classroomUrl: body.classroomUrl,
        targetBand: body.targetBand
      });
      await recordLabSyncTelemetry(db, lab, { type, summary: `Đồng bộ lớp ${ensured.name} (${ensured.code})`, count: 1 });
      return res.status(200).json({ ok: true, type, lab, class: ensured });
    }

    // 3. Homework Assignment Created / Updated
    if (type === "assignment_upsert") {
      const savedAsg = await upsertAssignmentDoc(db, dir, lab, body);
      await recordLabSyncTelemetry(db, lab, { type, summary: `Bài tập mới: ${body.title || savedAsg.id}`, count: 1 });
      return res.status(200).json({ ok: true, type, lab, assignment: savedAsg });
    }

    // 4. Bulk Sync (Batched, alias-aware, lock-respecting, <1s execution)
    if (type === "bulk_sync") {
      const incomingClasses = Array.isArray(body.classes) ? body.classes.slice(0, 60) : [];
      const incomingAssignments = Array.isArray(body.assignments) ? body.assignments.slice(0, 150) : [];
      const incomingStudents = Array.isArray(body.students) ? body.students.slice(0, 250) : [];
      const nowIso = new Date().toISOString();

      const batchGetMap = async (refs) => {
        const out = new Map();
        if (!refs.length) return out;
        for (let i = 0; i < refs.length; i += 100) {
          const snaps = await db.getAll(...refs.slice(i, i + 100));
          for (const snap of snaps) {
            if (snap.exists) out.set(snap.id, snap.data());
          }
        }
        return out;
      };

      const classInputMap = new Map();
      const registerClass = (raw) => {
        const code = normalizeClassCode(raw?.classCode || raw?.code);
        const name = String(raw?.className || raw?.name || "").trim();
        if (!code && !name) return "";
        // Respect existing class alias mapping first!
        const aliasHit = code ? dir.byCode.get(code) : null;
        if (aliasHit) {
          if (!classInputMap.has(aliasHit.id)) {
            classInputMap.set(aliasHit.id, {
              id: aliasHit.id,
              code: aliasHit.code || code,
              name: aliasHit.name || name || code,
              schedule: aliasHit.schedule || raw?.schedule || "",
              meetUrl: aliasHit.meetUrl || raw?.meetUrl || "",
              classroomUrl: aliasHit.classroomUrl || raw?.classroomUrl || "",
              targetBand: Number(aliasHit.targetBand || raw?.targetBand || 6.5),
              existsAlready: true
            });
          }
          return aliasHit.id;
        }
        const id = slugifyClassId(code || name);
        if (!id) return "";
        const prev = classInputMap.get(id) || {};
        classInputMap.set(id, {
          id,
          code: code || prev.code || id.replace(/^cls-/, "").toUpperCase(),
          name: name || prev.name || code || "Lớp học mới",
          schedule: raw?.schedule || prev.schedule || "",
          meetUrl: raw?.meetUrl || prev.meetUrl || "",
          classroomUrl: raw?.classroomUrl || prev.classroomUrl || "",
          targetBand: Number(raw?.targetBand || prev.targetBand || 6.5),
          existsAlready: dir.byId.has(id)
        });
        return id;
      };

      for (const cls of incomingClasses) registerClass(cls);

      const asgInputMap = new Map();
      for (const asg of incomingAssignments) {
        if (!asg?.title) continue;
        const rawId = asg.assignmentId || asg.id || `${Date.now()}_${asgInputMap.size}`;
        const docId = sanitizeDocId(`${lab}_${rawId}`);
        const classId = registerClass(asg) || (asg.classId ? slugifyClassId(asg.classId) : "");
        const completed = Array.isArray(asg.completedByEmails)
          ? asg.completedByEmails.map(normalizeEmail).filter((e) => e.includes("@"))
          : [];
        asgInputMap.set(docId, {
          docId,
          rawId: String(rawId),
          classId,
          classCode: normalizeClassCode(asg.classCode || ""),
          skill: asg.skill ? resolveSkillKey(lab, asg.skill) : null,
          title: String(asg.title).slice(0, 140),
          due: formatDueLabel(asg.dueDateIso || asg.dueAt, asg.due),
          dueDateIso: asg.dueDateIso || asg.dueAt || null,
          done: Boolean(asg.done),
          completed
        });
      }

      const studentInputMap = new Map();
      for (const item of incomingStudents) {
        const email = normalizeEmail(item?.email);
        if (!email || !email.includes("@")) continue;
        const classId = registerClass(item);
        const prev = studentInputMap.get(email);
        if (!prev) {
          studentInputMap.set(email, { ...item, email, _resolvedClassId: classId });
        } else {
          studentInputMap.set(email, {
            ...prev,
            ...item,
            email,
            _resolvedClassId: classId || prev._resolvedClassId,
            displayName: item.displayName || item.name || prev.displayName || prev.name,
            listeningBand: item.listeningBand ?? prev.listeningBand,
            readingBand: item.readingBand ?? prev.readingBand,
            writingBand: item.writingBand ?? prev.writingBand,
            speakingBand: item.speakingBand ?? prev.speakingBand,
            band: item.band ?? prev.band,
            logs: [...(Array.isArray(item.logs) ? item.logs : []), ...(Array.isArray(prev.logs) ? prev.logs : [])].slice(0, 8)
          });
        }
      }

      const asgRefs = Array.from(asgInputMap.keys()).map((id) => db.collection("assignments").doc(id));
      const studentRefs = Array.from(studentInputMap.keys()).map((email) => db.collection("students").doc(email));

      const [existingAsgs, existingStudents] = await Promise.all([
        batchGetMap(asgRefs),
        batchGetMap(studentRefs)
      ]);

      const ops = [];
      const queueSet = (ref, data, merge = true) => ops.push({ ref, data, merge });

      for (const [id, cls] of classInputMap.entries()) {
        const ex = dir.byId.get(id);
        const ref = db.collection("classes").doc(id);
        if (!ex) {
          queueSet(
            ref,
            {
              id,
              code: cls.code,
              aliasCodes: [],
              name: cls.name,
              schedule: cls.schedule || "Cập nhật lịch trên Hub",
              nextSession: "Xem trên Google Classroom",
              meetUrl: cls.meetUrl || "https://meet.google.com/",
              classroomUrl: cls.classroomUrl || "https://classroom.google.com/",
              targetBand: cls.targetBand || 6.5,
              syncedFrom: lab,
              createdAt: FieldValue.serverTimestamp(),
              updatedAt: FieldValue.serverTimestamp()
            },
            false
          );
        } else {
          const patch = { updatedAt: FieldValue.serverTimestamp() };
          if (cls.code && !ex.code) patch.code = cls.code;
          if (cls.name && ex.name === ex.code) patch.name = cls.name;
          if (cls.schedule && ex.schedule === "Cập nhật lịch trên Hub") patch.schedule = cls.schedule;
          queueSet(ref, patch, true);
        }
      }

      for (const [docId, asg] of asgInputMap.entries()) {
        const ex = existingAsgs.get(docId);
        const exEmails = Array.isArray(ex?.completedByEmails) ? ex.completedByEmails : [];
        const mergedEmails = Array.from(new Set([...exEmails, ...asg.completed]));
        queueSet(
          db.collection("assignments").doc(docId),
          {
            id: docId,
            externalId: asg.rawId,
            classId: asg.classId || ex?.classId || "",
            classCode: asg.classCode || ex?.classCode || "",
            lab,
            skill: asg.skill,
            title: asg.title,
            due: asg.due,
            dueDateIso: asg.dueDateIso,
            done: asg.done,
            completedByEmails: mergedEmails,
            sourceLab: lab,
            updatedAt: FieldValue.serverTimestamp()
          },
          true
        );
      }

      for (const [email, item] of studentInputMap.entries()) {
        const existing = existingStudents.get(email) || null;
        const scores = normalizeExistingScores(existing?.scores);

        // Only update skill bands if NOT manually locked by Teacher
        if (!existing?.scoresLockedByTeacher) {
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
        }

        // Respect Teacher class lock OR keep existing valid class so 3 Labs don't hijack each other
        const hasValidExistingClass = Boolean(existing?.classId && dir.byId.has(existing.classId));
        const keepExistingClass = Boolean(existing?.classLockedByTeacher) || hasValidExistingClass;
        const resolvedClassId = keepExistingClass ? existing.classId : (item._resolvedClassId || existing?.classId || "");
        const clsInfo = classInputMap.get(resolvedClassId) || dir.byId.get(resolvedClassId);
        const resolvedClassName = clsInfo?.name || existing?.className || "";

        const existingLogs = Array.isArray(existing?.logs) ? existing.logs : [];
        const incomingLogs = Array.isArray(item.logs)
          ? item.logs.slice(0, 6).map((lg) => ({ ...lg, lab: lg.lab || lab, createdAtIso: lg.createdAtIso || nowIso }))
          : [];
        const mergedLogs = [...incomingLogs, ...existingLogs].slice(0, 30);

        const displayName = String(item.displayName || item.name || existing?.name || email.split("@")[0]).trim();
        queueSet(
          db.collection("students").doc(email),
          {
            id: email,
            email,
            name: displayName,
            initials: existing?.initials || makeInitials(displayName, email),
            classId: resolvedClassId,
            className: resolvedClassName,
            target: Number(existing?.target || item.targetBand || clsInfo?.targetBand || 6.5),
            weekDone: Math.max(Number(existing?.weekDone || 0), Number(item.weekDone || 0)),
            weekGoal: Number(existing?.weekGoal || 3),
            streak: Math.max(Number(existing?.streak || 0), Number(item.streak || 0)),
            scores,
            note: String(item.teacherNote || existing?.note || "Đã đồng bộ dữ liệu từ phòng Lab."),
            logs: mergedLogs,
            lastSyncedLab: lab,
            lastActiveAtIso: item.lastActiveAtIso || existing?.lastActiveAtIso || nowIso,
            updatedAt: FieldValue.serverTimestamp()
          },
          true
        );
      }

      const syncedClasses = classInputMap.size;
      const syncedAssignments = asgInputMap.size;
      const syncedStudents = studentInputMap.size;

      queueSet(
        db.collection("hubMeta").doc("syncStatus"),
        {
          [lab]: {
            connected: true,
            lastSyncAt: nowIso,
            lastEventType: "bulk_sync",
            lastSummary: `Đồng bộ hàng loạt: ${syncedClasses} lớp, ${syncedAssignments} bài tập, ${syncedStudents} học viên`,
            syncedCount: FieldValue.increment(syncedStudents + syncedAssignments)
          },
          updatedAt: FieldValue.serverTimestamp()
        },
        true
      );

      for (let i = 0; i < ops.length; i += 400) {
        const batch = db.batch();
        for (const op of ops.slice(i, i + 400)) {
          if (op.merge) batch.set(op.ref, op.data, { merge: true });
          else batch.set(op.ref, op.data);
        }
        await batch.commit();
      }

      return res.status(200).json({
        ok: true,
        type: "bulk_sync",
        lab,
        syncedClasses,
        syncedAssignments,
        syncedStudents
      });
    }

    // 5. Single Attempt / Homework Submission / Class Join
    const email = normalizeEmail(body.email);
    if (!email || !email.includes("@")) {
      return res.status(400).json({ ok: false, error: "Valid student email is required" });
    }

    const nowIso = new Date().toISOString();
    const studentRef = db.collection("students").doc(email);
    const existingSnap = await studentRef.get();
    const existing = existingSnap.exists ? existingSnap.data() : null;

    const displayName = String(body.displayName || existing?.name || email.split("@")[0]).trim();
    const scores = normalizeExistingScores(existing?.scores);

    const hasValidExistingClass = Boolean(existing?.classId && dir.byId.has(existing.classId));
    let resolvedClassId = existing?.classId || "";
    let resolvedClassName = existing?.className || "";
    if ((body.classCode || body.className) && !existing?.classLockedByTeacher && (!hasValidExistingClass || type === "class_join")) {
      const ensured = await ensureClassDoc(db, dir, {
        classCode: body.classCode,
        className: body.className,
        lab
      });
      if (ensured.id) {
        resolvedClassId = ensured.id;
        resolvedClassName = ensured.name;
      }
    }

    const logs = Array.isArray(existing?.logs) ? [...existing.logs] : [];
    let weekDone = Number(existing?.weekDone || 0);
    let summaryText = `${displayName} tham gia lớp ${resolvedClassName || resolvedClassId || "mới"}`;

    if (type === "attempt") {
      const skillKey = resolveSkillKey(lab, body.skill);
      const band = roundBand(body.band);
      if (band !== null && !existing?.scoresLockedByTeacher) {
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
        createdAtIso: nowIso,
        note: String(body.note || "").slice(0, 260),
        source: lab
      });
      const shownBand = band ?? scores[skillKey];
      summaryText = `${displayName} · ${title}${shownBand !== null ? ` (Band ${shownBand.toFixed(1)})` : ""}`;

      if (body.assignmentId) {
        const asgDocId = sanitizeDocId(`${lab}_${body.assignmentId}`);
        const asgRef = db.collection("assignments").doc(asgDocId);
        const asgSnap = await asgRef.get();
        if (asgSnap.exists) {
          await asgRef.set(
            { completedByEmails: FieldValue.arrayUnion(email), updatedAt: FieldValue.serverTimestamp() },
            { merge: true }
          );
        }
      }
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
        weekGoal: Number(existing?.weekGoal || 3),
        streak: Math.max(1, Number(existing?.streak || 0)),
        scores,
        note: String(body.teacherFeedback || existing?.note || "Dữ liệu đã đồng bộ tự động từ phòng Lab."),
        logs: logs.slice(0, 30),
        lastSyncedLab: lab,
        lastActiveAt: FieldValue.serverTimestamp(),
        lastActiveAtIso: nowIso,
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
