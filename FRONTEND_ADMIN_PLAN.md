# Kế Hoạch & Đặc Tả Frontend Admin (`LocalLayoutCTHMore`)

> Tài liệu này dùng làm ngữ cảnh chuẩn cho các phiên làm việc tiếp theo để triển khai **Admin Dashboard** trong `LocalLayoutCTHMore` kết nối với `CTH_BE`.

---

## 1. Tổng quan kỹ thuật & Kiến trúc thư mục

- **Thư mục FE**: `c:\ForWork\LocalCTH\LocalLayoutCTHMore`
- **Tech stack hiện tại**: React, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`.
- **Scripts hiện có**: `npm run dev`, `npm run build`, `npm run preview`, `npm test` (`node --test tests/routes-and-forms.test.mjs`).
- **Quy ước tách thư mục bắt buộc**:
  - **`src/client/`**: Toàn bộ giao diện & dữ liệu phía khách hàng (giữ nguyên hoạt động, cập nhật import ở `src/main.jsx` và đảm bảo `npm run build` + `npm test` pass).
  - **`src/admin/`**: Toàn bộ giao diện quản trị (`/admin/*`), tách biệt hoàn toàn:
    - `src/admin/layouts/` (AdminLayout, Sidebar, Header)
    - `src/admin/pages/` (các trang quản trị)
    - `src/admin/components/` (bảng, form song ngữ, trình soạn thảo, upload ảnh, modal...)
    - `src/admin/context/` (AdminAuthContext...)
    - `src/admin/services/` (API client gọi `CTH_BE` `/api/v1/*`)

---

## 2. Trạng thái tiến độ

- [x] **Task FE-1**: Tách `src/client/` & `src/admin/`, Auth Guard, Login, Hồ sơ cá nhân, Đổi mật khẩu (đã kết nối API thật `CTH_BE`), Dashboard & Sidebar accordion thu gọn theo theme Trắng – Xanh Navy (`#0F1A41`).
- [x] **Task FE-2 (UI)**: Giao diện Quản lý Thông tin chung & Danh mục tài nguyên (đang chạy với dữ liệu mẫu).
- [x] **Task FE-3 (UI)**: Giao diện Quản lý Hotel / Văn phòng / Bất động sản với form 4 tab song ngữ VI/EN (đang chạy với dữ liệu mẫu).
- [x] **Task FE-4 (UI)**: Giao diện Quản lý Bài viết, Tin tức & Nội dung tĩnh/SEO/FAQ (đang chạy với dữ liệu mẫu).
- [x] **Task FE-5 (UI)**: Giao diện Quản lý Liên hệ, Khách hàng & Hệ thống (đang chạy với dữ liệu mẫu).

---

## 2.1. Công việc tiếp theo (Tích hợp API thật với `CTH_BE`)

- [x] **Dashboard & Thông báo**: Nối `GET /admin/dashboard`, `GET /admin/notifications` và `PATCH /admin/notifications/*/read` vào `DashboardPage.jsx` & `AdminHeader.jsx`.
- [x] **Master Data & Gallery**: Nối `MasterDataPage.jsx` và `GalleryPage.jsx` với `/admin/locations`, `/tags`, `/amenities`, `/brands`, `/surrounding-amenities`, `/room-types`, `/gallery` và `/upload/single`.
- [x] **Bất động sản (`PropertiesPage.jsx`)**: Nối CRUD `/admin/properties` và `/admin/nearby-places`.
- [x] **Nội dung (`ArticlesPage.jsx`, `StaticContentPage.jsx`)**: Nối CRUD `/admin/articles`, `/faqs`, `/partners`, `/static-pages`, `/about-page`.
- [x] **CRM & Hệ thống (`ContactCrmPage.jsx`, `UsersPage.jsx`, `SystemPage.jsx`)**: Nối `/admin/consultations`, `/contact-messages`, `/subscriptions`, `/users`, `/customers`, `/settings`, `/seo-settings`, `/translations`, `/trash`.

---

## 2.2. Tích hợp Public API & Theo từng Tab (Client + Admin)

- [x] **Danh mục quản lý tài sản (Tab Admin + Trang chủ/Khách hàng)**:
  - Admin (`PropertiesPage.jsx`): gọi `GET /admin/properties?category=...&status=...` khi chuyển tab, `GET /admin/properties/:id` khi mở form sửa, và `PATCH /admin/properties/:id` khi cập nhật.
  - Khách hàng (`publicApi.js`, `Projects.jsx`, `ProjectsPage.jsx`, `ProjectDetailPage.jsx`): gọi `GET /api/v1/projects` và `GET /api/v1/projects/:slug` (tự động fallback về dữ liệu tĩnh `projects.js` nếu BE chưa chạy).
- [ ] **Các tab còn lại (Master Data, Nội dung/Tin tức, CRM, Hệ thống)**: tinh chỉnh gọi API theo từng tab riêng & kết nối trang chủ khách hàng tương ứng (`insights`, `brands`, `partners`, `contact`, `about`, `settings`).

---

## 3. Chi tiết các Task cần làm

### Task FE-1 — Tách thư mục, Đăng nhập, Hồ sơ & Dashboard
- **Tái cấu trúc**: Di chuyển toàn bộ code khách hàng hiện tại vào `src/client/`, tạo `src/admin/`, điều phối `/admin/*` vs client ở `src/App.jsx` / `src/main.jsx`.
- **Đăng nhập & Tài khoản cá nhân**:
  - Màn hình đăng nhập Admin (`/admin/login`).
  - Xem, cập nhật hồ sơ cá nhân và đổi mật khẩu.
  - Đăng xuất khỏi hệ thống.
- **Bảng điều khiển (Dashboard)**:
  - Biểu đồ thống kê theo tháng/năm và trạng thái hoạt động hệ thống.
  - Thẻ truy cập nhanh đến: cấu hình website, tài khoản, đổi mật khẩu, đăng xuất, danh sách khách hàng.
  - Xem thông báo mới (trên Header/Dashboard) và mở hướng dẫn sử dụng.

---

### Task FE-2 — Quản lý Thông tin chung & Danh mục tài nguyên
- **Thông tin chung**:
  - Quản lý danh sách **Location**.
  - Quản lý **địa điểm xung quanh**.
  - Quản lý **tiện ích xung quanh** *(trang có sẵn, đang ẩn trên menu)*.
- **Danh mục & Tài nguyên**:
  - Quản lý **Thương hiệu** (xem, thêm, sửa).
  - Quản lý **Tags chung**.
  - Quản lý **Tiện nghi**.
  - Quản lý **Loại phòng** *(trang có sẵn, đang ẩn trên menu)*.
  - Quản lý **Thư viện hình ảnh** (xem, tải lên, chỉnh sửa).
  - Quản lý **Logo Đối tác** (xem, thêm, sửa).

---

### Task FE-3 — Quản lý Hotel / Văn phòng / Bất động sản
- **Hotel**: Xem danh sách, tạo mới và chỉnh sửa (**Sắp ra mắt** & **Đang hoạt động**).
- **Văn phòng**: Xem danh sách, tạo mới và chỉnh sửa (**Đang hoạt động**; mục **Sắp ra mắt** đang ẩn trên menu).
- **Bất động sản**: Xem danh sách, tạo mới và chỉnh sửa (**Đang hoạt động**; mục **Sắp ra mắt** đang ẩn trên menu).
- **Form nhập liệu chi tiết**:
  - Nhập liệu song ngữ **Việt / Anh**.
  - Ảnh đại diện, thư viện ảnh, bản đồ vị trí (tọa độ / Google Maps URL / iframe), danh sách phòng, tiện nghi, thông tin dự án & cấu hình SEO.

---

### Task FE-4 — Quản lý Bài viết, Tin tức & Nội dung khác
- **Bài viết & Tin tức**:
  - Xem danh sách, tạo mới, chỉnh sửa bài viết (trình soạn thảo văn bản, ảnh bìa, SEO).
  - Quản lý danh mục tin tức.
  - Quản lý tags bài viết.
- **Nội dung trang tĩnh & SEO** *(các trang có sẵn, đang ẩn trên menu)*:
  - Quản lý Trang tĩnh.
  - Quản lý SEO trang.
  - Trang Giới thiệu.
  - FAQs.

---

### Task FE-5 — Quản lý Liên hệ, Khách hàng & Hệ thống
- **Liên hệ & Khách hàng**:
  - Quản lý danh sách đăng ký email (kèm xuất dữ liệu).
  - Xem danh sách và chi tiết tin nhắn liên hệ (đánh dấu đã xử lý, xóa).
  - Quản lý danh sách yêu cầu tư vấn (cập nhật trạng thái, xóa).
  - Quản lý danh sách khách hàng *(truy cập từ thẻ trên Dashboard)*.
- **Hệ thống**:
  - Quản lý tài khoản Admin.
  - Xem trang Thông báo.
  - Quản lý bản dịch giao diện (đa ngôn ngữ Việt/Anh).
  - Quản lý **Thùng rác** (xem, khôi phục, xóa vĩnh viễn).
  - **Thiết lập thông tin website** *(truy cập từ thanh đầu trang và Dashboard)*.

---

## 4. Lưu ý tích hợp với `CTH_BE`

- Base URL API đọc từ biến môi trường `VITE_API_URL` (mặc định `http://localhost:5000/api/v1`).
- Tự động gắn `Authorization: Bearer <accessToken>` và xử lý refresh token khi hết hạn.
- Các mục ghi chú **"trang có sẵn, đang ẩn trên menu"** vẫn phải khai báo route & component đầy đủ để truy cập trực tiếp qua URL hoặc nút liên kết, chỉ ẩn khỏi thanh Sidebar mặc định (có thể điều khiển bằng cờ `hidden: true` trong cấu hình menu).
