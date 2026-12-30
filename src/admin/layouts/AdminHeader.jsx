import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Bell,
  Settings,
  HelpCircle,
  User,
  KeyRound,
  LogOut,
  ChevronDown,
  CheckCheck,
} from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext.jsx';
import { useAdminRouter } from '../context/AdminRouterContext.jsx';

export function AdminHeader({
  onOpenMobileMenu,
  notifications = [],
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  onOpenGuide,
}) {
  const { user, logout } = useAdminAuth();
  const { navigate } = useAdminRouter();
  const [notiOpen, setNotiOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notiRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notiRef.current && !notiRef.current.contains(e.target)) setNotiOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate('/admin/login');
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
          aria-label="Mở menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden sm:block">
          <p className="text-xs font-medium text-slate-400">
            Hệ thống quản trị nội dung & tài sản
          </p>
          <p className="text-sm font-semibold text-[#0F1A41]">
            CityHouse More Management
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* User Guide */}
        <button
          type="button"
          onClick={onOpenGuide}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-[#0F1A41] hover:bg-slate-100 transition-colors cursor-pointer"
          title="Hướng dẫn sử dụng"
        >
          <HelpCircle className="w-4 h-4 text-[#0F1A41]" />
          <span>Hướng dẫn</span>
        </button>

        {/* Website Settings shortcut */}
        <button
          type="button"
          onClick={() => navigate('/admin/settings')}
          className="p-2 rounded-xl text-slate-600 hover:text-[#0F1A41] hover:bg-slate-100 transition-colors cursor-pointer"
          title="Thiết lập thông tin Website"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notiRef}>
          <button
            type="button"
            onClick={() => setNotiOpen((v) => !v)}
            className="relative p-2 rounded-xl text-slate-600 hover:text-[#0F1A41] hover:bg-slate-100 transition-colors cursor-pointer"
            title="Thông báo"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#0F1A41] text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notiOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden z-40">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <span className="text-sm font-bold text-[#0F1A41]">
                  Thông báo ({unreadCount} mới)
                </span>
                <button
                  type="button"
                  onClick={onMarkAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F1A41] hover:underline cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Đọc tất cả
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {notifications.slice(0, 5).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => onMarkNotificationRead?.(n.id)}
                    className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer ${
                      !n.isRead ? 'bg-[#0F1A41]/5' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-[#0F1A41]">{n.title}</p>
                      {!n.isRead && (
                        <span className="w-2 h-2 rounded-full bg-[#0F1A41] shrink-0 mt-1" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{n.createdAt}</p>
                  </button>
                ))}
              </div>
              <div className="p-2.5 border-t border-slate-100 bg-slate-50 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setNotiOpen(false);
                    navigate('/admin/notifications');
                  }}
                  className="text-xs font-semibold text-[#0F1A41] hover:underline cursor-pointer"
                >
                  Xem tất cả thông báo →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((v) => !v)}
            className="flex items-center gap-2.5 pl-2 pr-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#0F1A41] text-white text-xs font-bold flex items-center justify-center">
              {(user?.name || 'A').charAt(0).toUpperCase()}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-bold text-[#0F1A41] leading-tight">
                {user?.name || 'Admin'}
              </p>
              <p className="text-[10px] text-slate-500">{user?.role || 'ADMIN'}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl py-1.5 z-40">
              <div className="px-4 py-2.5 border-b border-slate-100">
                <p className="text-xs font-bold text-[#0F1A41] truncate">{user?.name}</p>
                <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('/admin/profile');
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <User className="w-4 h-4 text-slate-400" />
                Hồ sơ cá nhân
              </button>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('/admin/change-password');
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-slate-400" />
                Đổi mật khẩu
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
