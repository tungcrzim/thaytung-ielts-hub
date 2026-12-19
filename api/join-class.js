// Vercel Serverless Function: /api/join-class (v4.0)
// Lets an authenticated Google student unlock their class on Hub by entering a valid Class Code.
// Verifies the student's Firebase ID Token server-side so unverified strangers cannot read class Meet links.

import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

function getAdmin() {
  if (!getApps().length) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!raw) throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_JSON");
    initializeApp({ credential: cert(JSON.parse(raw)) });
  }
  return { auth: getAuth(), db: getFirestore() };
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function normalizeCode(code) {
  return String(code || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24);
}

function makeInitials(name, email) {
  const base = (name || email.split("@")[0] || "HV").trim();
  const parts = base.split(/\s+/);
  return ((parts[0]?.[0] || "H") + (parts[parts.length - 1]?.[0] || "V")).toUpperCase();
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });

  try {
    const authHeader = String(req.headers.authorization || "");
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!idToken) {
      return res.status(401).json({ ok: false, error: "Thiếu xác thực Google. Em hãy đăng nhập lại nhé." });
    }

    const { auth, db } = getAdmin();
    const decoded = await auth.verifyIdToken(idToken);
    const email = normalizeEmail(decoded.email);
    if (!email || !email.includes("@")) {
      return res.status(401).json({ ok: false, error: "Tài khoản không có Gmail hợp lệ." });
    }

    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const code = normalizeCode(body.classCode);
    if (!code) {
      return res.status(400).json({ ok: false, error: "Vui lòng nhập Mã lớp từ Thầy Tùng." });
    }

    // Find matching class by primary code OR merged aliasCodes
    const classesSnap = await db.collection("classes").get();
    let matchedDoc = null;
    for (const d of classesSnap.docs) {
      const data = d.data() || {};
      const primary = normalizeCode(data.code);
      const aliases = Array.isArray(data.aliasCodes) ? data.aliasCodes.map(normalizeCode) : [];
      if (primary === code || aliases.includes(code)) {
        matchedDoc = { id: d.id, ...data };
        break;
      }
    }

    if (!matchedDoc) {
      return res.status(404).json({
        ok: false,
        error: `Không tìm thấy lớp có mã "${code}". Em kiểm tra lại mã lớp từ Thầy Tùng nhé!`
      });
    }

    const studentRef = db.collection("students").doc(email);
    const existingSnap = await studentRef.get();
    const existing = existingSnap.exists ? existingSnap.data() : null;
    const displayName = String(body.displayName || decoded.name || existing?.name || email.split("@")[0]).trim();

    await studentRef.set(
      {
        id: email,
        email,
        name: displayName,
        initials: existing?.initials || makeInitials(displayName, email),
        classId: matchedDoc.id,
        className: matchedDoc.name || code,
        target: Number(existing?.target || matchedDoc.targetBand || 6.5),
        weekDone: Number(existing?.weekDone || 0),
        weekGoal: Number(existing?.weekGoal || 3),
        streak: Number(existing?.streak || 0),
        scores: existing?.scores || { listening: null, reading: null, writing: null, speaking: null },
        note: existing?.note || "Chào mừng em đến với lớp học của Thầy Tùng!",
        logs: Array.isArray(existing?.logs) ? existing.logs : [],
        joinedViaCodeAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      },
      { merge: true }
    );

    return res.status(200).json({
      ok: true,
      classId: matchedDoc.id,
      className: matchedDoc.name || code,
      code: matchedDoc.code || code
    });
  } catch (err) {
    console.error("[api/join-class] Error:", err);
    return res.status(500).json({ ok: false, error: "Không thể xác nhận mã lớp lúc này. Thử lại sau giây lát." });
  }
}
