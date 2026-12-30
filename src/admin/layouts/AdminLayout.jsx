import React, { useState } from 'react';
import { AdminSidebar } from './AdminSidebar.jsx';
import { AdminHeader } from './AdminHeader.jsx';
import { AdminModal } from '../components/AdminUI.jsx';

export function AdminLayout({
  children,
  badges,
  notifications,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex font-sans">
      <AdminSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        badges={badges}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          onOpenMobileMenu={() => setMobileOpen(true)}
          notifications={notifications}
          onMarkNotificationRead={onMarkNotificationRead}
          onMarkAllNotificationsRead={onMarkAllNotificationsRead}
          onOpenGuide={() => setGuideOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      <AdminModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        title="Hướng dẫn sử dụng Admin Portal"
        subtitle="Quy trình quản trị nội dung & tài sản CityHouse More"
        footer={
          <button
            type="button"
            onClick={() => setGuideOpen(false)}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl hover:bg-[#1C2D6B] cursor-pointer"
          >
            Đã hiểu
          </button>
        }
      >
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-[#0F1A41]/5 border border-[#0F1A41]/15">
            <p className="font-bold text-[#0F1A41] mb-1">1. Dữ liệu song ngữ (VI / EN)</p>
            <p className="text-xs">
              Các trường có nút chuyển đổi <strong>VI / EN</strong> cho phép nhập đồng thời nội dung Tiếng Việt và Tiếng Anh trước khi lưu.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <p className="font-bold text-[#0F1A41] mb-1">2. Quản lý Tài sản & Danh mục</p>
            <p className="text-xs">
              Nên cập nhật <strong>Vị trí (Location)</strong>, <strong>Thương hiệu</strong> và <strong>Tiện nghi</strong> trước khi tạo mới Hotel, Văn phòng hoặc Bất động sản.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <p className="font-bold text-[#0F1A41] mb-1">3. Xóa mềm & Thùng rác</p>
            <p className="text-xs">
              Dự án, bài viết, người dùng và yêu cầu tư vấn khi xóa sẽ được chuyển vào <strong>Thùng rác</strong> để có thể khôi phục hoặc xóa vĩnh viễn.
            </p>
          </div>
        </div>
      </AdminModal>
    </div>
  );
}
