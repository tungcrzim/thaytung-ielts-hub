// Cấu hình trung tâm cho Thầy Tùng IELTS Hub
window.THAYTUNG_HUB_CONFIG = {
  brandName: "Thầy Tùng IELTS",
  // Danh sách Gmail được cấp quyền GIÁO VIÊN mặc định (có thể thêm/bớt ngay trên giao diện)
  teacherEmails: [
    "tungcr.zim@gmail.com",
    "tungcr96@gmail.com"
  ],
  labs: {
    rl: {
      id: "rl",
      name: "Reading & Listening",
      shortName: "Reading & Listening",
      domainLabel: "thaytungrllab.ai.studio",
      url: "https://thaytungrllab.ai.studio/",
      image: "assets/lab-rl.jpg",
      tagline: "Phòng thi máy & phân tích lỗi sai",
      status: "active"
    },
    wr: {
      id: "wr",
      name: "Writing Lab",
      shortName: "Writing",
      domainLabel: "thaytungwritinglab.ai.studio",
      url: "https://thaytungwritinglab.ai.studio",
      image: "assets/lab-wr.jpg",
      tagline: "Task 1 & 2 · Chấm AI 4 tiêu chí",
      status: "active"
    },
    sp: {
      id: "sp",
      name: "Speaking Lab",
      shortName: "Speaking",
      domainLabel: "thaytungspeakinglab.ai.studio",
      url: "https://thaytungspeakinglab.ai.studio/",
      image: "assets/lab-sp.jpg",
      tagline: "Forecast 2026 & Freestyle 4 bước",
      status: "active"
    }
  },
  firebase: {
    apiKey: "AIzaSyBNaQWoQVBps4gcUONB1-Xylf-Q_xNU0us",
    authDomain: "thaytung-ielts-hub.firebaseapp.com",
    projectId: "thaytung-ielts-hub",
    storageBucket: "thaytung-ielts-hub.firebasestorage.app",
    messagingSenderId: "759988801907",
    appId: "1:759988801907:web:d7352fb8b66efd04637506",
    measurementId: "G-C3QMY424SY"
  }
};
