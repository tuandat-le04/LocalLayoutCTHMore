import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import {
  AdminPageHeader,
  AdminTable,
  AdminModal,
  ConfirmDialog,
  StatusBadge,
  useToast,
} from '../components/AdminUI.jsx';
import { BilingualInput } from '../components/BilingualInput.jsx';
import { RichTextEditor } from '../components/RichTextEditor.jsx';
import { adminApi } from '../services/api.js';
import { normalizeArticle } from '../services/adminNormalizers.js';
import { ImageUploader } from '../components/ImageUploader.jsx';

export function ArticlesPage({
  articles,
  setArticles,
  categories = [],
  tags = [],
  onMoveToTrash,
}) {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({
    title: { vi: '', en: '' },
    excerpt: { vi: '', en: '' },
    content: { vi: '', en: '' },
    categoryId: '',
    coverImage: '',
    status: 'PUBLISHED',
    slug: '',
  });

  const filtered = articles.filter((a) => {
    const matchSearch = `${a.title?.vi || ''} ${a.title?.en || ''}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const openCreate = () => {
    setEditing(null);
    setForm({
      title: { vi: '', en: '' },
      excerpt: { vi: '', en: '' },
      content: { vi: '', en: '' },
      categoryId: categories[0]?.id || '',
      coverImage: '',
      status: 'PUBLISHED',
      slug: '',
    });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ ...item });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      slug: form.slug || undefined,
      excerpt: form.excerpt,
      content: form.content,
      coverImageUrl: form.coverImageUrl,
      isPublished: form.status === 'PUBLISHED',
      categoryIds: form.categoryId ? [form.categoryId] : [],
      tagIds: form.tagIds || [],
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
    };

    try {
      if (editing) {
        const res = await adminApi.put(`/admin/articles/${editing.id}`, payload);
        const saved = normalizeArticle(res?.data || { ...editing, ...payload });
        setArticles((prev) => prev.map((a) => (a.id === editing.id ? saved : a)));
        addToast('Đã cập nhật bài viết.');
      } else {
        const res = await adminApi.post('/admin/articles', payload);
        const created = normalizeArticle(res?.data || { id: `art-${Date.now()}`, ...payload });
        setArticles((prev) => [created, ...prev]);
        addToast('Đã tạo bài viết mới.');
      }
      setModalOpen(false);
    } catch (err) {
      addToast(err.message || 'Không thể lưu bài viết', 'error');
    }
  };

  const columns = [
    {
      key: 'title',
      label: 'Bài viết',
      render: (r) => (
        <div className="flex items-center gap-3">
          {r.coverImage && (
            <img
              src={r.coverImage}
              alt={r.title?.vi}
              className="w-12 h-9 rounded-lg object-cover shrink-0"
            />
          )}
          <div className="min-w-0">
            <p className="font-semibold text-[#0F1A41] line-clamp-1">{r.title?.vi}</p>
            <p className="text-xs text-slate-400">{r.categoryName}</p>
          </div>
        </div>
      ),
    },
    { key: 'status', label: 'Trạng thái', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'publishedAt', label: 'Ngày đăng', render: (r) => <span className="text-xs text-slate-500">{r.publishedAt}</span> },
    { key: 'views', label: 'Lượt xem', render: (r) => <span className="text-xs font-medium">{r.views}</span> },
    {
      key: 'actions',
      label: 'Thao tác',
      className: 'text-right',
      cellClassName: 'text-right',
      render: (r) => (
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => openEdit(r)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F1A41] hover:bg-slate-100 cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(r)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Bài viết & Tin tức"
        subtitle="Soạn thảo bài viết song ngữ, ảnh bìa, danh mục và tối ưu SEO."
        badge={`${articles.length} bài viết`}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Viết bài mới
          </button>
        }
      />

      <AdminTable
        columns={columns}
        data={filtered}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tìm bài viết theo tiêu đề..."
        filters={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
          >
            <option value="ALL">Tất cả trạng thái</option>
            <option value="PUBLISHED">Đã xuất bản</option>
            <option value="DRAFT">Bản nháp</option>
          </select>
        }
      />

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
        maxWidth="max-w-3xl"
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
              form="article-form"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer"
            >
              {editing ? 'Lưu bài viết' : 'Xuất bản'}
            </button>
          </>
        }
      >
        <form id="article-form" onSubmit={handleSave} className="space-y-4">
          <BilingualInput
            label="Tiêu đề bài viết"
            required
            value={form.title}
            onChange={(title) => setForm({ ...form, title })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Danh mục</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name?.vi}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Trạng thái</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              >
                <option value="PUBLISHED">Xuất bản ngay</option>
                <option value="DRAFT">Lưu bản nháp</option>
              </select>
            </div>
          </div>
          <ImageUploader
            label="Ảnh bìa bài viết"
            value={form.coverImage}
            onChange={(coverImage) => setForm({ ...form, coverImage })}
          />
          <BilingualInput
            label="Tóm tắt ngắn (Excerpt)"
            multiline
            rows={2}
            value={form.excerpt}
            onChange={(excerpt) => setForm({ ...form, excerpt })}
          />
          <RichTextEditor
            label="Nội dung chi tiết"
            value={form.content}
            onChange={(content) => setForm({ ...form, content })}
          />
          {tags.length > 0 && (
            <p className="text-[11px] text-slate-400">
              Tags bài viết hiện có: {tags.filter((t) => t.type === 'ARTICLE').map((t) => `#${t.name?.vi}`).join(', ')}
            </p>
          )}
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          try {
            await adminApi.delete(`/admin/articles/${deleteTarget.id}`);
            setArticles((prev) => prev.filter((a) => a.id !== deleteTarget.id));
            onMoveToTrash?.({
              id: deleteTarget.id,
              entityType: 'article',
              type: 'Article',
              label: deleteTarget.title?.vi || deleteTarget.slug,
              detail: deleteTarget.categoryName || deleteTarget.slug,
              deletedAt: new Date().toISOString(),
            });
            addToast('Đã chuyển bài viết vào Thùng rác.');
          } catch (err) {
            addToast(err.message || 'Không thể xóa bài viết', 'error');
          }
        }}
        title="Xóa mềm bài viết"
        message={`Bài viết "${deleteTarget?.title?.vi}" sẽ được chuyển vào Thùng rác.`}
      />
    </div>
  );
}
