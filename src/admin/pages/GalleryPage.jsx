import React, { useState } from 'react';
import { Plus, Star, Trash2, Pencil } from 'lucide-react';
import {
  AdminPageHeader,
  AdminModal,
  ConfirmDialog,
  useToast,
} from '../components/AdminUI.jsx';
import { ImageUploader } from '../components/ImageUploader.jsx';

export function GalleryPage({ gallery, setGallery }) {
  const { addToast } = useToast();
  const [catFilter, setCatFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ title: '', category: 'HOTEL', url: '', isFeatured: false, orderIndex: 1 });

  const filtered = gallery.filter((g) => catFilter === 'ALL' || g.category === catFilter);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: '', category: 'HOTEL', url: '', isFeatured: false, orderIndex: gallery.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ ...item });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing) {
      setGallery((prev) => prev.map((g) => (g.id === editing.id ? { ...g, ...form } : g)));
      addToast('Đã cập nhật hình ảnh.');
    } else {
      setGallery((prev) => [{ id: `gal-${Date.now()}`, ...form }, ...prev]);
      addToast('Đã tải lên hình ảnh mới.');
    }
    setModalOpen(false);
  };

  const toggleFeatured = (id) => {
    setGallery((prev) =>
      prev.map((g) => (g.id === id ? { ...g, isFeatured: !g.isFeatured } : g))
    );
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Thư viện hình ảnh"
        subtitle="Quản lý, tải lên và sắp xếp hình ảnh tài sản hiển thị trên hệ thống."
        badge={`${filtered.length} ảnh`}
        actions={
          <div className="flex items-center gap-2.5">
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
            >
              <option value="ALL">Tất cả phân loại</option>
              <option value="HOTEL">Hotel</option>
              <option value="OFFICE">Văn phòng</option>
              <option value="APARTMENT">Bất động sản</option>
            </select>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Tải ảnh lên
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs group"
          >
            <div className="aspect-[16/10] bg-slate-100 relative overflow-hidden">
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-[#0F1A41]/85 text-white text-[10px] font-bold">
                  {item.category}
                </span>
                {item.isFeatured && (
                  <span className="px-2 py-0.5 rounded-md bg-white text-[#0F1A41] text-[10px] font-bold shadow-xs">
                    Nổi bật
                  </span>
                )}
              </div>
            </div>
            <div className="p-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F1A41] truncate">{item.title}</p>
                <p className="text-[11px] text-slate-400">Thứ tự: #{item.orderIndex}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFeatured(item.id)}
                  className={`p-1.5 rounded-lg cursor-pointer ${
                    item.isFeatured
                      ? 'text-amber-500 bg-amber-50'
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                  title="Đánh dấu nổi bật"
                >
                  <Star className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F1A41] hover:bg-slate-100 cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Chỉnh sửa hình ảnh' : 'Tải lên hình ảnh mới'}
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              form="gallery-form"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer"
            >
              Lưu hình ảnh
            </button>
          </>
        }
      >
        <form id="gallery-form" onSubmit={handleSave} className="space-y-4">
          <ImageUploader
            label="Chọn tệp hoặc URL ảnh"
            value={form.url}
            onChange={(url) => setForm({ ...form, url })}
          />
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Chú thích (Caption) *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phân loại</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              >
                <option value="HOTEL">Hotel</option>
                <option value="OFFICE">Văn phòng</option>
                <option value="APARTMENT">Bất động sản</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Thứ tự hiển thị</label>
              <input
                type="number"
                value={form.orderIndex}
                onChange={(e) => setForm({ ...form, orderIndex: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              />
            </div>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          setGallery((prev) => prev.filter((g) => g.id !== deleteTarget.id));
          addToast('Đã xóa hình ảnh.');
        }}
        title="Xóa hình ảnh"
        message={`Bạn có chắc muốn xóa ảnh "${deleteTarget?.title}"?`}
      />
    </div>
  );
}
