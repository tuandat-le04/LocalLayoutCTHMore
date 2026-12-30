import React, { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Save } from 'lucide-react';
import {
  AdminPageHeader,
  AdminTable,
  AdminModal,
  ConfirmDialog,
  useToast,
} from '../components/AdminUI.jsx';
import { BilingualInput } from '../components/BilingualInput.jsx';
import { RichTextEditor } from '../components/RichTextEditor.jsx';
import { adminApi } from '../services/api.js';

export function StaticContentPage({
  mode,
  staticPages,
  setStaticPages,
  seoSettings,
  setSeoSettings,
  faqs,
  setFaqs,
  aboutPage,
  setAboutPage,
}) {
  const { addToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [aboutForm, setAboutForm] = useState({
    heroTitle: { vi: 'Về Hệ Thống CityHouse More', en: 'About CityHouse More' },
    vision: { vi: '', en: '' },
    story: { vi: '', en: '' },
  });

  useEffect(() => {
    if (aboutPage) {
      setAboutForm({
        heroTitle: aboutPage.heroTitle || { vi: '', en: '' },
        vision: aboutPage.vision || { vi: '', en: '' },
        story: aboutPage.story || aboutPage.content || { vi: '', en: '' },
      });
    }
  }, [aboutPage]);

  const [form, setForm] = useState({});

  if (mode === 'about-page') {
    return (
      <div className="max-w-4xl space-y-6">
        <AdminPageHeader
          title="Trang Giới thiệu (About Page)"
          subtitle="Cập nhật nội dung trang Giới thiệu hệ thống CityHouse More."
          badge="Đang ẩn trên menu"
        />
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              const res = await adminApi.put('/admin/about-page', aboutForm);
              if (res?.data) setAboutPage?.(res.data);
              addToast('Đã lưu nội dung Trang Giới thiệu.');
            } catch (err) {
              addToast(err.message || 'Không thể lưu Trang Giới thiệu', 'error');
            }
          }}
          className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5 shadow-xs"
        >
          <BilingualInput
            label="Tiêu đề trang"
            value={aboutForm.heroTitle}
            onChange={(heroTitle) => setAboutForm({ ...aboutForm, heroTitle })}
          />
          <BilingualInput
            label="Tầm nhìn & Sứ mệnh"
            multiline
            rows={3}
            value={aboutForm.vision}
            onChange={(vision) => setAboutForm({ ...aboutForm, vision })}
          />
          <RichTextEditor
            label="Câu chuyện thương hiệu"
            value={aboutForm.story}
            onChange={(story) => setAboutForm({ ...aboutForm, story })}
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F1A41] text-white text-sm font-semibold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Lưu thay đổi
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (mode === 'seo-settings') {
    const openEditSeo = (item) => {
      setEditing(item);
      setForm({ ...item });
      setModalOpen(true);
    };

    const handleSaveSeo = async (e) => {
      e.preventDefault();
      try {
        const res = await adminApi.put('/admin/seo-settings', form);
        const saved = res?.data || { ...editing, ...form };
        setSeoSettings((prev) => prev.map((s) => (s.id === editing.id ? saved : s)));
        addToast('Đã cập nhật cấu hình SEO.');
        setModalOpen(false);
      } catch (err) {
        addToast(err.message || 'Không thể lưu cấu hình SEO', 'error');
      }
    };

    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Cấu hình SEO theo trang"
          subtitle="Quản lý Meta Title, Meta Description và Keywords song ngữ cho từng route."
          badge="Đang ẩn trên menu"
        />
        <AdminTable
          data={seoSettings}
          columns={[
            { key: 'label', label: 'Trang', render: (r) => <span className="font-semibold text-[#0F1A41]">{r.label}</span> },
            { key: 'title', label: 'SEO Title (VI)', render: (r) => <span className="text-xs">{r.title?.vi}</span> },
            { key: 'keywords', label: 'Keywords', render: (r) => <span className="text-xs text-slate-400">{r.keywords}</span> },
            {
              key: 'actions',
              label: 'Sửa',
              className: 'text-right',
              cellClassName: 'text-right',
              render: (r) => (
                <button
                  type="button"
                  onClick={() => openEditSeo(r)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F1A41] hover:bg-slate-100 cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              ),
            },
          ]}
        />
        <AdminModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title={`Cấu hình SEO: ${editing?.label || ''}`}
          footer={
            <button
              type="submit"
              form="seo-form"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer"
            >
              Lưu SEO
            </button>
          }
        >
          <form id="seo-form" onSubmit={handleSaveSeo} className="space-y-4">
            <BilingualInput
              label="SEO Title"
              value={form.title}
              onChange={(title) => setForm({ ...form, title })}
            />
            <BilingualInput
              label="SEO Description"
              multiline
              rows={3}
              value={form.description}
              onChange={(description) => setForm({ ...form, description })}
            />
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Keywords</label>
              <input
                type="text"
                value={form.keywords || ''}
                onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              />
            </div>
          </form>
        </AdminModal>
      </div>
    );
  }

  if (mode === 'faqs') {
    const openCreateFaq = () => {
      setEditing(null);
      setForm({ question: { vi: '', en: '' }, answer: { vi: '', en: '' }, orderIndex: faqs.length + 1 });
      setModalOpen(true);
    };
    const openEditFaq = (item) => {
      setEditing(item);
      setForm({ ...item });
      setModalOpen(true);
    };
    const handleSaveFaq = async (e) => {
      e.preventDefault();
      try {
        if (editing) {
          const res = await adminApi.put(`/admin/faqs/${editing.id}`, form);
          const saved = res?.data || { ...editing, ...form };
          setFaqs((prev) => prev.map((f) => (f.id === editing.id ? saved : f)));
          addToast('Đã cập nhật FAQ.');
        } else {
          const res = await adminApi.post('/admin/faqs', form);
          const created = res?.data || { id: `faq-${Date.now()}`, ...form };
          setFaqs((prev) => [created, ...prev]);
          addToast('Đã thêm FAQ mới.');
        }
        setModalOpen(false);
      } catch (err) {
        addToast(err.message || 'Không thể lưu FAQ', 'error');
      }
    };

    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Câu hỏi thường gặp (FAQs)"
          subtitle="Quản lý danh sách câu hỏi & giải đáp dành cho Chủ đầu tư."
          badge="Đang ẩn trên menu"
          actions={
            <button
              type="button"
              onClick={openCreateFaq}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1A41] text-white text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Thêm FAQ
            </button>
          }
        />
        <AdminTable
          data={faqs}
          columns={[
            { key: 'orderIndex', label: '#', render: (r) => <span className="text-xs font-bold">{r.orderIndex}</span> },
            { key: 'question', label: 'Câu hỏi', render: (r) => <span className="font-semibold text-[#0F1A41]">{r.question?.vi}</span> },
            { key: 'answer', label: 'Trả lời', render: (r) => <span className="text-xs text-slate-500 line-clamp-1">{r.answer?.vi}</span> },
            {
              key: 'actions',
              label: 'Thao tác',
              className: 'text-right',
              cellClassName: 'text-right',
              render: (r) => (
                <div className="inline-flex gap-1">
                  <button type="button" onClick={() => openEditFaq(r)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(r)} className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ),
            },
          ]}
        />
        <AdminModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editing ? 'Chỉnh sửa FAQ' : 'Thêm FAQ'}
          footer={
            <button type="submit" form="faq-form" className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer">
              Lưu FAQ
            </button>
          }
        >
          <form id="faq-form" onSubmit={handleSaveFaq} className="space-y-4">
            <BilingualInput label="Câu hỏi" required value={form.question} onChange={(question) => setForm({ ...form, question })} />
            <BilingualInput label="Câu trả lời" multiline rows={4} value={form.answer} onChange={(answer) => setForm({ ...form, answer })} />
          </form>
        </AdminModal>
        <ConfirmDialog
          open={Boolean(deleteTarget)}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => {
            setFaqs((prev) => prev.filter((f) => f.id !== deleteTarget.id));
            addToast('Đã xóa FAQ.');
          }}
          title="Xóa FAQ"
          message="Bạn có chắc muốn xóa câu hỏi này?"
        />
      </div>
    );
  }

  // Default: Static Pages
  const openEditStatic = (item) => {
    setEditing(item);
    setForm({ ...item });
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Trang tĩnh (Static Pages)"
        subtitle="Quản lý nội dung các trang pháp lý, điều khoản, chính sách bảo mật."
        badge="Đang ẩn trên menu"
      />
      <AdminTable
        data={staticPages}
        columns={[
          { key: 'title', label: 'Tiêu đề trang', render: (r) => <span className="font-semibold text-[#0F1A41]">{r.title?.vi}</span> },
          { key: 'slug', label: 'Slug', render: (r) => <code className="text-xs bg-slate-100 px-2 py-0.5 rounded">/{r.slug}</code> },
          { key: 'updatedAt', label: 'Cập nhật', render: (r) => <span className="text-xs text-slate-400">{r.updatedAt}</span> },
          {
            key: 'actions',
            label: 'Sửa',
            className: 'text-right',
            cellClassName: 'text-right',
            render: (r) => (
              <button type="button" onClick={() => openEditStatic(r)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
                <Pencil className="w-4 h-4" />
              </button>
            ),
          },
        ]}
      />
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Chỉnh sửa: ${editing?.title?.vi || ''}`}
        maxWidth="max-w-3xl"
        footer={
          <button type="submit" form="static-form" className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer">
            Lưu nội dung
          </button>
        }
      >
        <form
          id="static-form"
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              const res = await adminApi.put(`/admin/static-pages/${editing.id}`, form);
              const saved = res?.data || { ...editing, ...form };
              setStaticPages((prev) => prev.map((p) => (p.id === editing.id ? saved : p)));
              addToast('Đã cập nhật trang tĩnh.');
              setModalOpen(false);
            } catch (err) {
              addToast(err.message || 'Không thể lưu trang tĩnh', 'error');
            }
          }}
          className="space-y-4"
        >
          <BilingualInput label="Tiêu đề trang" value={form.title} onChange={(title) => setForm({ ...form, title })} />
          <RichTextEditor label="Nội dung trang" value={form.content} onChange={(content) => setForm({ ...form, content })} />
        </form>
      </AdminModal>
    </div>
  );
}
