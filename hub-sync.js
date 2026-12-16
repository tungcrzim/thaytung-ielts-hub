// Vercel Serverless Function: POST /api/hub-sync
// Nhận sự kiện đồng bộ bảo mật từ 3 phòng Lab (Reading & Listening, Writing, Speaking)
// và ghi vào Cloud Firestore của Hub bằng Firebase Admin SDK (chạy 100% trên gói miễn phí Spark + Vercel Free!).

import crypto from "node:crypto";
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

function getDb() {
  if (!getApps().length) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!raw) {
      throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_JSON environment variable");
    }
    const serviceAccount = JSON.parse(raw);
    initializeApp({ credential: cert(serviceAccount) });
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

function slugifyClassId(codeOrName) {
  const clean = String(codeOrName || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean ? `cls-${clean.slice(0, 40)}` : "cls-int-65";
}

function roundIeltsBand(val) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return null;
  const clamped = Math.min(9, Math.max(1, num));
  return Math.round(clamped * 2) / 2;
}

function makeInitials(name, email) {
  const base = (name || email.split("@")[0] || "HV").trim();
  const parts = base.split(/\s+/);
  return ((parts[0]?.[0] || "H") + (parts[parts.length - 1]?.[0] || "V")).toUpperCase();
}

export default async function handler(req, res) {
  // Basic CORS for health/status checks (actual sync calls come server-to-server from each Lab's server.ts)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-hub-secret");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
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
    const type = body.type === "class_join" ? "class_join" : "attempt";
    const email = normalizeEmail(body.email);
    const lab = ["rl", "wr", "sp"].includes(body.lab) ? body.lab : null;

    if (!email || !email.includes("@")) {
      return res.status(400).json({ ok: false, error: "Valid student email is required" });
    }
    if (!lab) {
      return res.status(400).json({ ok: false, error: "Valid lab ('rl' | 'wr' | 'sp') is required" });
    }

    const db = getDb();
    const studentRef = db.collection("students").doc(email);
    const existingSnap = await studentRef.get();
    const existing = existingSnap.exists ? existingSnap.data() : null;

    const displayName = String(body.displayName || existing?.name || email.split("@")[0]).trim();
    const scores = {
      rl: Number(existing?.scores?.rl || 5.5),
      wr: Number(existing?.scores?.wr || 5.5),
      sp: Number(existing?.scores?.sp || 5.5)
    };

    let resolvedClassId = existing?.classId || "cls-int-65";
    let resolvedClassName = existing?.className || "";

    if (body.classCode || body.className) {
      resolvedClassId = slugifyClassId(body.classCode || body.className);
      resolvedClassName = String(body.className || body.classCode).trim();
      const clsRef = db.collection("classes").doc(resolvedClassId);
      const clsSnap = await clsRef.get();
      if (!clsSnap.exists) {
        await clsRef.set({
          id: resolvedClassId,
          name: resolvedClassName,
          code: String(body.classCode || "").trim(),
          schedule: "Cập nhật lịch học trên Hub",
          nextSession: "Xem trên Google Classroom",
          meetUrl: "https://meet.google.com/",
          classroomUrl: "https://classroom.google.com/",
          syncedFrom: lab,
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp()
        });
      }
    }

    const logs = Array.isArray(existing?.logs) ? [...existing.logs] : [];
    let weekDone = Number(existing?.weekDone || 0);

    if (type === "attempt") {
      const band = roundIeltsBand(body.band);
      if (band !== null) {
        scores[lab] = band;
      }
      weekDone += 1;
      const nowLabel = new Date().toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
      logs.unshift({
        lab,
        title: String(body.title || "Bài luyện mới").slice(0, 120),
        band: band ?? scores[lab],
        date: nowLabel,
        note: String(body.note || "").slice(0, 220),
        source: lab
      });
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
        logs: logs.slice(0, 20),
        lastSyncedLab: lab,
        lastActiveAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      },
      { merge: true }
    );

    return res.status(200).json({ ok: true, email, lab, type, classId: resolvedClassId });
  } catch (err) {
    console.error("[api/hub-sync] Error:", err);
    return res.status(500).json({ ok: false, error: "Internal sync error" });
  }
}
