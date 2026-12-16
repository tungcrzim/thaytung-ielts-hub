# Thầy Tùng IELTS Hub

Cổng học tập và quản lý lớp học trung tâm kết nối 3 phòng Lab IELTS chính thức:
- **Reading & Listening Lab:** https://thaytungrllab.ai.studio/
- **Writing Lab:** https://thaytungwritinglab.ai.studio
- **Speaking Lab:** https://thaytungspeakinglab.ai.studio/

## Tính năng chính
1. **Nhận diện vai trò cực kỳ rõ ràng (`GIÁO VIÊN` vs `HỌC VIÊN`):**
   - Thanh accent trên cùng header (vàng hổ phách–indigo cho Giáo viên, xanh ngọc–Oxford cho Học viên).
   - Thẻ vai trò luôn hiển thị trực tiếp cạnh tên & Gmail ở thanh Topbar (không ẩn trong menu).
   - Banner chào mừng khẳng định rõ chế độ đang đăng nhập.
2. **Điều hướng 2 chiều mượt mà với 3 Lab:**
   - Khi mở Lab từ Hub, Hub tự truyền `?hub=<url>` để nút **← Về Hub** trên cả 3 Lab tự động hoạt động.
3. **Tích hợp Google Meet & Google Classroom:**
   - Nút vào phòng Google Meet và Google Classroom theo lớp ngay trên trang Học viên và ngăn hồ sơ học viên của Giáo viên.
   - Chức năng giao bài + copy nhanh tin nhắn kèm link Lab để dán lên Google Classroom.

## Triển khai nhanh lên mạng (Miễn phí)
Thư mục này chạy tĩnh 100% (HTML + CSS + JS, không cần build):
- **Vercel / Netlify / Cloudflare Pages:** Kéo thả thư mục `thaytung-ielts-hub` hoặc đẩy lên GitHub rồi bấm Deploy là có link dùng ngay.
- **Cập nhật 3 Lab lên GitHub / AI Studio:** Chép các file đã chỉnh sửa trong `ielts-hub-sources` (`hubBridge.ts` + `TopNav.tsx` / `Header.tsx`) lên từng repo tương ứng để bật nút **← Về Hub** và thẻ **GIÁO VIÊN / HỌC VIÊN** đồng bộ trên cả 3 Lab.
