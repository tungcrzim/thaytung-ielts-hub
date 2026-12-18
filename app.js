(function () {
  const CFG = window.THAYTUNG_HUB_CONFIG;
  const STORAGE_KEY = "thaytung_editorial_glass_v3";
  const THEME_KEY = "thaytung_editorial_theme";

  const DEMO_STUDENT_EMAILS = new Set([
    "minhanh.ielts@gmail.com",
    "quocbao.tran99@gmail.com",
    "thaovy.le2004@gmail.com",
    "duchuy.pham@gmail.com",
    "hoangyen.vo@gmail.com",
    "minhkhoi.dang@gmail.com"
  ]);
  const DEMO_CLASS_IDS = new Set(["cls-int65", "cls-fnd55"]);
  const DEMO_ASSIGNMENT_IDS = new Set(["a1", "a2", "a3"]);

  const SEED = {
    signedIn: true,
    session: {
      role: "student",
      realRole: "teacher",
      studentId: "st-1",
      teacherName: "Thầy Tùng",
      teacherEmail: CFG.teacherEmails[0] || "tungcr.zim@gmail.com"
    },
    teacherEmails: [...CFG.teacherEmails],
    labs: JSON.parse(JSON.stringify(CFG.labs)),
    syncStatus: {},
    classes: [
      {
        id: "cls-int65",
        code: "INT65",
        name: "Intensive 6.5+",
        schedule: "T3 & T5 · 19:30",
        nextSession: "Tối nay · 19:30",
        meetUrl: "https://meet.google.com/abc-defg-hij",
        classroomUrl: "https://classroom.google.com/"
      },
      {
        id: "cls-fnd55",
        code: "FND55",
        name: "Foundation 5.5",
        schedule: "T2 & T4 · 19:00",
        nextSession: "Thứ 2 · 19:00",
        meetUrl: "https://meet.google.com/xyz-uvwx-klm",
        classroomUrl: "https://classroom.google.com/"
      }
    ],
    assignments: [
      {
        id: "a1",
        classId: "cls-int65",
        lab: "wr",
        title: "Task 2 — Remote Work & Productivity",
        due: "T5 · 23:59",
        done: false,
        completedByEmails: ["quocbao.tran99@gmail.com", "duchuy.pham@gmail.com"]
      },
      {
        id: "a2",
        classId: "cls-int65",
        lab: "sp",
        title: "Part 2 — Describe a Useful Skill",
        due: "T7 · 22:00",
        done: false,
        completedByEmails: ["quocbao.tran99@gmail.com"]
      },
      {
        id: "a3",
        classId: "cls-int65",
        lab: "rl",
        title: "Cambridge Academic #4 (Reading)",
        due: "T2 · 21:00",
        done: false,
        completedByEmails: ["minhanh.ielts@gmail.com", "quocbao.tran99@gmail.com", "duchuy.pham@gmail.com"]
      }
    ],
    students: [
      {
        id: "st-1",
        name: "Nguyễn Minh Anh",
        initials: "MA",
        email: "minhanh.ielts@gmail.com",
        classId: "cls-int65",
        target: 7.0,
        weekDone: 4,
        weekGoal: 5,
        streak: 6,
        inactive: 0,
        scores: { listening: 7.5, reading: 7.0, writing: 6.0, speaking: 6.5 },
        note: "Listening & Reading rất chắc! Tối nay lên Meet thầy chữa kỹ Body 2 Writing nhé.",
        logs: [
          { lab: "wr", skill: "writing", title: "Task 2: Technology", band: 6.0, date: "Hôm qua", note: "TR 6.0 · CC 6.0 · LR 6.5 · GRA 6.0" },
          { lab: "rl", skill: "reading", title: "Academic Reading #4", band: 7.0, date: "2 ngày trước", note: "31/40 câu đúng" }
        ]
      },
      {
        id: "st-2",
        name: "Trần Quốc Bảo",
        initials: "QB",
        email: "quocbao.tran99@gmail.com",
        classId: "cls-int65",
        target: 7.0,
        weekDone: 5,
        weekGoal: 5,
        streak: 9,
        inactive: 0,
        scores: { listening: 7.5, reading: 7.5, writing: 6.5, speaking: 7.0 },
        note: "Tiến độ xuất sắc! Chuyển sang nhóm đề Band 7.5+.",
        logs: [
          { lab: "sp", skill: "speaking", title: "Speaking Mock #4", band: 7.0, date: "Hôm nay", note: "FC 7.0 · LR 7.0 · GRA 6.5 · P 7.5" },
          { lab: "wr", skill: "writing", title: "Task 2: Remote Work", band: 6.5, date: "Hôm qua", note: "TR 6.5 · CC 6.5 · LR 6.5 · GRA 6.5" },
          { lab: "rl", skill: "listening", title: "Listening Full Test #2", band: 7.5, date: "3 ngày trước", note: "34/40 câu đúng" }
        ]
      },
      {
        id: "st-3",
        name: "Lê Thảo Vy",
        initials: "TV",
        email: "thaovy.le2004@gmail.com",
        classId: "cls-int65",
        target: 6.5,
        weekDone: 1,
        weekGoal: 5,
        streak: 0,
        inactive: 5,
        scores: { listening: 6.0, reading: 6.0, writing: 5.5, speaking: 5.5 },
        note: "5 ngày chưa nộp bài — nhắc trên Classroom.",
        logs: [{ lab: "wr", skill: "writing", title: "Task 1: Line Graph", band: 5.5, date: "5 ngày trước", note: "TR 5.5 · CC 5.5 · LR 5.5 · GRA 5.5" }]
      },
      {
        id: "st-4",
        name: "Phạm Đức Huy",
        initials: "DH",
        email: "duchuy.pham@gmail.com",
        classId: "cls-int65",
        target: 6.5,
        weekDone: 3,
        weekGoal: 5,
        streak: 3,
        inactive: 1,
        scores: { listening: 6.5, reading: 6.0, writing: 6.0, speaking: 6.0 },
        note: "Tăng tốc Passage 3 trên Reading & Listening.",
        logs: [
          { lab: "rl", skill: "reading", title: "Cambridge Academic #4", band: 6.0, date: "Hôm qua", note: "25/40 câu đúng" },
          { lab: "wr", skill: "writing", title: "Task 2: Remote Work", band: 6.0, date: "2 ngày trước", note: "TR 6.0 · CC 6.0 · LR 6.0 · GRA 6.0" }
        ]
      },
      {
        id: "st-5",
        name: "Võ Hoàng Yến",
        initials: "HY",
        email: "hoangyen.vo@gmail.com",
        classId: "cls-fnd55",
        target: 6.0,
        weekDone: 4,
        weekGoal: 4,
        streak: 4,
        inactive: 0,
        scores: { listening: 6.0, reading: 5.5, writing: 5.5, speaking: 6.0 },
        note: "Phát âm tiến bộ rõ.",
        logs: [{ lab: "sp", skill: "speaking", title: "Part 1: Daily Routine", band: 6.0, date: "Hôm qua", note: "FC 6.0 · LR 6.0 · GRA 5.5 · P 6.5" }]
      },
      {
        id: "st-6",
        name: "Đặng Minh Khôi",
        initials: "MK",
        email: "minhkhoi.dang@gmail.com",
        classId: "cls-fnd55",
        target: 6.0,
        weekDone: 0,
        weekGoal: 4,
        streak: 0,
        inactive: 6,
        scores: { listening: 5.0, reading: 5.0, writing: 5.0, speaking: 5.0 },
        note: "Hẹn 15 phút Google Meet kèm lại nền tảng.",
        logs: []
      }
    ]
  };

  function normScores(sc) {
    const s = sc || {};
    const legRl = Number(s.rl || 0);
    return {
      listening: Number(s.listening || legRl || 5.5),
      reading: Number(s.reading || legRl || 5.5),
      writing: Number(s.writing || s.wr || 5.5),
      speaking: Number(s.speaking || s.sp || 5.5)
    };
  }

  function load() {
    try {
      const r = localStorage.getItem(STORAGE_KEY);
      if (!r) return JSON.parse(JSON.stringify(SEED));
      const p = JSON.parse(r);
      if (!p || !p.labs || !p.students) return JSON.parse(JSON.stringify(SEED));
      p.students = p.students.map((st) => ({ ...st, scores: normScores(st.scores) }));
      return p;
    } catch (_) {
      return JSON.parse(JSON.stringify(SEED));
    }
  }
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_) {} };

  let store = load();
  const ui = {
    tab: "students", // students | classes | assignments | settings
    cls: "all",
    status: "all",
    q: "",
    sortKey: "overall", // overall | listening | reading | writing | speaking | status | name
    sortDir: "desc",
    asgCls: "all",
    asgLab: "all",
    expandedAsgId: null,
    studentAsgFilter: "pending", // pending | done | all
    cloudUser: null,
    cloudBooting: false,
    previewAsStudent: false,
    apiHealth: null,
    lastTabRect: null
  };

  const cloud = () => window.HubCloud || { enabled: false, mode: "demo" };
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const rb = (n) => Math.round(n * 2) / 2;
  const overall4 = (sc) => {
    const s = normScores(sc);
    return rb((s.listening + s.reading + s.writing + s.speaking) / 4);
  };
  const getSt = () => {
    if (ui.previewAsStudent) {
      return (
        store.students[0] || {
          id: "preview",
          name: "Học viên mẫu (Xem thử)",
          email: "student.preview@gmail.com",
          classId: store.classes[0]?.id || "cls-int65",
          target: 7.0,
          weekDone: 3,
          weekGoal: 5,
          streak: 4,
          scores: { listening: 7.0, reading: 6.5, writing: 6.0, speaking: 6.5 },
          note: "Đây là góc nhìn mô phỏng màn hình Học viên dành cho Giáo viên kiểm tra nhanh.",
          logs: []
        }
      );
    }
    return store.students.find((s) => s.id === store.session.studentId) || store.students[0];
  };
  const getCls = (id) =>
    store.classes.find((c) => c.id === id) ||
    store.classes[0] || {
      id: "default",
      code: "IELTS",
      name: "Lớp chung",
      schedule: "",
      nextSession: "",
      meetUrl: "https://meet.google.com/",
      classroomUrl: "https://classroom.google.com/"
    };
  const isAttn = (s) => (s.inactive || 0) >= 4 || (s.weekDone || 0) / Math.max(1, s.weekGoal || 5) < 0.4;
  const isAsgDone = (a, email) => {
    const em = String(email || "").trim().toLowerCase();
    return Boolean(a?.done) || (Boolean(em) && Array.isArray(a?.completedByEmails) && a.completedByEmails.includes(em));
  };

  function getStudentSyncedLabs(s) {
    const set = new Set();
    if (s.lastSyncedLab) set.add(s.lastSyncedLab);
    (s.logs || []).forEach((lg) => {
      if (lg.lab) set.add(lg.lab);
      else if (lg.skill === "reading" || lg.skill === "listening") set.add("rl");
      else if (lg.skill === "writing") set.add("wr");
      else if (lg.skill === "speaking") set.add("sp");
    });
    return set;
  }

  function labHref(url) {
    try {
      const u = new URL(url);
      if (location.protocol === "http:" || location.protocol === "https:") {
        u.searchParams.set("hub", location.origin + location.pathname);
      }
      return u.toString();
    } catch (_) {
      return url;
    }
  }

  function formatRelativeTime(iso) {
    if (!iso) return "Chưa có tín hiệu";
    try {
      const diffMin = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
      if (diffMin < 1) return "Vừa xong";
      if (diffMin < 60) return `${diffMin} phút trước`;
      const diffH = Math.floor(diffMin / 60);
      if (diffH < 24) return `${diffH} giờ trước`;
      return new Date(iso).toLocaleDateString("vi-VN");
    } catch (_) {
      return iso;
    }
  }

  function copyText(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
    toast(okMsg || "Đã copy!");
  }

  function toast(msg) {
    const w = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    w.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(() => el.remove(), 250);
    }, 2800);
  }

  function bindOpticalGlass(root = document) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const finePointer = !window.matchMedia || window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    root.querySelectorAll(".glass-interactive").forEach((card) => {
      if (card.dataset.glassBound) return;
      card.dataset.glassBound = "1";
      if (!card.querySelector(":scope > .glass-rim")) {
        const rim = document.createElement("span");
        rim.className = "glass-rim";
        rim.setAttribute("aria-hidden", "true");
        card.appendChild(rim);
      }
      if (!finePointer) return;

      let rect = null;
      let crx = 0, cry = 0, cty = 0, trx = 0, try_ = 0, tty = 0;
      let mx = 0, my = 0, cmx = 0, cmy = 0, raf = 0, active = false;

      const step = () => {
        crx += (trx - crx) * 0.16;
        cry += (try_ - cry) * 0.16;
        cty += (tty - cty) * 0.16;
        cmx += (mx - cmx) * 0.22;
        cmy += (my - cmy) * 0.22;
        card.style.setProperty("--rx", `${crx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${cry.toFixed(2)}deg`);
        card.style.setProperty("--ty", `${cty.toFixed(2)}px`);
        card.style.setProperty("--mx", `${cmx.toFixed(1)}px`);
        card.style.setProperty("--my", `${cmy.toFixed(1)}px`);
        const settled =
          !active &&
          Math.abs(crx) < 0.03 &&
          Math.abs(cry) < 0.03 &&
          Math.abs(cty) < 0.05;
        if (!settled) raf = requestAnimationFrame(step);
        else {
          raf = 0;
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
          card.style.setProperty("--ty", "0px");
        }
      };

      card.addEventListener("mouseenter", (e) => {
        rect = card.getBoundingClientRect();
        mx = cmx = e.clientX - rect.left;
        my = cmy = e.clientY - rect.top;
        active = true;
        tty = -5;
        if (!raf) raf = requestAnimationFrame(step);
      });
      card.addEventListener("mousemove", (e) => {
        if (!rect) rect = card.getBoundingClientRect();
        const tx = e.clientX - rect.left;
        const ty = e.clientY - rect.top;
        mx = tx;
        my = ty;
        trx = (ty / rect.height - 0.5) * -4;
        try_ = (tx / rect.width - 0.5) * 4;
        tty = -5;
        if (!raf) raf = requestAnimationFrame(step);
      });
      card.addEventListener("mouseleave", () => {
        active = false;
        rect = null;
        trx = 0;
        try_ = 0;
        tty = 0;
        if (!raf) raf = requestAnimationFrame(step);
      });
    });
  }

  function updateAmbientPause() {
    const drawerOpen = !document.getElementById("studentDrawer")?.classList.contains("hidden");
    const modalOpen = !document.getElementById("modalBackdrop")?.classList.contains("hidden");
    document.body.classList.toggle("ambient-paused", document.hidden || drawerOpen || modalOpen);
  }

  function positionTabIndicator() {
    const bar = document.querySelector(".glass-tabs");
    const ind = bar?.querySelector(".glass-tab-indicator");
    const activeBtn = bar?.querySelector(".glass-tab.active");
    if (!bar || !ind || !activeBtn) return;
    bar.classList.add("has-indicator");
    const targetLeft = activeBtn.offsetLeft;
    const targetWidth = activeBtn.offsetWidth;
    if (ui.lastTabRect) {
      ind.style.transition = "none";
      ind.style.opacity = "1";
      ind.style.width = `${ui.lastTabRect.width}px`;
      ind.style.transform = `translate3d(${ui.lastTabRect.left}px, 0, 0)`;
      ind.getBoundingClientRect();
      ind.style.transition = "";
    }
    requestAnimationFrame(() => {
      ind.style.opacity = "1";
      ind.style.width = `${targetWidth}px`;
      ind.style.transform = `translate3d(${targetLeft}px, 0, 0)`;
      ui.lastTabRect = { left: targetLeft, width: targetWidth };
    });
  }

  function animateNumbers() {
    document.querySelectorAll("[data-count-to]").forEach((el) => {
      const target = Number(el.dataset.countTo);
      const dec = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 600);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(dec) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  async function syncFromCloud() {
    const c = cloud();
    if (!c.enabled || !ui.cloudUser) return;
    try {
      const email = c.normalizeEmail(ui.cloudUser.email);
      const settings = await c.loadSettings({ teacherEmails: CFG.teacherEmails, labs: CFG.labs });
      const teacherList = (settings.teacherEmails && settings.teacherEmails.length ? settings.teacherEmails : CFG.teacherEmails).map(c.normalizeEmail);
      store.teacherEmails = teacherList;
      if (settings.labs) {
        ["rl", "wr", "sp"].forEach((k) => {
          if (settings.labs[k]) store.labs[k] = { ...CFG.labs[k], ...settings.labs[k] };
        });
      }

      const isTeacher = teacherList.includes(email);
      store.signedIn = true;
      store.session.realRole = isTeacher ? "teacher" : "student";

      if (isTeacher) {
        store.session.role = ui.previewAsStudent ? "student" : "teacher";
        store.session.teacherEmail = email;
        store.session.teacherName = ui.cloudUser.displayName || "Thầy Tùng";
        await c.bootstrapSeedIfEmpty(SEED);
        const all = await c.loadAllForTeacher();
        if (all.classes.length) store.classes = all.classes;
        store.students = all.students.map((st) => ({ ...st, scores: normScores(st.scores) }));
        store.assignments = all.assignments;
        store.syncStatus = all.syncStatus || {};
      } else {
        ui.previewAsStudent = false;
        store.session.role = "student";
        const res = await c.loadForStudent(email, ui.cloudUser.displayName, store.classes[0]?.id);
        if (res.classes.length) store.classes = res.classes;
        store.assignments = res.assignments;
        store.students = [{ ...res.student, scores: normScores(res.student.scores) }];
        store.session.studentId = res.student.id;
      }
      save();
    } catch (err) {
      console.error("[Hub] Cloud sync error:", err);
      toast(`Lỗi tải Firestore: ${err?.code || "kiểm tra Firestore Rules"}`);
    } finally {
      ui.cloudBooting = false;
      render();
    }
  }

  function setupCloudListener() {
    const c = cloud();
    if (!c.enabled) return;
    store.signedIn = false;
    ui.cloudBooting = true;
    render();
    c.onAuthStateChanged(async (fbUser) => {
      ui.cloudUser = fbUser || null;
      if (!fbUser) {
        store.signedIn = false;
        ui.previewAsStudent = false;
        ui.cloudBooting = false;
        render();
        return;
      }
      await syncFromCloud();
    });
  }

  const ico = {
    arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    meet: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect width="15" height="14" x="1" y="5" rx="2"/></svg>`,
    room: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="14" x="3" y="4" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    sun: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    out: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`
  };

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    renderDock();
  }

  function renderDock() {
    const isTeacherView = store.signedIn && store.session.role === "teacher" && !ui.previewAsStudent;
    const isRealTeacher = !cloud().enabled || store.session.realRole === "teacher";
    document.body.classList.toggle("mode-teacher", isTeacherView);
    const isDark = document.documentElement.classList.contains("dark");
    const themeBtn = `<button id="themeBtn" type="button" class="icon-btn" title="${isDark ? "Ivory Crystal" : "Obsidian Crystal"}">${isDark ? ico.sun : ico.moon}</button>`;

    const right = document.getElementById("topbarRight");
    if (!store.signedIn || ui.cloudBooting) {
      right.innerHTML = themeBtn;
      document.getElementById("themeBtn").addEventListener("click", toggleTheme);
      return;
    }

    const name = isTeacherView ? store.session.teacherName : getSt()?.name || "Học viên";
    right.innerHTML = `
      ${
        isRealTeacher
          ? `<div class="seg ${isTeacherView ? "is-right" : ""}" role="tablist" title="Giáo viên có thể xem thử giao diện Học viên">
              <span class="seg-thumb" aria-hidden="true"></span>
              <button type="button" data-role="student" class="${!isTeacherView ? "active" : ""}">Học viên</button>
              <button type="button" data-role="teacher" class="${isTeacherView ? "active" : ""}">Giáo viên</button>
            </div>`
          : ""
      }
      <div class="role-capsule ${isTeacherView ? "is-teacher" : ""}">
        <span class="role-dot"></span>
        <span class="role-code">${isTeacherView ? "Giáo viên" : ui.previewAsStudent ? "Xem thử HV" : "Học viên"}</span>
        <span class="role-sep">·</span>
        <span class="role-person">${esc(name)}</span>
      </div>
      ${themeBtn}
      <button id="signOutBtn" type="button" class="icon-btn" title="Đăng xuất">${ico.out}</button>
    `;

    document.getElementById("themeBtn").addEventListener("click", toggleTheme);
    document.getElementById("signOutBtn").addEventListener("click", async () => {
      if (cloud().enabled) {
        await cloud().signOut();
      } else {
        store.signedIn = false;
        save();
      }
      closeDrawer();
      closeModal();
      render();
    });
    document.querySelectorAll("[data-role]").forEach((b) =>
      b.addEventListener("click", () => {
        if (cloud().enabled) {
          ui.previewAsStudent = b.dataset.role === "student";
          store.session.role = ui.previewAsStudent ? "student" : "teacher";
        } else {
          store.session.role = b.dataset.role;
          ui.previewAsStudent = false;
          save();
        }
        closeDrawer();
        closeModal();
        render();
      })
    );
  }

  function renderLoading() {
    return `
      <div class="loading-stage">
        <div class="loading-card glass-panel anim">
          <div class="auth-logo-mark">
            <img class="logo-img logo-light" src="assets/logo-light.jpg" alt="Thầy Tùng IELTS" />
            <img class="logo-img logo-dark" src="assets/logo-dark.jpg" alt="Thầy Tùng IELTS" />
          </div>
          <div class="serif" style="font-size:22px;">Thầy Tùng IELTS</div>
          <div style="display:inline-flex; align-items:center; gap:8px; font-size:11.5px; color:var(--ink-3);" class="mono">
            <span class="spinner-ring" style="width:16px; height:16px; border-width:2px;"></span>
            <span>Đang tải dữ liệu lớp học...</span>
          </div>
        </div>
      </div>`;
  }

  function renderAuth() {
    const c = cloud();
    const logoBadge = `
      <div class="auth-logo-mark">
        <img class="logo-img logo-light" src="assets/logo-light.jpg" alt="Thầy Tùng IELTS" />
        <img class="logo-img logo-dark" src="assets/logo-dark.jpg" alt="Thầy Tùng IELTS" />
      </div>`;
    if (c.enabled) {
      return `
        <div class="auth-stage">
          <div class="auth-panel glass-panel">
            ${logoBadge}
            <div>
              <div class="eyebrow">Firebase Google Auth</div>
              <h1 class="serif" style="margin:6px 0 4px; font-size:30px; font-weight:400;">Thầy Tùng IELTS.</h1>
              <div style="font-size:12.5px; color:var(--ink-3);">Đăng nhập bằng Gmail cá nhân — hệ thống tự nhận diện Giáo viên hoặc Học viên.</div>
            </div>
            <button id="googleSignInBtn" type="button" class="btn btn-ink" style="width:100%; padding:12px;">
              Tiếp tục với Google
            </button>
          </div>
        </div>`;
    }

    return `
      <div class="auth-stage">
        <div class="auth-panel glass-panel">
          ${logoBadge}
          <div>
            <div class="eyebrow">Academy Access · Demo</div>
            <h1 class="serif" style="margin:6px 0 4px; font-size:28px; font-weight:400;">Thầy Tùng IELTS.</h1>
            <div style="font-size:12.5px; color:var(--ink-3);">Đăng nhập bằng Gmail cá nhân</div>
          </div>
          <form id="authForm" style="display:flex; flex-direction:column; gap:10px;">
            <input id="authEmail" type="email" required class="input" placeholder="Nhập Gmail..." value="${esc(CFG.teacherEmails[0] || "tungcr.zim@gmail.com")}" />
            <button type="submit" class="btn btn-ink" style="width:100%;">Tiếp tục với Google</button>
          </form>
          <div class="role-choice-row">
            <button id="goT" type="button" class="role-choice-btn">
              <span class="mono" style="font-size:10.5px; font-weight:800; color:var(--sp);">● GIÁO VIÊN</span>
              <strong class="serif" style="font-size:18px; font-weight:400;">Quản trị lớp</strong>
            </button>
            <button id="goS" type="button" class="role-choice-btn">
              <span class="mono" style="font-size:10.5px; font-weight:800; color:var(--rl);">● HỌC VIÊN</span>
              <strong class="serif" style="font-size:18px; font-weight:400;">Vào học ngay</strong>
            </button>
          </div>
        </div>
      </div>`;
  }

  // ==================== STUDENT VIEW (UPGRADED v3.2) ====================
  function renderStudent() {
    const st = getSt();
    const sc = normScores(st.scores);
    const cls = getCls(st.classId);
    const band = overall4(sc);
    const circ = 2 * Math.PI * 50;
    const offset = circ * (1 - Math.min(1, band / (st.target || 7.0)));
    const asgs = store.assignments.filter((a) => a.classId === st.classId);
    const pendingAsgs = asgs.filter((a) => !isAsgDone(a, st.email));
    const doneAsgs = asgs.filter((a) => isAsgDone(a, st.email));

    // Determine smartest Next Action hint for student
    const skillPairs = [
      ["Listening", sc.listening, "rl"],
      ["Reading", sc.reading, "rl"],
      ["Writing", sc.writing, "wr"],
      ["Speaking", sc.speaking, "sp"]
    ].sort((a, b) => a[1] - b[1]);
    const weakest = skillPairs[0];
    const nextAsg = pendingAsgs[0] || null;
    const priorityHtml = nextAsg
      ? `<div class="priority-strip">
           <span class="priority-dot"></span>
           <span>Ưu tiên tiếp theo: <strong>${esc(nextAsg.title)}</strong> (${esc(nextAsg.due)})</span>
           <a class="btn btn-ink btn-sm" style="margin-left:auto;" href="${esc(labHref((store.labs[nextAsg.lab] || store.labs.wr).url))}" target="_blank" rel="noopener noreferrer">Làm ngay ↗</a>
         </div>`
      : `<div class="priority-strip">
           <span class="priority-dot" style="background:var(--success);"></span>
           <span>Đã hoàn thành hết bài tập! Kỹ năng nên đẩy thêm: <strong>${weakest[0]} (${weakest[1].toFixed(1)} / ${(st.target || 7.0).toFixed(1)})</strong></span>
         </div>`;

    const visibleAsgs =
      ui.studentAsgFilter === "pending" ? pendingAsgs : ui.studentAsgFilter === "done" ? doneAsgs : asgs;

    const labCards = ["rl", "wr", "sp"]
      .map((id, i) => {
        const l = store.labs[id];
        const bandText =
          id === "rl"
            ? `L ${sc.listening.toFixed(1)} · R ${sc.reading.toFixed(1)}`
            : id === "wr"
            ? sc.writing.toFixed(1)
            : sc.speaking.toFixed(1);
        const numericBand = id === "rl" ? rb((sc.listening + sc.reading) / 2) : id === "wr" ? sc.writing : sc.speaking;
        const pct = Math.min(100, Math.round((numericBand / (st.target || 7.0)) * 100));
        const maint = l.status === "maintenance";
        const labPendingCount = pendingAsgs.filter((a) => a.lab === id).length;
        return `
          <article class="lab-card glass-panel glass-interactive anim d${i + 1}" data-lab="${id}">
            <div class="lab-art-frame">
              <img class="lab-art-img" src="${esc(l.image)}" alt="${esc(l.name)}" loading="lazy" decoding="async" />
              <div class="lab-art-overlay">
                <span class="art-pill">0${i + 1} / LAB</span>
                <span class="art-band-pill" style="${id === "rl" ? "font-family:var(--mono); font-size:12px; font-weight:700;" : ""}">${bandText}</span>
              </div>
              ${labPendingCount ? `<span class="art-bottom-badge">${labPendingCount} BÀI CHỜ</span>` : ""}
            </div>
            <div class="lab-content">
              <div>
                <h3 class="lab-title">${esc(l.name)}</h3>
                <p class="lab-tag">${esc(l.tagline)}</p>
              </div>
              <div class="hairline-meter"><span style="width:${pct}%"></span></div>
              <div class="lab-foot">
                <a class="lab-link ${maint ? "disabled" : ""}" href="${esc(labHref(l.url))}" target="_blank" rel="noopener noreferrer">
                  <span>${maint ? "Đang bảo trì" : "Mở phòng Lab"}</span>
                  <span class="arr-circle">${ico.arrow}</span>
                </a>
                <button type="button" class="icon-btn" data-log="${id}" title="Ghi nhanh điểm">+</button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    return `
      <div class="stack">
        ${
          ui.previewAsStudent
            ? `<div class="glass-panel" style="border-radius:18px; padding:10px 16px; display:flex; justify-content:space-between; align-items:center; gap:10px; font-size:12.5px;">
                <span>Đang xem thử góc nhìn <strong>Học viên</strong> (tài khoản thật của bạn là Giáo viên).</span>
                <button type="button" id="exitPreviewBtn" class="btn btn-ink btn-sm">Quay lại Giáo viên</button>
              </div>`
            : ""
        }
        <section class="hero-grid">
          <div class="hero-main glass-panel glass-interactive anim">
            <div>
              <div class="eyebrow"><span class="role-dot" style="background:var(--student-dot);"></span>Học viên · ${esc(cls.name)} ${cls.code ? `(${esc(cls.code)})` : ""}</div>
              <h1 class="hero-h1">Chào ${esc(st.name)}.</h1>
              <div class="hero-sub"><span>${esc(cls.schedule)}</span><span>·</span><span>Buổi tới: ${esc(cls.nextSession)}</span><span>·</span><span>Tuần ${st.weekDone || 0}/${st.weekGoal || 5}</span></div>
            </div>
            ${priorityHtml}
            <div class="btn-row">
              <a class="btn btn-meet" href="${esc(cls.meetUrl)}" target="_blank" rel="noopener noreferrer">${ico.meet} Google Meet</a>
              <a class="btn btn-glass" href="${esc(cls.classroomUrl)}" target="_blank" rel="noopener noreferrer">${ico.room} Classroom</a>
            </div>
          </div>

          <div class="dial-card glass-panel glass-interactive anim d1">
            <div class="dial-wrap">
              <svg class="dial-svg" viewBox="0 0 116 116">
                <circle class="dial-track" cx="58" cy="58" r="50" />
                <circle id="dialArc" class="dial-arc" cx="58" cy="58" r="50" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${circ.toFixed(1)}" data-target="${offset.toFixed(1)}" />
              </svg>
              <div class="dial-center">
                <span class="dial-num" data-count-to="${band}" data-decimals="1">0.0</span>
                <span class="dial-cap">/ ${(st.target || 7.0).toFixed(1)}</span>
              </div>
            </div>
            <div class="skill-mini-bars" style="gap:8px;">
              ${[
                ["Listening", sc.listening, "var(--rl)"],
                ["Reading", sc.reading, "var(--rl)"],
                ["Writing", sc.writing, "var(--wr)"],
                ["Speaking", sc.speaking, "var(--sp)"]
              ]
                .map(
                  ([lbl, val, col]) => `
                <div class="mini-bar-row">
                  <div class="mini-bar-top"><span>${lbl}</span><strong style="color:${col};">${val.toFixed(1)}</strong></div>
                  <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${Math.round((val / 9) * 100)}%; background:${col};"></div></div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="labs-grid">${labCards}</section>

        <section class="bento-2">
          <div class="glass-panel panel-pad anim d3">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
              <div class="section-kicker" style="margin:0;"><span>Bài tập tuần</span></div>
              <div class="pill-strip">
                <button type="button" class="filter-pill ${ui.studentAsgFilter === "pending" ? "active" : ""}" data-st-asg="pending">Chờ làm <span class="pill-cnt">${pendingAsgs.length}</span></button>
                <button type="button" class="filter-pill ${ui.studentAsgFilter === "done" ? "active" : ""}" data-st-asg="done">Đã nộp <span class="pill-cnt">${doneAsgs.length}</span></button>
                <button type="button" class="filter-pill ${ui.studentAsgFilter === "all" ? "active" : ""}" data-st-asg="all">Tất cả <span class="pill-cnt">${asgs.length}</span></button>
              </div>
            </div>
            <div id="studentAsgHost">${renderStudentAsgsHtml(st, asgs)}</div>
          </div>

          <div class="glass-panel panel-pad anim d4" style="display:flex; flex-direction:column; gap:14px;">
            <div class="section-kicker" style="margin:0;"><span>Nhận xét từ Thầy</span><span>LIVE</span></div>
            <blockquote class="editorial-quote">“${esc(st.note || "Tiếp tục giữ vững nhịp luyện tập nhé!")}”</blockquote>
            <div style="margin-top:auto;">
              ${(st.logs || [])
                .slice(0, 3)
                .map(
                  (lg) => `
                  <div class="stat-line" style="align-items:flex-start;">
                    <div>
                      <div>${esc(lg.title)}</div>
                      ${lg.note ? `<div class="mono" style="font-size:10.5px; color:var(--ink-3); margin-top:2px;">${esc(lg.note)}</div>` : ""}
                    </div>
                    <strong>${Number(lg.band || 0).toFixed(1)}</strong>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        </section>
      </div>`;
  }

  function renderStudentAsgsHtml(st, asgs) {
    const pendingAsgs = asgs.filter((a) => !isAsgDone(a, st.email));
    const doneAsgs = asgs.filter((a) => isAsgDone(a, st.email));
    const visibleAsgs =
      ui.studentAsgFilter === "pending" ? pendingAsgs : ui.studentAsgFilter === "done" ? doneAsgs : asgs;
    return (
      visibleAsgs
        .map((a) => {
          const l = store.labs[a.lab] || store.labs.wr;
          const done = isAsgDone(a, st.email);
          return `
            <div class="task-line">
              <div>
                <strong style="font-size:13.5px;">${esc(a.title)}</strong>
                <div class="mono" style="font-size:11px; color:var(--ink-3); margin-top:2px;">${esc(l.shortName)} · ${done ? "Đã nộp" : esc(a.due)}</div>
              </div>
              <a class="btn ${done ? "btn-glass" : "btn-ink"} btn-sm" href="${esc(labHref(l.url))}" target="_blank" rel="noopener noreferrer">${done ? "Đã nộp ✓" : "Làm ↗"}</a>
            </div>`;
        })
        .join("") ||
      `<div style="font-size:12.5px; color:var(--ink-3); padding:8px 0;">${
        ui.studentAsgFilter === "pending" ? "Tuyệt vời — bạn không còn bài tập nào đang chờ!" : "Chưa có bài tập trong mục này."
      }</div>`
    );
  }

  // ==================== TEACHER VIEW (UPGRADED v3.4 SPA PARTIAL PATCHING) ====================
  function getFilteredSortedStudents() {
    const qLower = ui.q.trim().toLowerCase();
    const list = store.students.filter((s) => {
      if (ui.cls !== "all" && s.classId !== ui.cls) return false;
      if (ui.status === "attn" && !isAttn(s)) return false;
      if (ui.status === "ok" && isAttn(s)) return false;
      if (qLower && !String(s.name || "").toLowerCase().includes(qLower) && !String(s.email || "").toLowerCase().includes(qLower)) return false;
      return true;
    });
    const dir = ui.sortDir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      const sa = normScores(a.scores);
      const sb = normScores(b.scores);
      let va, vb;
      switch (ui.sortKey) {
        case "listening": va = sa.listening; vb = sb.listening; break;
        case "reading": va = sa.reading; vb = sb.reading; break;
        case "writing": va = sa.writing; vb = sb.writing; break;
        case "speaking": va = sa.speaking; vb = sb.speaking; break;
        case "status": va = isAttn(a) ? 0 : 1; vb = isAttn(b) ? 0 : 1; break;
        case "name": return dir * String(a.name || "").localeCompare(String(b.name || ""), "vi");
        default: va = overall4(sa); vb = overall4(sb);
      }
      if (va !== vb) return (va - vb) * dir;
      return String(a.name || "").localeCompare(String(b.name || ""), "vi");
    });
    return list;
  }

  function renderStudentsListHtml() {
    const filtered = getFilteredSortedStudents();
    const sortArrow = (k) => (ui.sortKey === k ? (ui.sortDir === "asc" ? " ▲" : " ▼") : "");
    const sortCls = (k) => `sortable ${ui.sortKey === k ? "is-sorted" : ""}`;

    const rowsHtml = filtered.length
      ? filtered
          .map((s, idx) => {
            const sc = normScores(s.scores);
            const at = isAttn(s);
            const c = getCls(s.classId);
            const labs = getStudentSyncedLabs(s);
            const dots = `<span class="lab-dots" title="Lab đã đồng bộ: ${
              [labs.has("rl") ? "Reading & Listening" : "", labs.has("wr") ? "Writing" : "", labs.has("sp") ? "Speaking" : ""].filter(Boolean).join(", ") || "Chưa có"
            }">
              <span class="lab-dot ${labs.has("rl") ? "on-rl" : ""}"></span>
              <span class="lab-dot ${labs.has("wr") ? "on-wr" : ""}"></span>
              <span class="lab-dot ${labs.has("sp") ? "on-sp" : ""}"></span>
            </span>`;
            return `
              <tr data-st="${esc(s.id)}" style="animation-delay:${Math.min(idx, 9) * 24}ms;">
                <td class="mono" style="color:var(--ink-3);">${String(idx + 1).padStart(2, "0")}</td>
                <td>
                  <strong style="display:inline-flex; align-items:center;">${esc(s.name)}${dots}</strong>
                  <div style="font-size:11.5px; color:var(--ink-3);">${esc(s.email)}</div>
                </td>
                <td style="color:var(--ink-2);">${esc(c?.name || s.className || "Chung")}</td>
                <td><span class="band-tag" style="background:var(--rl-soft); color:var(--rl);">${sc.listening.toFixed(1)}</span></td>
                <td><span class="band-tag" style="background:var(--rl-soft); color:var(--rl);">${sc.reading.toFixed(1)}</span></td>
                <td><span class="band-tag" style="background:var(--wr-soft); color:var(--wr);">${sc.writing.toFixed(1)}</span></td>
                <td><span class="band-tag" style="background:var(--sp-soft); color:var(--sp);">${sc.speaking.toFixed(1)}</span></td>
                <td class="mono"><strong>${overall4(sc).toFixed(1)}</strong><span style="color:var(--ink-3);">/${Number(s.target || 6.5).toFixed(1)}</span></td>
                <td><span class="status-tag" style="background:${at ? "var(--danger-soft)" : "var(--success-soft)"}; color:${at ? "var(--danger)" : "var(--success)"};">${at ? "Cần chú ý" : "Ổn định"}</span></td>
              </tr>`;
          })
          .join("")
      : `<tr><td colspan="9" style="text-align:center; padding:28px; color:var(--ink-3);">Chưa có học viên nào khớp bộ lọc.</td></tr>`;

    const cardsHtml = filtered.length
      ? filtered
          .map((s) => {
            const sc = normScores(s.scores);
            const at = isAttn(s);
            const c = getCls(s.classId);
            const labs = getStudentSyncedLabs(s);
            return `
              <div class="glass-panel st-card" data-st="${esc(s.id)}">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                  <div>
                    <strong>${esc(s.name)}</strong>
                    <span class="lab-dots">
                      <span class="lab-dot ${labs.has("rl") ? "on-rl" : ""}"></span>
                      <span class="lab-dot ${labs.has("wr") ? "on-wr" : ""}"></span>
                      <span class="lab-dot ${labs.has("sp") ? "on-sp" : ""}"></span>
                    </span>
                    <div style="font-size:11.5px; color:var(--ink-3); margin-top:2px;">${esc(c?.name || "Chung")} · ${esc(s.email)}</div>
                  </div>
                  <span class="status-tag" style="background:${at ? "var(--danger-soft)" : "var(--success-soft)"}; color:${at ? "var(--danger)" : "var(--success)"};">${at ? "Cần chú ý" : `${overall4(sc).toFixed(1)}/${Number(s.target || 6.5).toFixed(1)}`}</span>
                </div>
                <div class="st-card-scores">
                  <div class="st-mini-score" style="background:var(--rl-soft); color:var(--rl);"><span>L</span>${sc.listening.toFixed(1)}</div>
                  <div class="st-mini-score" style="background:var(--rl-soft); color:var(--rl);"><span>R</span>${sc.reading.toFixed(1)}</div>
                  <div class="st-mini-score" style="background:var(--wr-soft); color:var(--wr);"><span>W</span>${sc.writing.toFixed(1)}</div>
                  <div class="st-mini-score" style="background:var(--sp-soft); color:var(--sp);"><span>S</span>${sc.speaking.toFixed(1)}</div>
                </div>
              </div>`;
          })
          .join("")
      : `<div class="glass-panel panel-pad" style="text-align:center; color:var(--ink-3);">Chưa có học viên nào khớp bộ lọc.</div>`;

    return `
      <div class="glass-panel table-panel">
        <table class="tbl">
          <thead>
            <tr>
              <th>#</th>
              <th class="${sortCls("name")}" data-sort="name">Học viên${sortArrow("name")}</th>
              <th>Lớp</th>
              <th class="${sortCls("listening")}" data-sort="listening">Listening${sortArrow("listening")}</th>
              <th class="${sortCls("reading")}" data-sort="reading">Reading${sortArrow("reading")}</th>
              <th class="${sortCls("writing")}" data-sort="writing">Writing${sortArrow("writing")}</th>
              <th class="${sortCls("speaking")}" data-sort="speaking">Speaking${sortArrow("speaking")}</th>
              <th class="${sortCls("overall")}" data-sort="overall">Overall${sortArrow("overall")}</th>
              <th class="${sortCls("status")}" data-sort="status">Trạng thái${sortArrow("status")}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <div class="mobile-cards">${cardsHtml}</div>`;
  }

  function bindStudentsListEvents() {
    document.querySelectorAll("[data-st]").forEach((el) => el.addEventListener("click", () => openDrawer(el.dataset.st)));
    document.querySelectorAll("[data-sort]").forEach((th) =>
      th.addEventListener("click", () => {
        const key = th.dataset.sort;
        if (ui.sortKey === key) ui.sortDir = ui.sortDir === "desc" ? "asc" : "desc";
        else {
          ui.sortKey = key;
          ui.sortDir = key === "name" ? "asc" : "desc";
        }
        const host = document.getElementById("studentsListHost");
        if (host) {
          host.innerHTML = renderStudentsListHtml();
          bindStudentsListEvents();
        }
      })
    );
  }

  function countDemoData() {
    const demoStudents = store.students.filter((s) => DEMO_STUDENT_EMAILS.has(String(s.email || "").toLowerCase()));
    const demoClasses = store.classes.filter((c) => DEMO_CLASS_IDS.has(c.id));
    const demoAssignments = store.assignments.filter((a) => DEMO_ASSIGNMENT_IDS.has(a.id));
    return {
      students: demoStudents,
      classes: demoClasses,
      assignments: demoAssignments,
      total: demoStudents.length + demoClasses.length + demoAssignments.length
    };
  }

  function renderTeacherPanelHtml() {
    const attn = store.students.filter(isAttn).length;
    let panel = "";

    // TAB 1: HỌC VIÊN
    if (ui.tab === "students") {
      panel = `
        <div class="stack panel-swap" style="gap:14px;">
          <div class="pill-strip">
            <button type="button" class="filter-pill ${ui.cls === "all" ? "active" : ""}" data-cls-pill="all">
              Tất cả lớp <span class="pill-cnt">${store.students.length}</span>
            </button>
            ${store.classes
              .map((c) => {
                const cnt = store.students.filter((s) => s.classId === c.id).length;
                return `<button type="button" class="filter-pill ${ui.cls === c.id ? "active" : ""}" data-cls-pill="${esc(c.id)}">
                  ${esc(c.name)} <span class="pill-cnt">${cnt}</span>
                </button>`;
              })
              .join("")}
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:space-between; align-items:center;">
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <input id="qIn" type="search" class="input" placeholder="Tìm tên hoặc Gmail học viên..." value="${esc(ui.q)}" style="min-width:230px;" />
              <select id="stSel" class="select">
                <option value="all" ${ui.status === "all" ? "selected" : ""}>Mọi trạng thái</option>
                <option value="attn" ${ui.status === "attn" ? "selected" : ""}>Cần chú ý (${attn})</option>
                <option value="ok" ${ui.status === "ok" ? "selected" : ""}>Ổn định</option>
              </select>
              <span class="mono" style="font-size:11px; color:var(--ink-3); display:inline-flex; align-items:center; gap:8px; padding-left:4px;">
                <span><span class="lab-dot on-rl"></span> Reading &amp; Listening</span>
                <span><span class="lab-dot on-wr"></span> Writing</span>
                <span><span class="lab-dot on-sp"></span> Speaking</span>
              </span>
            </div>
            <button id="bulkImportBtn" type="button" class="btn btn-glass btn-sm">↑ Nhập nhanh danh sách</button>
          </div>

          <div id="studentsListHost">${renderStudentsListHtml()}</div>
        </div>`;

      // TAB 2: LỚP & MEET
    } else if (ui.tab === "classes") {
      panel = `
        <div class="stack panel-swap" style="gap:16px;">
          <div style="display:flex; justify-content:flex-end;">
            <button id="addClassBtn" type="button" class="btn btn-ink btn-sm">+ Tạo lớp mới</button>
          </div>
          <div class="bento-2" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));">
            ${store.classes
              .map((c) => {
                const stCount = store.students.filter((st) => st.classId === c.id).length;
                const asgCount = store.assignments.filter((a) => a.classId === c.id).length;
                return `
                  <div class="glass-panel panel-pad" style="display:flex; flex-direction:column; gap:14px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                      <div>
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                          <h3 class="serif" style="margin:0; font-size:22px; font-weight:400;">${esc(c.name)}</h3>
                          ${
                            c.code
                              ? `<button type="button" class="band-tag" data-copy-code="${esc(c.code)}" style="border:1px solid var(--glass-border); background:var(--glass-subtle); cursor:pointer;" title="Bấm để copy mã lớp">MÃ: ${esc(c.code)}</button>`
                              : ""
                          }
                        </div>
                        <div class="mono" style="font-size:11.5px; color:var(--ink-3); margin-top:4px;">${esc(c.schedule)} · ${stCount} học viên · ${asgCount} bài tập</div>
                      </div>
                      <button type="button" class="btn btn-glass btn-sm" data-edit-cls="${esc(c.id)}">Sửa</button>
                    </div>
                    <div class="btn-row">
                      <button type="button" class="btn btn-ink btn-sm" data-jump-cls="${esc(c.id)}">Xem ${stCount} HV →</button>
                      <a class="btn btn-meet btn-sm" href="${esc(c.meetUrl)}" target="_blank" rel="noopener noreferrer">${ico.meet} Meet</a>
                      <a class="btn btn-glass btn-sm" href="${esc(c.classroomUrl)}" target="_blank" rel="noopener noreferrer">${ico.room} Classroom</a>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
        </div>`;

      // TAB 3: BÀI TẬP (DEDICATED HOMEWORK TRACKER)
    } else if (ui.tab === "assignments") {
      const filteredAsgs = store.assignments.filter((a) => {
        if (ui.asgCls !== "all" && a.classId !== ui.asgCls) return false;
        if (ui.asgLab !== "all" && a.lab !== ui.asgLab) return false;
        return true;
      });
      panel = `
        <div class="stack panel-swap" style="gap:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div class="pill-strip">
              ${[
                ["all", "Tất cả Lab"],
                ["rl", "Reading & Listening"],
                ["wr", "Writing"],
                ["sp", "Speaking"]
              ]
                .map(
                  ([k, lbl]) =>
                    `<button type="button" class="filter-pill ${ui.asgLab === k ? "active" : ""}" data-asg-lab="${k}">${lbl}</button>`
                )
                .join("")}
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <select id="asgClsSel" class="select">
                <option value="all">Tất cả lớp</option>
                ${store.classes.map((c) => `<option value="${esc(c.id)}" ${ui.asgCls === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
              </select>
              <button id="asgNewBtn" type="button" class="btn btn-ink btn-sm">+ Giao bài</button>
            </div>
          </div>

          <div class="stack" style="gap:12px;">
            ${
              filteredAsgs.length
                ? filteredAsgs
                    .map((a) => {
                      const l = store.labs[a.lab] || store.labs.wr;
                      const cls = getCls(a.classId);
                      const classStudents = store.students.filter((st) => st.classId === a.classId);
                      const submitted = classStudents.filter((st) => isAsgDone(a, st.email));
                      const missing = classStudents.filter((st) => !isAsgDone(a, st.email));
                      const totalCls = classStudents.length;
                      const doneCount = totalCls ? submitted.length : (Array.isArray(a.completedByEmails) ? a.completedByEmails.length : 0);
                      const pct = totalCls ? Math.round((doneCount / totalCls) * 100) : 0;
                      const expanded = ui.expandedAsgId === a.id;
                      const labColor = a.lab === "rl" ? "var(--rl)" : a.lab === "sp" ? "var(--sp)" : "var(--wr)";
                      const labSoft = a.lab === "rl" ? "var(--rl-soft)" : a.lab === "sp" ? "var(--sp-soft)" : "var(--wr-soft)";

                      return `
                        <div class="glass-panel asg-card">
                          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
                            <div>
                              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                                <span class="band-tag" style="background:${labSoft}; color:${labColor};">${esc(l.shortName)}</span>
                                <span class="mono" style="font-size:11px; color:var(--ink-3);">Lớp ${esc(cls.name)} · ${esc(a.due)}</span>
                              </div>
                              <h3 class="serif" style="margin:6px 0 0; font-size:20px; font-weight:400;">${esc(a.title)}</h3>
                            </div>
                            <div class="btn-row">
                              <button type="button" class="btn btn-glass btn-sm" data-toggle-asg="${esc(a.id)}">
                                ${expanded ? "Thu gọn ▲" : `Đã nộp ${doneCount}/${totalCls || doneCount} ▼`}
                              </button>
                              <a class="btn btn-glass btn-sm" href="${esc(labHref(l.url))}" target="_blank" rel="noopener noreferrer">Mở Lab ↗</a>
                              <button type="button" class="btn btn-danger btn-sm" data-del-asg="${esc(a.id)}" title="Xóa bài tập này">Xóa</button>
                            </div>
                          </div>

                          <div class="asg-progress-track"><div class="asg-progress-fill" style="width:${pct}%;"></div></div>

                          ${
                            expanded
                              ? `<div class="asg-roster">
                                   <div class="roster-box">
                                     <strong style="color:var(--success);">✓ Đã nộp (${submitted.length})</strong>
                                     <div class="roster-chips">
                                       ${submitted.map((st) => `<span class="roster-chip">${esc(st.name)}</span>`).join("") || `<span style="color:var(--ink-3);">Chưa có học viên nộp</span>`}
                                     </div>
                                   </div>
                                   <div class="roster-box">
                                     <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                                       <strong style="color:var(--danger);">○ Chưa nộp (${missing.length})</strong>
                                       ${missing.length ? `<button type="button" class="btn btn-glass btn-sm" style="padding:3px 9px; font-size:11px;" data-remind-asg="${esc(a.id)}">Copy nhắc nhóm</button>` : ""}
                                     </div>
                                     <div class="roster-chips">
                                       ${missing.map((st) => `<span class="roster-chip">${esc(st.name)}</span>`).join("") || `<span style="color:var(--success);">Cả lớp đã nộp đủ!</span>`}
                                     </div>
                                   </div>
                                 </div>`
                              : ""
                          }
                        </div>`;
                    })
                    .join("")
                : `<div class="glass-panel panel-pad" style="text-align:center; color:var(--ink-3);">Chưa có bài tập nào khớp bộ lọc.</div>`
            }
          </div>
        </div>`;

      // TAB 4: CÀI ĐẶT & ĐỒNG BỘ (MERGED SYNC + 3 LABS + ACCESS + CLEAN DEMO)
    } else {
      const originUrl = location.protocol.startsWith("http") ? location.origin : "https://thaytung-ielts-hub.vercel.app";
      const syncEndpoint = `${originUrl}/api/hub-sync`;
      const demoInfo = countDemoData();

      panel = `
        <div class="stack panel-swap" style="gap:18px;">
          <!-- 1. Trạng thái đồng bộ 3 Lab -->
          <div class="labs-grid">
            ${["rl", "wr", "sp"]
              .map((id, i) => {
                const l = store.labs[id];
                const info = store.syncStatus?.[id] || null;
                const ok = Boolean(info && info.connected);
                return `
                  <div class="glass-panel panel-pad" style="display:flex; flex-direction:column; gap:10px;">
                    <div class="section-kicker" style="margin:0;">
                      <span>0${i + 1} / ${esc(l.shortName)}</span>
                      <span style="color:${ok ? "var(--success)" : "var(--ink-3)"};">${ok ? "● ĐÃ KẾT NỐI" : "○ CHỜ TÍN HIỆU"}</span>
                    </div>
                    <div style="font-size:12.5px; color:var(--ink-2);">
                      <div>Lần gần nhất: <strong class="mono">${formatRelativeTime(info?.lastSyncAt)}</strong></div>
                      <div style="margin-top:4px; color:var(--ink-3);">${esc(info?.lastSummary || "Chưa nhận bài nộp hoặc đồng bộ hàng loạt.")}</div>
                    </div>
                    <div class="mono" style="font-size:11px; color:var(--ink-3); margin-top:auto; padding-top:8px; border-top:1px solid var(--glass-hairline);">
                      Tổng sự kiện đồng bộ: <strong>${Number(info?.syncedCount || 0)}</strong>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>

          <!-- 2. Thông số kết nối + Dọn dữ liệu mẫu -->
          <div class="bento-2">
            <div class="glass-panel panel-pad" style="display:flex; flex-direction:column; gap:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                <div>
                  <h3 class="serif" style="margin:0; font-size:20px; font-weight:400;">Thông số gắn vào 3 Lab AI Studio</h3>
                  <div style="font-size:12px; color:var(--ink-3);">Copy dán vào mục Secrets của 3 Lab trên AI Studio.</div>
                </div>
                <button id="checkApiHealthBtn" type="button" class="btn btn-ink btn-sm">Kiểm tra API Hub</button>
              </div>
              <div class="task-line">
                <div><div class="mono" style="font-size:11px; color:var(--ink-3);">VITE_HUB_URL</div><strong class="mono" style="font-size:12px;">${esc(originUrl)}</strong></div>
                <button type="button" class="btn btn-glass btn-sm" data-copy-txt="${esc(originUrl)}">Copy</button>
              </div>
              <div class="task-line">
                <div><div class="mono" style="font-size:11px; color:var(--ink-3);">HUB_SYNC_URL</div><strong class="mono" style="font-size:12px;">${esc(syncEndpoint)}</strong></div>
                <button type="button" class="btn btn-glass btn-sm" data-copy-txt="${esc(syncEndpoint)}">Copy</button>
              </div>
              ${ui.apiHealth ? `<div class="mono" style="font-size:12px; color:var(--success);">${esc(ui.apiHealth)}</div>` : ""}
            </div>

            <div class="glass-panel panel-pad" style="display:flex; flex-direction:column; gap:12px;">
              <div class="section-kicker" style="margin:0;"><span>Dọn dữ liệu mẫu (Demo)</span><span>AN TOÀN</span></div>
              <div style="font-size:13px; color:var(--ink-2);">
                ${
                  demoInfo.total
                    ? `Phát hiện <strong>${demoInfo.classes.length} lớp mẫu</strong>, <strong>${demoInfo.assignments.length} bài mẫu</strong> và <strong>${demoInfo.students.length} học viên mẫu</strong> ban đầu.`
                    : `Tuyệt vời — Hub hiện chỉ còn <strong>100% dữ liệu thật</strong> của bạn!`
                }
              </div>
              <div style="font-size:12px; color:var(--ink-3);">Chỉ xóa đúng dữ liệu ví dụ ban đầu, tuyệt đối không đụng vào lớp hay học viên thật đã đồng bộ từ 3 Lab.</div>
              <div style="margin-top:auto;">
                <button id="cleanDemoBtn" type="button" class="btn btn-danger btn-sm" ${demoInfo.total ? "" : "disabled style='opacity:0.45; cursor:not-allowed;'"}>
                  Xóa sạch ${demoInfo.total} mục dữ liệu mẫu
                </button>
              </div>
            </div>
          </div>

          <!-- 3. Cấu hình link 3 Lab -->
          <div class="labs-grid">
            ${["rl", "wr", "sp"]
              .map((id, i) => {
                const l = store.labs[id];
                return `
                  <div class="glass-panel panel-pad" style="display:flex; flex-direction:column; gap:10px;">
                    <div class="section-kicker" style="margin:0;"><span>0${i + 1} / LINK LAB</span><span>${l.status === "active" ? "OPEN" : "PAUSED"}</span></div>
                    <h3 class="serif" style="margin:0; font-size:19px; font-weight:400;">${esc(l.name)}</h3>
                    <input class="input" data-lurl="${id}" value="${esc(l.url)}" />
                    <select class="select" data-lst="${id}">
                      <option value="active" ${l.status === "active" ? "selected" : ""}>Đang mở</option>
                      <option value="maintenance" ${l.status === "maintenance" ? "selected" : ""}>Bảo trì</option>
                    </select>
                    <button type="button" class="btn btn-ink btn-sm" data-lsave="${id}">Lưu Lab</button>
                  </div>`;
              })
              .join("")}
          </div>

          <!-- 4. Quyền Giáo viên -->
          <div class="glass-panel panel-pad" style="max-width:560px; display:flex; flex-direction:column; gap:12px;">
            <div class="section-kicker" style="margin:0;"><span>Quyền Giáo viên (Gmail)</span></div>
            ${store.teacherEmails
              .map(
                (em, i) => `
              <div class="task-line">
                <strong class="mono" style="font-size:12.5px;">${esc(em)}</strong>
                ${store.teacherEmails.length > 1 ? `<button type="button" class="btn btn-glass btn-sm" data-rm-em="${i}">Gỡ</button>` : ""}
              </div>`
              )
              .join("")}
            <form id="emForm" style="display:flex; gap:8px;">
              <input id="emIn" type="email" required class="input" placeholder="Thêm Gmail giáo viên..." style="flex:1;" />
              <button type="submit" class="btn btn-ink btn-sm">+ Thêm</button>
            </form>
          </div>
        </div>`;
    }
    return panel;
  }

  function renderTeacher() {
    const total = store.students.length;
    const avg = total ? rb(store.students.reduce((a, s) => a + overall4(s.scores), 0) / total) : 0;
    const rate = total ? Math.round((store.students.reduce((a, s) => a + Math.min(1, (s.weekDone || 0) / Math.max(1, s.weekGoal || 5)), 0) / total) * 100) : 0;
    const attn = store.students.filter(isAttn).length;

    return `
      <div class="stack">
        <section class="hero-main glass-panel glass-interactive anim" style="flex-direction:row; flex-wrap:wrap; align-items:flex-end;">
          <div>
            <div class="eyebrow"><span class="role-dot" style="background:var(--teacher-dot);"></span>Giáo viên · Faculty Console</div>
            <h1 class="hero-h1">${esc(store.session.teacherName)}.</h1>
            <div class="btn-row" style="margin-top:14px;">
              ${["rl", "wr", "sp"]
                .map((id) => {
                  const l = store.labs[id];
                  return `<a class="thumb-chip" href="${esc(labHref(l.url))}" target="_blank" rel="noopener noreferrer"><img src="${esc(l.image)}" alt="" decoding="async" />${esc(l.shortName)} ${ico.arrow}</a>`;
                })
                .join("")}
            </div>
          </div>
          <div class="btn-row">
            <button id="syncLabsBtn" type="button" class="btn btn-glass">↻ Làm mới Cloud</button>
            <button id="assignBtn" type="button" class="btn btn-glass">+ Giao bài</button>
            <button id="addStBtn" type="button" class="btn btn-ink">+ Học viên</button>
          </div>
        </section>

        <section class="glass-panel kpi-strip anim d1">
          <div class="kpi-cell is-clickable ${ui.tab === "students" && ui.status === "all" && ui.cls === "all" ? "is-active" : ""}" id="kpiAll" title="Bấm để xem toàn bộ học viên">
            <div class="kpi-cell-lbl"><span>Học viên</span><span>↗</span></div>
            <div class="kpi-cell-val" data-count-to="${total}" data-decimals="0">0</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-cell-lbl"><span>Tuần này</span></div>
            <div class="kpi-cell-val" style="color:var(--success);" data-count-to="${rate}" data-decimals="0" data-suffix="%">0%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-cell-lbl"><span>Band TB (4 kỹ năng)</span></div>
            <div class="kpi-cell-val" data-count-to="${avg}" data-decimals="1">0.0</div>
          </div>
          <div class="kpi-cell is-clickable ${ui.tab === "students" && ui.status === "attn" ? "is-active" : ""}" id="kpiAttn" title="Bấm để lọc ngay học viên cần chú ý">
            <div class="kpi-cell-lbl"><span>Cần chú ý</span><span>Lọc ↗</span></div>
            <div class="kpi-cell-val" style="color:${attn ? "var(--danger)" : "var(--success)"};" data-count-to="${attn}" data-decimals="0">0</div>
          </div>
        </section>

        <div>
          <div class="glass-tabs glass-panel">
            <span class="glass-tab-indicator" aria-hidden="true"></span>
            ${[
              ["students", "Học viên", store.students.length],
              ["classes", "Lớp & Meet", store.classes.length],
              ["assignments", "Bài tập", store.assignments.length],
              ["settings", "Cài đặt & Đồng bộ", null]
            ]
              .map(
                ([id, lbl, cnt]) =>
                  `<button type="button" class="glass-tab ${ui.tab === id ? "active" : ""}" data-tab="${id}">${lbl}${cnt !== null ? `<span class="tab-count">${cnt}</span>` : ""}</button>`
              )
              .join("")}
          </div>
        </div>

        <div id="teacherPanelHost">${renderTeacherPanelHtml()}</div>
      </div>`;
  }

  // ==================== STUDENT DRAWER (UPGRADED v3.2) ====================
  function openDrawer(id) {
    const s = store.students.find((x) => x.id === id);
    if (!s) return;
    const sc = normScores(s.scores);
    const c = getCls(s.classId);
    const classAsgs = store.assignments.filter((a) => a.classId === s.classId);
    const missingAsgs = classAsgs.filter((a) => !isAsgDone(a, s.email));

    const d = document.getElementById("studentDrawer");
    d.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:18px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div>
            <div class="eyebrow">${esc(c.name)} ${c.code ? `· ${esc(c.code)}` : ""}</div>
            <h3 class="serif" style="margin:4px 0 2px; font-size:24px; font-weight:400;">${esc(s.name)}</h3>
            <div class="mono" style="font-size:11.5px; color:var(--ink-3);">${esc(s.email)}</div>
          </div>
          <button id="xDr" type="button" class="icon-btn">✕</button>
        </div>

        <div class="btn-row">
          <button id="copyRemindStBtn" type="button" class="btn btn-ink btn-sm">Copy tin nhắc bài</button>
          <a class="btn btn-meet btn-sm" href="${esc(c.meetUrl)}" target="_blank" rel="noopener noreferrer">${ico.meet} Meet</a>
          <a class="btn btn-glass btn-sm" href="${esc(c.classroomUrl)}" target="_blank" rel="noopener noreferrer">${ico.room} Classroom</a>
        </div>

        <!-- Checklist bài tập của lớp -->
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div class="section-kicker" style="margin:0;"><span>Bài tập lớp ${esc(c.name)}</span><span>${classAsgs.length - missingAsgs.length}/${classAsgs.length} ĐÃ NỘP</span></div>
          ${
            classAsgs.length
              ? classAsgs
                  .slice(0, 8)
                  .map((a) => {
                    const done = isAsgDone(a, s.email);
                    const l = store.labs[a.lab] || store.labs.wr;
                    return `<div class="stat-line" style="font-size:12.5px;">
                      <div>
                        <span>${esc(a.title)}</span>
                        <div class="mono" style="font-size:10.5px; color:var(--ink-3);">${esc(l.shortName)} · ${esc(a.due)}</div>
                      </div>
                      <span class="status-tag" style="background:${done ? "var(--success-soft)" : "var(--danger-soft)"}; color:${done ? "var(--success)" : "var(--danger)"};">${done ? "Đã nộp ✓" : "Còn thiếu"}</span>
                    </div>`;
                  })
                  .join("")
              : `<div style="font-size:12px; color:var(--ink-3);">Lớp này chưa có bài tập nào.</div>`
          }
        </div>

        <form id="drForm" style="display:flex; flex-direction:column; gap:12px;">
          <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:8px;">
            <label class="mono" style="font-size:11px;">LISTENING<input id="dLi" type="number" step="0.5" min="1" max="9" value="${sc.listening}" class="input" style="width:100%; margin-top:4px;" /></label>
            <label class="mono" style="font-size:11px;">READING<input id="dRe" type="number" step="0.5" min="1" max="9" value="${sc.reading}" class="input" style="width:100%; margin-top:4px;" /></label>
            <label class="mono" style="font-size:11px;">WRITING<input id="dWr" type="number" step="0.5" min="1" max="9" value="${sc.writing}" class="input" style="width:100%; margin-top:4px;" /></label>
            <label class="mono" style="font-size:11px;">SPEAKING<input id="dSp" type="number" step="0.5" min="1" max="9" value="${sc.speaking}" class="input" style="width:100%; margin-top:4px;" /></label>
          </div>
          <label class="mono" style="font-size:11px;">LỚP HỌC
            <select id="dCls" class="select" style="width:100%; margin-top:4px;">
              ${store.classes.map((cl) => `<option value="${esc(cl.id)}" ${cl.id === s.classId ? "selected" : ""}>${esc(cl.name)}</option>`).join("")}
            </select>
          </label>
          <label class="mono" style="font-size:11px;">NHẬN XÉT<textarea id="dNote" rows="3" class="textarea" style="margin-top:4px;">${esc(s.note || "")}</textarea></label>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <button type="submit" class="btn btn-ink btn-sm">Lưu cập nhật</button>
            <button id="delStBtn" type="button" class="btn btn-danger btn-sm">Xóa học viên</button>
          </div>
        </form>

        <div style="display:flex; flex-direction:column; gap:6px;">
          <div class="section-kicker" style="margin:0;"><span>Lịch sử đồng bộ từ 3 Lab</span><span>${(s.logs || []).length}</span></div>
          ${
            (s.logs || [])
              .slice(0, 10)
              .map(
                (lg) => `
                <div class="stat-line" style="align-items:flex-start; gap:10px;">
                  <div>
                    <div>${esc(lg.title)}</div>
                    <div class="mono" style="font-size:10.5px; color:var(--ink-3); margin-top:2px;">
                      ${lg.date ? `${esc(lg.date)}` : ""}${lg.note ? `${lg.date ? " · " : ""}${esc(lg.note)}` : ""}
                    </div>
                  </div>
                  <strong>${Number(lg.band || 0).toFixed(1)}</strong>
                </div>`
              )
              .join("") || `<div style="font-size:12px; color:var(--ink-3);">Chưa có bài đồng bộ từ 3 Lab.</div>`
          }
        </div>
      </div>`;

    document.getElementById("drawerBackdrop").classList.remove("hidden");
    d.classList.remove("hidden");
    updateAmbientPause();
    document.getElementById("xDr").addEventListener("click", closeDrawer);

    document.getElementById("copyRemindStBtn").addEventListener("click", () => {
      const hubUrl = location.protocol.startsWith("http") ? location.origin : "https://thaytung-ielts-hub.vercel.app";
      const text = missingAsgs.length
        ? `Chào ${s.name}, thầy nhắc nhẹ em hoàn thành ${missingAsgs.length} bài tập đang chờ của lớp ${c.name}:\n${missingAsgs
            .map((a) => `• [${(store.labs[a.lab] || store.labs.wr).shortName}] ${a.title} (${a.due})`)
            .join("\n")}\nEm vào làm tại Hub nhé: ${hubUrl}`
        : `Chào ${s.name}, em đã hoàn thành rất tốt bài tập lớp ${c.name}! Tiếp tục giữ vững nhịp luyện tập trên Hub nhé: ${hubUrl}`;
      copyText(text, "Đã copy tin nhắn nhắc học viên!");
    });

    document.getElementById("delStBtn").addEventListener("click", async () => {
      if (!confirm(`Xóa học viên "${s.name}" (${s.email}) khỏi Hub?`)) return;
      store.students = store.students.filter((x) => x.id !== s.id);
      save();
      if (cloud().enabled && cloud().removeStudent) await cloud().removeStudent(s.id);
      closeDrawer();
      toast(`Đã xóa ${s.name}`);
      render();
    });

    document.getElementById("drForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      s.scores = {
        listening: rb(Number(document.getElementById("dLi").value) || sc.listening),
        reading: rb(Number(document.getElementById("dRe").value) || sc.reading),
        writing: rb(Number(document.getElementById("dWr").value) || sc.writing),
        speaking: rb(Number(document.getElementById("dSp").value) || sc.speaking)
      };
      s.classId = document.getElementById("dCls").value;
      s.note = document.getElementById("dNote").value.trim();
      save();
      if (cloud().enabled) await cloud().upsertStudent(s);
      toast(`Đã lưu ${s.name}`);
      render();
    });
  }

  function closeDrawer() {
    const d = document.getElementById("studentDrawer");
    const bd = document.getElementById("drawerBackdrop");
    if (d.classList.contains("hidden")) return;
    d.classList.add("is-closing");
    bd.style.opacity = "0";
    setTimeout(() => {
      d.classList.remove("is-closing");
      d.classList.add("hidden");
      bd.classList.add("hidden");
      bd.style.opacity = "";
      updateAmbientPause();
    }, 210);
  }
  function openModal(html) {
    document.getElementById("modalCard").innerHTML = html;
    document.getElementById("modalBackdrop").classList.remove("hidden");
    updateAmbientPause();
  }
  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
    updateAmbientPause();
  }

  function openLogModal(labId) {
    const l = store.labs[labId];
    const st = getSt();
    const sc = normScores(st.scores);
    const defaultSkill = labId === "rl" ? "reading" : labId === "wr" ? "writing" : "speaking";
    openModal(`
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 class="serif" style="margin:0; font-size:21px; font-weight:400;">Ghi điểm · ${esc(l.shortName)}</h3>
          <button id="xM" type="button" class="icon-btn">✕</button>
        </div>
        <form id="lForm" style="display:flex; flex-direction:column; gap:10px;">
          ${
            labId === "rl"
              ? `<select id="lSkill" class="select"><option value="reading">Reading</option><option value="listening">Listening</option></select>`
              : `<input type="hidden" id="lSkill" value="${defaultSkill}" />`
          }
          <input id="lT" required class="input" placeholder="Tên bài vừa làm..." />
          <input id="lB" type="number" step="0.5" min="1" max="9" value="${sc[defaultSkill]}" required class="input" />
          <button type="submit" class="btn btn-ink">Lưu điểm</button>
        </form>
      </div>`);
    document.getElementById("xM").addEventListener("click", closeModal);
    document.getElementById("lForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const skill = document.getElementById("lSkill").value;
      const b = rb(Number(document.getElementById("lB").value));
      st.scores = normScores(st.scores);
      st.scores[skill] = b;
      st.weekDone = (st.weekDone || 0) + 1;
      st.logs = st.logs || [];
      st.logs.unshift({ lab: labId, skill, title: document.getElementById("lT").value.trim(), band: b, date: "Vừa xong" });
      save();
      if (cloud().enabled && !ui.previewAsStudent) await cloud().upsertStudent(st);
      closeModal();
      toast("Đã lưu điểm!");
      render();
    });
  }

  function openAssignModal() {
    openModal(`
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 class="serif" style="margin:0; font-size:21px; font-weight:400;">Giao bài tập</h3>
          <button id="xM" type="button" class="icon-btn">✕</button>
        </div>
        <form id="aForm" style="display:flex; flex-direction:column; gap:10px;">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <select id="ac" class="select">${store.classes.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select>
            <select id="al" class="select"><option value="rl">Reading &amp; Listening</option><option value="wr" selected>Writing</option><option value="sp">Speaking</option></select>
          </div>
          <input id="at" required class="input" placeholder="Tên bài tập..." />
          <input id="ad" required class="input" value="CN · 22:00" />
          <div class="btn-row" style="justify-content:flex-end;">
            <button type="button" id="cpR" class="btn btn-glass btn-sm">Copy Classroom</button>
            <button type="submit" class="btn btn-ink btn-sm">Giao bài</button>
          </div>
        </form>
      </div>`);
    document.getElementById("xM").addEventListener("click", closeModal);
    document.getElementById("cpR").addEventListener("click", () => {
      const l = store.labs[document.getElementById("al").value];
      const t = document.getElementById("at").value.trim() || "Bài tập mới";
      copyText(`[${l.shortName}] ${t}\n👉 ${l.url}`, "Đã copy tin dán Classroom!");
    });
    document.getElementById("aForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const asg = {
        id: "a-" + Date.now(),
        classId: document.getElementById("ac").value,
        lab: document.getElementById("al").value,
        title: document.getElementById("at").value.trim(),
        due: document.getElementById("ad").value.trim(),
        done: false,
        completedByEmails: []
      };
      store.assignments.unshift(asg);
      save();
      if (cloud().enabled) await cloud().upsertAssignment(asg);
      closeModal();
      toast("Đã giao bài!");
      render();
    });
  }

  function openAddStModal() {
    openModal(`
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 class="serif" style="margin:0; font-size:21px; font-weight:400;">Thêm học viên</h3>
          <button id="xM" type="button" class="icon-btn">✕</button>
        </div>
        <form id="nsForm" style="display:flex; flex-direction:column; gap:10px;">
          <input id="nsN" required class="input" placeholder="Họ tên" />
          <input id="nsE" type="email" required class="input" placeholder="Gmail" />
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <select id="nsC" class="select">${store.classes.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select>
            <input id="nsT" type="number" step="0.5" min="4" max="9" value="6.5" class="input" />
          </div>
          <button type="submit" class="btn btn-ink">Thêm</button>
        </form>
      </div>`);
    document.getElementById("xM").addEventListener("click", closeModal);
    document.getElementById("nsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("nsN").value.trim();
      const email = document.getElementById("nsE").value.trim().toLowerCase();
      const p = name.split(/\s+/);
      const st = {
        id: cloud().enabled ? email : "st-" + Date.now(),
        name,
        initials: ((p[0]?.[0] || "H") + (p[p.length - 1]?.[0] || "V")).toUpperCase(),
        email,
        classId: document.getElementById("nsC").value,
        target: Number(document.getElementById("nsT").value) || 6.5,
        weekDone: 0,
        weekGoal: 5,
        streak: 0,
        inactive: 0,
        scores: { listening: 5.5, reading: 5.5, writing: 5.5, speaking: 5.5 },
        note: "Chào mừng em!",
        logs: []
      };
      store.students.unshift(st);
      save();
      if (cloud().enabled) await cloud().upsertStudent(st);
      closeModal();
      toast(`Đã thêm ${name}`);
      render();
    });
  }

  function openBulkImportModal() {
    openModal(`
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 class="serif" style="margin:0; font-size:21px; font-weight:400;">Nhập nhanh danh sách học viên</h3>
          <button id="xM" type="button" class="icon-btn">✕</button>
        </div>
        <div style="font-size:12px; color:var(--ink-3);">Mỗi dòng 1 học viên theo dạng: <code>Họ tên, email@gmail.com</code> (tự đưa vào lớp đang chọn).</div>
        <form id="biForm" style="display:flex; flex-direction:column; gap:10px;">
          <select id="biCls" class="select">${store.classes.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select>
          <textarea id="biTxt" rows="6" required class="textarea" placeholder="Nguyễn Văn A, vana@gmail.com&#10;Trần Thị B, thib@gmail.com"></textarea>
          <button type="submit" class="btn btn-ink">Nhập vào Hub</button>
        </form>
      </div>`);
    document.getElementById("xM").addEventListener("click", closeModal);
    document.getElementById("biForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const classId = document.getElementById("biCls").value;
      const lines = document
        .getElementById("biTxt")
        .value.split(/\n+/)
        .map((l) => l.trim())
        .filter(Boolean);
      let added = 0;
      for (const line of lines) {
        const parts = line.split(/[,;\t]+/).map((x) => x.trim());
        const email = (parts.find((x) => x.includes("@")) || "").toLowerCase();
        if (!email) continue;
        const name = parts.find((x) => !x.includes("@")) || email.split("@")[0];
        const np = name.split(/\s+/);
        const st = {
          id: cloud().enabled ? email : "st-" + Date.now() + "-" + added,
          name,
          initials: ((np[0]?.[0] || "H") + (np[np.length - 1]?.[0] || "V")).toUpperCase(),
          email,
          classId,
          target: 6.5,
          weekDone: 0,
          weekGoal: 5,
          streak: 0,
          inactive: 0,
          scores: { listening: 5.5, reading: 5.5, writing: 5.5, speaking: 5.5 },
          note: "Chào mừng em!",
          logs: []
        };
        const existsIdx = store.students.findIndex((x) => x.email.toLowerCase() === email);
        if (existsIdx >= 0) store.students[existsIdx].classId = classId;
        else store.students.unshift(st);
        if (cloud().enabled) await cloud().upsertStudent(existsIdx >= 0 ? store.students[existsIdx] : st);
        added++;
      }
      save();
      closeModal();
      toast(`Đã nhập ${added} học viên!`);
      render();
    });
  }

  function openEditClsModal(id) {
    const isNew = !id;
    const c = isNew
      ? { id: "", code: "", name: "", schedule: "T3 & T5 · 19:30", nextSession: "Tối nay · 19:30", meetUrl: "https://meet.google.com/", classroomUrl: "https://classroom.google.com/" }
      : getCls(id);
    openModal(`
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 class="serif" style="margin:0; font-size:21px; font-weight:400;">${isNew ? "Tạo lớp mới" : esc(c.name)}</h3>
          <button id="xM" type="button" class="icon-btn">✕</button>
        </div>
        <form id="ecForm" style="display:flex; flex-direction:column; gap:10px;">
          <div style="display:grid; grid-template-columns:1.4fr 1fr; gap:8px;">
            <input id="ecName" required class="input" value="${esc(c.name)}" placeholder="Tên lớp (VD: Intensive 7.0)" />
            <input id="ecCode" required class="input" value="${esc(c.code || "")}" placeholder="Mã lớp (VD: INT70)" />
          </div>
          <input id="ecS" class="input" value="${esc(c.schedule)}" placeholder="Lịch học" />
          <input id="ecN" class="input" value="${esc(c.nextSession || "")}" placeholder="Buổi học tới" />
          <input id="ecM" type="url" class="input" value="${esc(c.meetUrl)}" placeholder="Link Google Meet" />
          <input id="ecR" type="url" class="input" value="${esc(c.classroomUrl)}" placeholder="Link Google Classroom" />
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:4px;">
            <button type="submit" class="btn btn-ink">Lưu lớp</button>
            ${!isNew ? `<button id="delClsBtn" type="button" class="btn btn-danger btn-sm">Xóa lớp</button>` : ""}
          </div>
        </form>
      </div>`);
    document.getElementById("xM").addEventListener("click", closeModal);
    const delBtn = document.getElementById("delClsBtn");
    if (delBtn) {
      delBtn.addEventListener("click", async () => {
        if (!confirm(`Xóa lớp "${c.name}" khỏi Hub? (Học viên trong lớp vẫn được giữ lại.)`)) return;
        store.classes = store.classes.filter((x) => x.id !== c.id);
        save();
        if (cloud().enabled && cloud().removeClass) await cloud().removeClass(c.id);
        closeModal();
        toast(`Đã xóa lớp ${c.name}`);
        render();
      });
    }
    document.getElementById("ecForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const code = document.getElementById("ecCode").value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
      const name = document.getElementById("ecName").value.trim();
      if (isNew) {
        const newCls = {
          id: "cls-" + (code || Date.now()).toLowerCase(),
          code,
          name,
          schedule: document.getElementById("ecS").value.trim(),
          nextSession: document.getElementById("ecN").value.trim(),
          meetUrl: document.getElementById("ecM").value.trim(),
          classroomUrl: document.getElementById("ecR").value.trim()
        };
        store.classes.push(newCls);
        if (cloud().enabled) await cloud().upsertClass(newCls);
      } else {
        c.name = name;
        c.code = code;
        c.schedule = document.getElementById("ecS").value.trim();
        c.nextSession = document.getElementById("ecN").value.trim();
        c.meetUrl = document.getElementById("ecM").value.trim();
        c.classroomUrl = document.getElementById("ecR").value.trim();
        if (cloud().enabled) await cloud().upsertClass(c);
      }
      save();
      closeModal();
      toast("Đã lưu lớp học!");
      render();
    });
  }

  function render() {
    renderDock();
    const main = document.getElementById("mainContent");

    if (ui.cloudBooting) {
      main.innerHTML = renderLoading();
      return;
    }

    if (!store.signedIn) {
      main.innerHTML = renderAuth();
      const gBtn = document.getElementById("googleSignInBtn");
      if (gBtn) {
        gBtn.addEventListener("click", async () => {
          try {
            await cloud().signInWithGoogle();
          } catch (err) {
            toast(`Lỗi đăng nhập Google (${err?.code || "popup bị đóng"}).`);
          }
        });
        return;
      }
      document.getElementById("authForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const em = document.getElementById("authEmail").value.trim().toLowerCase();
        store.signedIn = true;
        store.session.role = store.teacherEmails.includes(em) ? "teacher" : "student";
        if (store.session.role === "teacher") store.session.teacherEmail = em;
        save();
        render();
      });
      document.getElementById("goT").addEventListener("click", () => {
        store.signedIn = true;
        store.session.role = "teacher";
        save();
        render();
      });
      document.getElementById("goS").addEventListener("click", () => {
        store.signedIn = true;
        store.session.role = "student";
        save();
        render();
      });
      return;
    }

    if (store.session.role === "student" || ui.previewAsStudent) {
      main.innerHTML = renderStudent();
      const exitBtn = document.getElementById("exitPreviewBtn");
      if (exitBtn) {
        exitBtn.addEventListener("click", () => {
          ui.previewAsStudent = false;
          store.session.role = "teacher";
          render();
        });
      }
      // Partial Student assignment filter: zero Band Dial / Hero re-animation!
      document.querySelectorAll("[data-st-asg]").forEach((b) =>
        b.addEventListener("click", () => {
          ui.studentAsgFilter = b.dataset.stAsg;
          document.querySelectorAll("[data-st-asg]").forEach((x) => x.classList.toggle("active", x === b));
          const st = getSt();
          const asgs = store.assignments.filter((a) => a.classId === st.classId);
          const host = document.getElementById("studentAsgHost");
          if (host) host.innerHTML = renderStudentAsgsHtml(st, asgs);
        })
      );
      requestAnimationFrame(() => {
        const arc = document.getElementById("dialArc");
        if (arc) arc.setAttribute("stroke-dashoffset", arc.dataset.target);
        animateNumbers();
        bindOpticalGlass(main);
      });
      document.querySelectorAll("[data-log]").forEach((b) => b.addEventListener("click", () => openLogModal(b.dataset.log)));
      return;
    }

    main.innerHTML = renderTeacher();
    requestAnimationFrame(() => {
      animateNumbers();
      bindOpticalGlass(main);
      positionTabIndicator();
    });

    function syncTeacherHeaderState() {
      document.querySelectorAll("[data-tab]").forEach((t) => t.classList.toggle("active", t.dataset.tab === ui.tab));
      const kpiAll = document.getElementById("kpiAll");
      const kpiAttn = document.getElementById("kpiAttn");
      if (kpiAll) kpiAll.classList.toggle("is-active", ui.tab === "students" && ui.status === "all" && ui.cls === "all");
      if (kpiAttn) kpiAttn.classList.toggle("is-active", ui.tab === "students" && ui.status === "attn");
      positionTabIndicator();
    }

    function mountTeacherPanel() {
      syncTeacherHeaderState();
      const panelHost = document.getElementById("teacherPanelHost");
      if (!panelHost) return;
      panelHost.innerHTML = renderTeacherPanelHtml();
      bindTeacherPanelEvents();
      bindOpticalGlass(panelHost);
    }

    function bindTeacherPanelEvents() {
      if (ui.tab === "students") {
        document.querySelectorAll("[data-cls-pill]").forEach((b) =>
          b.addEventListener("click", () => {
            ui.cls = b.dataset.clsPill;
            document.querySelectorAll("[data-cls-pill]").forEach((x) => x.classList.toggle("active", x === b));
            syncTeacherHeaderState();
            const host = document.getElementById("studentsListHost");
            if (host) {
              host.innerHTML = renderStudentsListHtml();
              bindStudentsListEvents();
            }
          })
        );
        const q = document.getElementById("qIn");
        q.addEventListener("input", (e) => {
          ui.q = e.target.value;
          const host = document.getElementById("studentsListHost");
          if (host) {
            host.innerHTML = renderStudentsListHtml();
            bindStudentsListEvents();
          }
        });
        document.getElementById("stSel").addEventListener("change", (e) => {
          ui.status = e.target.value;
          syncTeacherHeaderState();
          const host = document.getElementById("studentsListHost");
          if (host) {
            host.innerHTML = renderStudentsListHtml();
            bindStudentsListEvents();
          }
        });
        document.getElementById("bulkImportBtn").addEventListener("click", openBulkImportModal);
        bindStudentsListEvents();
      } else if (ui.tab === "classes") {
        document.getElementById("addClassBtn").addEventListener("click", () => openEditClsModal(null));
        document.querySelectorAll("[data-edit-cls]").forEach((b) => b.addEventListener("click", () => openEditClsModal(b.dataset.editCls)));
        document.querySelectorAll("[data-jump-cls]").forEach((b) =>
          b.addEventListener("click", () => {
            ui.tab = "students";
            ui.cls = b.dataset.jumpCls;
            ui.status = "all";
            mountTeacherPanel();
          })
        );
        document.querySelectorAll("[data-copy-code]").forEach((b) =>
          b.addEventListener("click", () => copyText(b.dataset.copyCode, `Đã copy mã lớp ${b.dataset.copyCode}!`))
        );
      } else if (ui.tab === "assignments") {
        document.querySelectorAll("[data-asg-lab]").forEach((b) =>
          b.addEventListener("click", () => {
            ui.asgLab = b.dataset.asgLab;
            mountTeacherPanel();
          })
        );
        document.getElementById("asgClsSel").addEventListener("change", (e) => {
          ui.asgCls = e.target.value;
          mountTeacherPanel();
        });
        document.getElementById("asgNewBtn").addEventListener("click", openAssignModal);
        document.querySelectorAll("[data-toggle-asg]").forEach((b) =>
          b.addEventListener("click", () => {
            ui.expandedAsgId = ui.expandedAsgId === b.dataset.toggleAsg ? null : b.dataset.toggleAsg;
            mountTeacherPanel();
          })
        );
        document.querySelectorAll("[data-remind-asg]").forEach((b) =>
          b.addEventListener("click", () => {
            const asg = store.assignments.find((x) => x.id === b.dataset.remindAsg);
            if (!asg) return;
            const cls = getCls(asg.classId);
            const lab = store.labs[asg.lab] || store.labs.wr;
            const missing = store.students.filter((st) => st.classId === asg.classId && !isAsgDone(asg, st.email));
            const msg = `[Nhắc bài lớp ${cls.name}] Các em sau chú ý nộp bài "${asg.title}" (${asg.due}) nhé:\n${missing
              .map((m) => `• ${m.name}`)
              .join("\n")}\n👉 Làm tại ${lab.name}: ${lab.url}`;
            copyText(msg, `Đã copy tin nhắc ${missing.length} học viên chưa nộp!`);
          })
        );
        document.querySelectorAll("[data-del-asg]").forEach((b) =>
          b.addEventListener("click", async () => {
            const asg = store.assignments.find((x) => x.id === b.dataset.delAsg);
            if (!asg || !confirm(`Xóa bài tập "${asg.title}"?`)) return;
            store.assignments = store.assignments.filter((x) => x.id !== asg.id);
            save();
            if (cloud().enabled && cloud().removeAssignment) await cloud().removeAssignment(asg.id);
            toast("Đã xóa bài tập!");
            render();
          })
        );
      } else {
        document.querySelectorAll("[data-copy-txt]").forEach((b) => b.addEventListener("click", () => copyText(b.dataset.copyTxt, "Đã copy!")));
        document.getElementById("checkApiHealthBtn").addEventListener("click", async () => {
          try {
            const r = await fetch("/api/hub-sync");
            const j = await r.json();
            ui.apiHealth = j.configured
              ? `✓ API /api/hub-sync v${j.version} đang hoạt động & đã có đủ biến môi trường trên Vercel!`
              : `⚠ API đang chạy nhưng chưa đủ biến HUB_SYNC_SECRET / FIREBASE_SERVICE_ACCOUNT_JSON trên Vercel.`;
            mountTeacherPanel();
          } catch (_) {
            ui.apiHealth = "Không gọi được /api/hub-sync (chỉ hoạt động khi chạy trên Vercel).";
            mountTeacherPanel();
          }
        });

        const cleanBtn = document.getElementById("cleanDemoBtn");
        if (cleanBtn) {
          cleanBtn.addEventListener("click", async () => {
            const info = countDemoData();
            if (!info.total) return;
            if (!confirm(`Xóa sạch ${info.classes.length} lớp mẫu, ${info.assignments.length} bài mẫu và ${info.students.length} học viên mẫu? (Dữ liệu thật của bạn được giữ nguyên 100%)`)) return;
            if (cloud().enabled) {
              await Promise.all([
                ...info.students.map((s) => cloud().removeStudent?.(s.id)),
                ...info.classes.map((c) => cloud().removeClass?.(c.id)),
                ...info.assignments.map((a) => cloud().removeAssignment?.(a.id))
              ]);
            }
            store.students = store.students.filter((s) => !DEMO_STUDENT_EMAILS.has(String(s.email || "").toLowerCase()));
            store.classes = store.classes.filter((c) => !DEMO_CLASS_IDS.has(c.id));
            store.assignments = store.assignments.filter((a) => !DEMO_ASSIGNMENT_IDS.has(a.id));
            save();
            toast("Đã dọn sạch toàn bộ dữ liệu mẫu!");
            render();
          });
        }

        document.querySelectorAll("[data-lsave]").forEach((b) =>
          b.addEventListener("click", async () => {
            const id = b.dataset.lsave;
            store.labs[id].url = document.querySelector(`[data-lurl="${id}"]`).value.trim();
            store.labs[id].status = document.querySelector(`[data-lst="${id}"]`).value;
            save();
            if (cloud().enabled) await cloud().saveSettings({ teacherEmails: store.teacherEmails, labs: store.labs });
            toast("Đã lưu Lab!");
            mountTeacherPanel();
          })
        );

        document.querySelectorAll("[data-rm-em]").forEach((b) =>
          b.addEventListener("click", async () => {
            store.teacherEmails.splice(Number(b.dataset.rmEm), 1);
            save();
            if (cloud().enabled) await cloud().saveSettings({ teacherEmails: store.teacherEmails, labs: store.labs });
            mountTeacherPanel();
          })
        );
        document.getElementById("emForm").addEventListener("submit", async (e) => {
          e.preventDefault();
          const em = document.getElementById("emIn").value.trim().toLowerCase();
          if (em && !store.teacherEmails.includes(em)) store.teacherEmails.push(em);
          save();
          if (cloud().enabled) await cloud().saveSettings({ teacherEmails: store.teacherEmails, labs: store.labs });
          toast("Đã thêm quyền GV!");
          mountTeacherPanel();
        });
      }
    }

    document.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        if (ui.tab === b.dataset.tab) return;
        ui.tab = b.dataset.tab;
        mountTeacherPanel();
      })
    );
    document.getElementById("kpiAll").addEventListener("click", () => {
      ui.tab = "students";
      ui.cls = "all";
      ui.status = "all";
      ui.q = "";
      mountTeacherPanel();
    });
    document.getElementById("kpiAttn").addEventListener("click", () => {
      ui.tab = "students";
      ui.status = ui.status === "attn" ? "all" : "attn";
      mountTeacherPanel();
    });
    document.getElementById("syncLabsBtn").addEventListener("click", async () => {
      if (cloud().enabled) {
        toast("Đang tải dữ liệu mới nhất từ Cloud...");
        await syncFromCloud();
        toast("Đã cập nhật tiến độ mới nhất từ 3 Lab!");
      } else {
        toast("Đang chạy chế độ Demo — dữ liệu đã sẵn sàng!");
      }
    });
    document.getElementById("assignBtn").addEventListener("click", openAssignModal);
    document.getElementById("addStBtn").addEventListener("click", openAddStModal);

    bindTeacherPanelEvents();
  }

  document.getElementById("brandHome").addEventListener("click", () => {
    ui.tab = "students";
    closeDrawer();
    render();
  });
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeDrawer();
    } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
      const q = document.getElementById("qIn");
      if (q) {
        e.preventDefault();
        q.focus();
      }
    }
  });
  document.addEventListener("visibilitychange", updateAmbientPause);
  const dockWrap = document.querySelector(".dock-wrap");
  if (dockWrap) {
    let scrolled = false;
    window.addEventListener(
      "scroll",
      () => {
        const next = window.scrollY > 24;
        if (next !== scrolled) {
          scrolled = next;
          dockWrap.classList.toggle("is-scrolled", next);
        }
      },
      { passive: true }
    );
  }
  window.addEventListener("resize", () => { ui.lastTabRect = null; positionTabIndicator(); }, { passive: true });

  if (localStorage.getItem(THEME_KEY) === "dark") document.documentElement.classList.add("dark");
  if (window.HubCloud) {
    if (window.HubCloud.enabled) setupCloudListener();
    else render();
  } else {
    window.addEventListener(
      "hub-cloud-ready",
      () => {
        if (window.HubCloud?.enabled) setupCloudListener();
        else render();
      },
      { once: true }
    );
    render();
  }
})();
