// Firebase Auth (Google Sign-In) + Cloud Firestore bridge (v4.0 — Production Classroom Security)

const FIREBASE_VERSION = "11.1.0";

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function isFirebaseConfigured(cfg) {
  return Boolean(cfg && cfg.apiKey && cfg.authDomain && cfg.projectId);
}

function cleanBand(v) {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.round(Math.min(9, Math.max(1, n)) * 2) / 2;
}

export function normalizeScores4(sc) {
  const s = sc || {};
  const legacyRl = cleanBand(s.rl);
  return {
    listening: cleanBand(s.listening) ?? legacyRl,
    reading: cleanBand(s.reading) ?? legacyRl,
    writing: cleanBand(s.writing ?? s.wr),
    speaking: cleanBand(s.speaking ?? s.sp)
  };
}

async function initHubCloud() {
  const cfg = window.THAYTUNG_HUB_CONFIG?.firebase;
  if (!isFirebaseConfigured(cfg)) {
    window.HubCloud = { enabled: false, mode: "demo" };
    window.dispatchEvent(new CustomEvent("hub-cloud-ready", { detail: { enabled: false } }));
    return;
  }

  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`)
    ]);

    const app = appMod.initializeApp(cfg);
    const auth = authMod.getAuth(app);
    const db = fsMod.getFirestore(app);
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    const { doc, getDoc, setDoc, deleteDoc, collection, getDocs, query, where, serverTimestamp } = fsMod;

    async function signInWithGoogle() {
      try {
        return await authMod.signInWithPopup(auth, provider);
      } catch (err) {
        if (err && err.code === "auth/popup-blocked") {
          return authMod.signInWithRedirect(auth, provider);
        }
        throw err;
      }
    }

    async function loadSettings(fallbackSettings) {
      const snap = await getDoc(doc(db, "hubMeta", "settings"));
      return snap.exists() ? snap.data() : fallbackSettings;
    }

    async function loadSyncStatus() {
      const snap = await getDoc(doc(db, "hubMeta", "syncStatus"));
      return snap.exists() ? snap.data() : {};
    }

    async function saveSettings(settings) {
      await setDoc(
        doc(db, "hubMeta", "settings"),
        {
          teacherEmails: (settings.teacherEmails || []).map(normalizeEmail),
          labs: settings.labs || {},
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
    }

    async function loadAllForTeacher() {
      const [classesSnap, studentsSnap, asgSnap, syncStatus] = await Promise.all([
        getDocs(collection(db, "classes")),
        getDocs(collection(db, "students")),
        getDocs(collection(db, "assignments")),
        loadSyncStatus()
      ]);
      return {
        classes: classesSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
        students: studentsSnap.docs.map((d) => {
          const raw = d.data();
          return { id: d.id, ...raw, scores: normalizeScores4(raw.scores) };
        }),
        assignments: asgSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
        syncStatus
      };
    }

    async function loadForStudent(email, displayName) {
      const emailKey = normalizeEmail(email);
      const studentSnap = await getDoc(doc(db, "students", emailKey));
      if (!studentSnap.exists() || !studentSnap.data()?.classId) {
        const cleanName = displayName || emailKey.split("@")[0];
        const parts = cleanName.trim().split(/\s+/);
        const raw = studentSnap.exists() ? studentSnap.data() : {};
        return {
          needsClassCode: true,
          classes: [],
          assignments: [],
          student: {
            id: emailKey,
            email: emailKey,
            name: raw.name || cleanName,
            initials: raw.initials || ((parts[0]?.[0] || "H") + (parts[parts.length - 1]?.[0] || "V")).toUpperCase(),
            classId: "",
            target: Number(raw.target || 6.5),
            weekGoal: Number(raw.weekGoal || 3),
            scores: normalizeScores4(raw.scores),
            note: raw.note || "",
            logs: Array.isArray(raw.logs) ? raw.logs : []
          }
        };
      }

      const raw = studentSnap.data();
      const student = { id: studentSnap.id, ...raw, scores: normalizeScores4(raw.scores) };
      const [clsSnap, asgSnap] = await Promise.all([
        getDoc(doc(db, "classes", student.classId)),
        getDocs(query(collection(db, "assignments"), where("classId", "==", student.classId)))
      ]);

      if (!clsSnap.exists()) {
        return { needsClassCode: true, classes: [], assignments: [], student: { ...student, classId: "" } };
      }

      return {
        needsClassCode: false,
        classes: [{ id: clsSnap.id, ...clsSnap.data() }],
        student,
        assignments: asgSnap.docs.map((d) => ({ id: d.id, ...d.data() }))
      };
    }

    async function joinClassByCode(classCode, displayName) {
      const user = auth.currentUser;
      if (!user) throw new Error("Bạn chưa đăng nhập Google.");
      const idToken = await user.getIdToken();
      const resp = await fetch("/api/join-class", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`
        },
        body: JSON.stringify({ classCode, displayName: displayName || user.displayName || "" })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "Mã lớp không hợp lệ.");
      }
      return data;
    }

    async function upsertStudent(student) {
      const emailKey = normalizeEmail(student.email || student.id);
      if (!emailKey) return;
      await setDoc(
        doc(db, "students", emailKey),
        {
          ...student,
          id: emailKey,
          email: emailKey,
          scores: normalizeScores4(student.scores),
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
    }

    async function upsertClass(cls) {
      if (!cls?.id) return;
      await setDoc(doc(db, "classes", cls.id), { ...cls, updatedAt: serverTimestamp() }, { merge: true });
    }

    async function upsertAssignment(asg) {
      if (!asg?.id) return;
      await setDoc(doc(db, "assignments", asg.id), { ...asg, updatedAt: serverTimestamp() }, { merge: true });
    }

    async function removeAssignment(asgId) {
      if (!asgId) return;
      await deleteDoc(doc(db, "assignments", asgId));
    }

    async function removeStudent(studentId) {
      if (!studentId) return;
      await deleteDoc(doc(db, "students", studentId));
    }

    async function removeClass(classId) {
      if (!classId) return;
      await deleteDoc(doc(db, "classes", classId));
    }

    async function bootstrapSeedIfEmpty(seed) {
      const metaSnap = await getDoc(doc(db, "hubMeta", "settings"));
      if (!metaSnap.exists()) {
        await saveSettings({ teacherEmails: seed.teacherEmails, labs: seed.labs });
      }
    }

    window.HubCloud = {
      enabled: true,
      mode: "firebase",
      auth,
      signInWithGoogle,
      signOut: () => authMod.signOut(auth),
      onAuthStateChanged: (cb) => authMod.onAuthStateChanged(auth, cb),
      loadSettings,
      loadSyncStatus,
      saveSettings,
      loadAllForTeacher,
      loadForStudent,
      joinClassByCode,
      upsertStudent,
      upsertClass,
      upsertAssignment,
      removeAssignment,
      removeStudent,
      removeClass,
      bootstrapSeedIfEmpty,
      normalizeEmail,
      normalizeScores4
    };

    window.dispatchEvent(new CustomEvent("hub-cloud-ready", { detail: { enabled: true } }));
  } catch (err) {
    console.error("[HubCloud] Failed to initialize Firebase:", err);
    window.HubCloud = { enabled: false, mode: "demo", error: String(err) };
    window.dispatchEvent(new CustomEvent("hub-cloud-ready", { detail: { enabled: false, error: err } }));
  }
}

initHubCloud();
