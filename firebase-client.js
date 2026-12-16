// Firebase Auth (Google Sign-In) + Cloud Firestore bridge for Thầy Tùng IELTS Hub
// Tự động kích hoạt khi bạn điền thông tin `firebase` trong config.js.
// Nếu chưa điền, Hub sẽ tự động chạy ở chế độ Demo local để bạn xem giao diện ngay.

const FIREBASE_VERSION = "11.1.0";

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function isFirebaseConfigured(cfg) {
  return Boolean(cfg && cfg.apiKey && cfg.authDomain && cfg.projectId);
}

async function initHubCloud() {
  const cfg = window.THAYTUNG_HUB_CONFIG?.firebase;
  if (!isFirebaseConfigured(cfg)) {
    window.HubCloud = {
      enabled: false,
      mode: "demo"
    };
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

    async function loadSettings(fallbackSettings) {
      const ref = doc(db, "hubMeta", "settings");
      const snap = await getDoc(ref);
      if (snap.exists()) return snap.data();
      return fallbackSettings;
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
      const [classesSnap, studentsSnap, asgSnap] = await Promise.all([
        getDocs(collection(db, "classes")),
        getDocs(collection(db, "students")),
        getDocs(collection(db, "assignments"))
      ]);
      return {
        classes: classesSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
        students: studentsSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
        assignments: asgSnap.docs.map((d) => ({ id: d.id, ...d.data() }))
      };
    }

    async function loadForStudent(email, displayName, defaultClassId) {
      const emailKey = normalizeEmail(email);
      const [classesSnap, studentSnap, asgSnap] = await Promise.all([
        getDocs(collection(db, "classes")),
        getDoc(doc(db, "students", emailKey)),
        getDocs(collection(db, "assignments"))
      ]);
      const classes = classesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const assignments = asgSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

      let student;
      if (studentSnap.exists()) {
        student = { id: studentSnap.id, ...studentSnap.data() };
      } else {
        const cleanName = displayName || emailKey.split("@")[0];
        const parts = cleanName.trim().split(/\s+/);
        student = {
          id: emailKey,
          name: cleanName,
          initials: ((parts[0]?.[0] || "H") + (parts[parts.length - 1]?.[0] || "V")).toUpperCase(),
          email: emailKey,
          classId: classes[0]?.id || defaultClassId || "cls-int-65",
          target: 6.5,
          weekDone: 0,
          weekGoal: 5,
          streak: 1,
          inactive: 0,
          scores: { rl: 5.5, wr: 5.5, sp: 5.5 },
          note: "Chào mừng bạn đến với Thầy Tùng IELTS Hub!",
          logs: []
        };
        await setDoc(doc(db, "students", emailKey), { ...student, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }, { merge: true });
      }
      return { classes, student, assignments };
    }

    async function upsertStudent(student) {
      const emailKey = normalizeEmail(student.email || student.id);
      if (!emailKey) return;
      const payload = { ...student, id: emailKey, email: emailKey, updatedAt: serverTimestamp() };
      await setDoc(doc(db, "students", emailKey), payload, { merge: true });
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
      await deleteDoc(doc(db, "assignments", asgId));
    }

    async function bootstrapSeedIfEmpty(seed) {
      const existingClasses = await getDocs(collection(db, "classes"));
      if (existingClasses.empty) {
        await Promise.all((seed.classes || []).map((c) => upsertClass(c)));
        await Promise.all((seed.assignments || []).map((a) => upsertAssignment(a)));
      }
      const metaSnap = await getDoc(doc(db, "hubMeta", "settings"));
      if (!metaSnap.exists()) {
        await saveSettings({ teacherEmails: seed.teacherEmails, labs: seed.labs });
      }
    }

    window.HubCloud = {
      enabled: true,
      mode: "firebase",
      auth,
      signInWithGoogle: () => authMod.signInWithPopup(auth, provider),
      signOut: () => authMod.signOut(auth),
      onAuthStateChanged: (cb) => authMod.onAuthStateChanged(auth, cb),
      loadSettings,
      saveSettings,
      loadAllForTeacher,
      loadForStudent,
      upsertStudent,
      upsertClass,
      upsertAssignment,
      removeAssignment,
      bootstrapSeedIfEmpty,
      normalizeEmail
    };

    window.dispatchEvent(new CustomEvent("hub-cloud-ready", { detail: { enabled: true } }));
  } catch (err) {
    console.error("[HubCloud] Failed to initialize Firebase:", err);
    window.HubCloud = { enabled: false, mode: "demo", error: String(err) };
    window.dispatchEvent(new CustomEvent("hub-cloud-ready", { detail: { enabled: false, error: err } }));
  }
}

initHubCloud();
