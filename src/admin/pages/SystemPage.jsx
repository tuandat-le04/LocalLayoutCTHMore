import React, { useState, useEffect } from 'react';
import { CheckCheck, RotateCcw, Trash2, Save, Pencil } from 'lucide-react';
import {
  AdminPageHeader,
  AdminTable,
  AdminModal,
  ConfirmDialog,
  useToast,
} from '../components/AdminUI.jsx';
import { BilingualInput } from '../components/BilingualInput.jsx';
import { adminApi } from '../services/api.js';

export function SystemPage({
  mode,
  notifications,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  translations,
  setTranslations,
  trashItems,
  onRestoreTrash,
  onPermanentDeleteTrash,
  websiteSettings,
  setWebsiteSettings,
}) {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [editingTr, setEditingTr] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [settingsForm, setSettingsForm] = useState(websiteSettings || {});

  useEffect(() => {
    if (websiteSettings) {
      setSettingsForm(websiteSettings);
    }
  }, [websiteSettings]);

  if (mode === 'notifications') {
    return (
      <div className="max-w-4xl space-y-6">
        <AdminPageHeader
          title="Thông báo hệ thống"
          subtitle="Theo dõi các thông báo mới từ biểu mẫu tư vấn, liên hệ và hoạt động nội bộ."
          actions={
            <button
              type="button"
              onClick={() => {
                onMarkAllNotificationsRead();
                addToast('Đã đánh dấu tất cả thông báo là đã đọc.');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1A41] text-white text-xs font-semibold cursor-pointer"
            >
              <CheckCheck className="w-4 h-4" />
              Đánh dấu đã đọc tất cả
            </button>
          }
        />

        <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden shadow-xs">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-5 flex items-start justify-between gap-4 ${
                !n.isRead ? 'bg-[#0F1A41]/5' : ''
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-[#0F1A41]">{n.title}</p>
                  {!n.isRead && (
                    <span className="px-2 py-0.5 rounded-full bg-[#0F1A41] text-white text-[10px] font-bold">
                      Mới
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 mt-1">{n.message}</p>
                <p className="text-xs text-slate-400 mt-1.5">{n.createdAt}</p>
              </div>
              {!n.isRead && (
                <button
                  type="button"
                  onClick={() => onMarkNotificationRead(n.id)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#0F1A41] hover:bg-slate-50 shrink-0 cursor-pointer"
                >
                  Đánh dấu đã đọc
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'translations') {
    const filtered = translations.filter((t) =>
      `${t.key} ${t.content?.vi} ${t.content?.en}`.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Đa ngôn ngữ giao diện (VI / EN)"
          subtitle="Quản lý bản dịch các chuỗi văn bản tĩnh trên website."
        />
        <AdminTable
          data={filtered}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Tìm theo key hoặc nội dung..."
          columns={[
            { key: 'key', label: 'Key', render: (r) => <code className="text-xs font-semibold bg-slate-100 px-2 py-1 rounded">{r.key}</code> },
            { key: 'group', label: 'Nhóm', render: (r) => <span className="text-xs text-slate-500">{r.group}</span> },
            { key: 'vi', label: 'Tiếng Việt', render: (r) => <span className="text-xs">{r.content?.vi}</span> },
            { key: 'en', label: 'English', render: (r) => <span className="text-xs text-slate-500">{r.content?.en}</span> },
            {
              key: 'actions',
              label: 'Sửa',
              className: 'text-right',
              cellClassName: 'text-right',
              render: (r) => (
                <button type="button" onClick={() => setEditingTr({ ...r })} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
                  <Pencil className="w-4 h-4" />
                </button>
              ),
            },
          ]}
        />

        <AdminModal
          open={Boolean(editingTr)}
          onClose={() => setEditingTr(null)}
          title={`Cập nhật bản dịch: ${editingTr?.key || ''}`}
          footer={
            <button
              type="button"
              onClick={async () => {
                try {
                  const res = await adminApi.put('/admin/translations', {
                    key: editingTr.key,
                    content: editingTr.content,
                  });
                  const saved = res?.data || editingTr;
                  setTranslations((prev) =>
                    prev.map((t) => (t.key === editingTr.key ? saved : t))
                  );
                  addToast('Đã cập nhật bản dịch.');
                  setEditingTr(null);
                } catch (err) {
                  addToast(err.message || 'Không thể lưu bản dịch', 'error');
                }
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer"
            >
              Lưu bản dịch
            </button>
          }
        >
          {editingTr && (
            <BilingualInput
              label="Nội dung bản dịch"
              value={editingTr.content}
              onChange={(content) => setEditingTr({ ...editingTr, content })}
            />
          )}
        </AdminModal>
      </div>
    );
  }

  if (mode === 'trash') {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Thùng rác (Soft Delete)"
          subtitle="Khôi phục dữ liệu đã xóa mềm (Dự án, Bài viết, Người dùng, Yêu cầu tư vấn) hoặc xóa vĩnh viễn."
          badge={`${trashItems.length} mục`}
        />
        <AdminTable
          data={trashItems}
          emptyTitle="Thùng rác trống"
          emptyDescription="Không có dữ liệu nào bị xóa mềm."
          columns={[
            {
              key: 'type',
              label: 'Phân loại',
              render: (r) => (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                  {r.type}
                </span>
              ),
            },
            { key: 'label', label: 'Tên bản ghi', render: (r) => <span className="font-semibold text-[#0F1A41]">{r.label}</span> },
            { key: 'detail', label: 'Chi tiết', render: (r) => <span className="text-xs text-slate-500">{r.detail}</span> },
            { key: 'deletedAt', label: 'Thời gian xóa', render: (r) => <span className="text-xs text-slate-400">{r.deletedAt}</span> },
            {
              key: 'actions',
              label: 'Thao tác',
              className: 'text-right',
              cellClassName: 'text-right',
              render: (r) => (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onRestoreTrash(r)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Khôi phục
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(r)}
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Xóa vĩnh viễn"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ),
            },
          ]}
        />

        <ConfirmDialog
          open={Boolean(deleteTarget)}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => onPermanentDeleteTrash(deleteTarget)}
          title="Xóa vĩnh viễn"
          message={`Dữ liệu "${deleteTarget?.label}" sẽ bị xóa vĩnh viễn và không thể khôi phục.`}
          confirmLabel="Xóa vĩnh viễn"
        />
      </div>
    );
  }

  // Website Settings
  return (
    <div className="max-w-4xl space-y-6">
      <AdminPageHeader
        title="Thiết lập thông tin Website"
        subtitle="Cấu hình thông tin doanh nghiệp, hotline, liên kết mạng xã hội và thông số hiển thị."
      />

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            const res = await adminApi.put('/admin/settings', settingsForm);
            setWebsiteSettings(res?.data || settingsForm);
            addToast('Đã lưu cấu hình Website.');
          } catch (err) {
            addToast(err.message || 'Không thể lưu cấu hình Website', 'error');
          }
        }}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5 shadow-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tên thương hiệu</label>
            <input
              type="text"
              value={settingsForm.companyName}
              onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Hotline</label>
            <input
              type="text"
              value={settingsForm.hotline}
              onChange={(e) => setSettingsForm({ ...settingsForm, hotline: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email liên hệ</label>
            <input
              type="email"
              value={settingsForm.email}
              onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Địa chỉ trụ sở</label>
            <input
              type="text"
              value={settingsForm.address}
              onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
        </div>

        <BilingualInput
          label="Tagline chính"
          value={settingsForm.tagline}
          onChange={(tagline) => setSettingsForm({ ...settingsForm, tagline })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Số năm kinh nghiệm</label>
            <input
              type="text"
              value={settingsForm.yearsExperience}
              onChange={(e) => setSettingsForm({ ...settingsForm, yearsExperience: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tổng số căn hộ / phòng</label>
            <input
              type="text"
              value={settingsForm.totalUnits}
              onChange={(e) => setSettingsForm({ ...settingsForm, totalUnits: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tỷ lệ lấp đầy trung bình</label>
            <input
              type="text"
              value={settingsForm.occupancyRate}
              onChange={(e) => setSettingsForm({ ...settingsForm, occupancyRate: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Lưu cấu hình Website
          </button>
        </div>
      </form>
    </div>
  );
}
