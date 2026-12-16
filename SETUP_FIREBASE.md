# Hướng dẫn 5 phút bật Firebase & Đồng bộ 3 Lab cho Thầy Tùng IELTS Hub

Mọi mã nguồn đã được viết sẵn — bạn chỉ cần làm theo đúng 4 bước ngắn dưới đây (100% gói miễn phí, không cần thẻ tín dụng).

---

## Bước 1: Tạo dự án Firebase miễn phí (Spark)
1. Vào [Firebase Console](https://console.firebase.google.com) → bấm **Add project** (đặt tên ví dụ `thaytung-ielts-hub`).
2. Vào **Authentication → Sign-in method** → bật **Google** (chọn Gmail hỗ trợ của bạn → Save).
3. Vào **Firestore Database → Create database** → chọn khu vực gần Việt Nam (ví dụ `asia-southeast1` Singapore) → Start in production mode.
4. Vào tab **Firestore Database → Rules** → copy toàn bộ nội dung file [firestore.rules](./firestore.rules) dán vào rồi bấm **Publish**.

---

## Bước 2: Lấy 2 thông tin kết nối từ Firebase
1. **Lấy Web Config (cho giao diện Hub):**
   * Vào **Project Settings (bánh răng) → General → Your apps → Web (`</>`)** → đặt tên `hub-web` → Register app.
   * Copy đoạn `firebaseConfig` dán vào mục `firebase: { ... }` trong file [config.js](./config.js) (và sửa `teacherEmails` thành danh sách Gmail Giáo viên của bạn).
2. **Lấy Service Account Key (cho API đồng bộ 3 Lab):**
   * Vào **Project Settings → Service accounts → Generate new private key** → tải file `.json` về máy *(giữ bí mật file này, không đẩy lên GitHub!)*.

---

## Bước 3: Deploy Hub lên Vercel (Miễn phí)
1. Đẩy thư mục `thaytung-ielts-hub` lên 1 repo GitHub mới (Private hoặc Public đều được, nhớ không đưa file key `.json` vào repo).
2. Vào [vercel.com](https://vercel.com) → **Add New Project** → chọn repo `thaytung-ielts-hub`.
3. Ở mục **Environment Variables**, thêm 2 biến:
   * `HUB_SYNC_SECRET`: tự đặt 1 chuỗi bí mật ngẫu nhiên (VD: `thaytung-sync-2026-k9x2m7p4`).
   * `FIREBASE_SERVICE_ACCOUNT_JSON`: mở file `.json` ở Bước 2, copy toàn bộ nội dung dán vào giá trị biến này.
4. Bấm **Deploy** → bạn sẽ nhận được đường link chính thức của Hub (VD: `https://thaytung-ielts-hub.vercel.app`).
5. Quay lại **Firebase Console → Authentication → Settings → Authorized domains** → bấm **Add domain** và thêm tên miền Vercel vừa tạo (`thaytung-ielts-hub.vercel.app`) để nút Đăng nhập Google hoạt động.

---

## Bước 4: Bật đồng bộ tự động trên cả 3 Lab AI Studio
Tôi đã gắn sẵn nút **← Về Hub**, thẻ vai trò **GIÁO VIÊN / HỌC VIÊN**, và cầu nối đồng bộ (`hub-relay` / `pushToHub`) vào cả 3 repo trong thư mục `ielts-hub-sources`:
* **Reading & Listening:** `src/engine/hubBridge.ts`, `src/components/TopNav.tsx`, `src/store/AppContext.tsx`, `server.ts`
* **Writing:** `src/lib/hubBridge.ts`, `src/components/Header.tsx`, `src/contexts/AuthDataContext.tsx`, `server.ts`
* **Speaking:** `src/lib/hubBridge.ts`, `src/components/layout/TopNav.tsx`, `server.ts`

Sau khi đẩy các thay đổi trên lên GitHub / AI Studio của từng Lab, bạn thêm **3 biến môi trường (Secrets)** giống nhau cho cả 3 Lab:
* `VITE_HUB_URL` = `https://thaytung-ielts-hub.vercel.app`
* `HUB_SYNC_URL` = `https://thaytung-ielts-hub.vercel.app/api/hub-sync`
* `HUB_SYNC_SECRET` = *(đúng chuỗi bí mật bạn đã đặt ở Bước 3)*

Từ lúc đó:
* Học viên nộp bài Reading/Listening, chấm Writing, thi Mock Speaking hoặc vào lớp bằng mã lớp ở bất kỳ Lab nào → **Hub tự động cập nhật điểm Band, tiến độ tuần & lớp học theo Gmail học viên!**
* Nếu bạn chưa thêm biến môi trường ở Lab nào, Lab đó vẫn chạy bình thường 100% không hề bị lỗi.
