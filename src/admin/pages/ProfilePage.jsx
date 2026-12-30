import React, { useState } from 'react';
import { Save, KeyRound, UserCheck } from 'lucide-react';
import { AdminPageHeader, StatusBadge, useToast } from '../components/AdminUI.jsx';
import { useAdminAuth } from '../context/AdminAuthContext.jsx';

export function ProfilePage({ defaultTab = 'profile' }) {
  const { user, updateProfile, changePassword } = useAdminAuth();
  const { addToast } = useToast();
  const [tab, setTab] = useState(defaultTab);

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    position: user?.position || '',
  });

  const [pwdForm, setPwdForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(profileForm);
      addToast('Đã cập nhật hồ sơ cá nhân thành công.');
    } catch (err) {
      addToast(err.message || 'Cập nhật hồ sơ thất bại.', 'error');
    }
  };

  const handleSavePassword = async (e) => {
    e.preventDefault();
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      addToast('Mật khẩu xác nhận không khớp.', 'error');
      return;
    }
    try {
      await changePassword(pwdForm);
      setPwdForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      addToast('Đã đổi mật khẩu thành công.');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <AdminPageHeader
        title="Tài khoản cá nhân"
        subtitle="Xem, cập nhật thông tin hồ sơ quản trị và đổi mật khẩu đăng nhập."
      />

      {/* Profile Summary Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#0F1A41] text-white font-serif font-bold text-2xl flex items-center justify-center">
            {(user?.name || 'A').charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-bold text-[#0F1A41]">{user?.name}</h2>
              <StatusBadge status={user?.role || 'ADMIN'} />
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{user?.email}</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Đăng nhập gần nhất: {user?.lastLoginAt || 'Hôm nay'}
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer ${
              tab === 'profile' ? 'bg-[#0F1A41] text-white' : 'text-slate-600'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Hồ sơ
          </button>
          <button
            type="button"
            onClick={() => setTab('password')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer ${
              tab === 'password' ? 'bg-[#0F1A41] text-white' : 'text-slate-600'
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" />
            Đổi mật khẩu
          </button>
        </div>
      </div>

      {tab === 'profile' ? (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Họ và tên</label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email</label>
              <input
                type="email"
                required
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Số điện thoại</label>
              <input
                type="text"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Chức vụ</label>
              <input
                type="text"
                value={profileForm.position}
                onChange={(e) => setProfileForm({ ...profileForm, position: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41]"
              />
            </div>
          </div>
          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Lưu thay đổi
            </button>
          </div>
        </form>
      ) : (
        <form
          onSubmit={handleSavePassword}
          className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mật khẩu hiện tại</label>
            <input
              type="password"
              required
              value={pwdForm.currentPassword}
              onChange={(e) => setPwdForm({ ...pwdForm, currentPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mật khẩu mới</label>
              <input
                type="password"
                required
                value={pwdForm.newPassword}
                onChange={(e) => setPwdForm({ ...pwdForm, newPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Xác nhận mật khẩu mới</label>
              <input
                type="password"
                required
                value={pwdForm.confirmPassword}
                onChange={(e) => setPwdForm({ ...pwdForm, confirmPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41]"
              />
            </div>
          </div>
          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              Cập nhật mật khẩu
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
