import React, { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, MapPin, Eye, Layers, Image as ImageIcon, Globe } from 'lucide-react';
import {
  AdminPageHeader,
  AdminTable,
  AdminModal,
  ConfirmDialog,
  StatusBadge,
  useToast,
} from '../components/AdminUI.jsx';
import { BilingualInput } from '../components/BilingualInput.jsx';
import { ImageUploader } from '../components/ImageUploader.jsx';
import { adminApi } from '../services/api.js';
import { normalizeProperty } from '../services/adminNormalizers.js';

const CATEGORY_LABELS = {
  HOTEL: 'Hotel',
  OFFICE: 'Văn phòng',
  APARTMENT: 'Bất động sản',
};

const STATUS_LABELS = {
  ACTIVE: 'Đang hoạt động',
  COMING_SOON: 'Sắp ra mắt',
  CLOSED: 'Ngừng hoạt động',
};

const EMPTY_FORM = {
  name: { vi: '', en: '' },
  slug: '',
  category: 'HOTEL',
  status: 'ACTIVE',
  locationId: '',
  brandId: '',
  address: '',
  scale: '',
  area: '',
  priceRange: '',
  latitude: '',
  longitude: '',
  googleMapUrl: '',
  googleMapIframeUrl: '',
  thumbnail: '',
  description: { vi: '', en: '' },
  amenityIds: [],
  tagIds: [],
  seoTitle: { vi: '', en: '' },
  seoDescription: { vi: '', en: '' },
  seoKeywords: '',
};

export function PropertiesPage({
  category = 'HOTEL',
  statusFilter = 'ACTIVE',
  properties,
  setProperties,
  locations = [],
  brands = [],
  amenities = [],
  tags = [],
  onMoveToTrash,
}) {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loadingTab, setLoadingTab] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingTab(true);
    adminApi
      .get(`/admin/properties?category=${category}&status=${statusFilter}&limit=100`)
      .then((res) => {
        if (!active || !Array.isArray(res?.data)) return;
        const fetched = res.data.map(normalizeProperty);
        setProperties((prev) => {
          const others = prev.filter(
            (p) => !(p.category === category && (!statusFilter || p.status === statusFilter))
          );
          return [...fetched, ...others];
        });
      })
      .catch(() => {
        // Keep existing state if request fails
      })
      .finally(() => {
        if (active) setLoadingTab(false);
      });
    return () => {
      active = false;
    };
  }, [category, statusFilter, setProperties]);

  const filtered = properties.filter((p) => {
    const matchCat = p.category === category;
    const matchStatus = !statusFilter || p.status === statusFilter;
    const nameStr = `${p.name?.vi || ''} ${p.name?.en || ''} ${p.address || ''}`.toLowerCase();
    const matchSearch = nameStr.includes(search.toLowerCase());
    return matchCat && matchStatus && matchSearch;
  });

  const openCreate = () => {
    setEditing(null);
    setActiveTab('general');
    setForm({
      ...EMPTY_FORM,
      category,
      status: statusFilter || 'ACTIVE',
      locationId: locations[0]?.id || '',
      brandId: brands[0]?.id || '',
    });
    setModalOpen(true);
  };

  const openEdit = async (item) => {
    setEditing(item);
    setActiveTab('general');
    setForm({
      ...EMPTY_FORM,
      ...item,
    });
    setModalOpen(true);
    try {
      const res = await adminApi.get(`/admin/properties/${item.id}`);
      if (res?.data) {
        setForm({
          ...EMPTY_FORM,
          ...normalizeProperty(res.data),
        });
      }
    } catch {
      // Fallback to list item data
    }
  };

  const toggleId = (field, id) => {
    setForm((prev) => {
      const list = prev[field] || [];
      return {
        ...prev,
        [field]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
      };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const slug =
      form.slug ||
      (form.name?.vi || 'du-an')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const payload = {
      ...form,
      slug,
      addressLine: form.address || form.addressLine || '',
      images: form.thumbnail ? [form.thumbnail, ...(Array.isArray(form.images) ? form.images.filter((i) => i !== form.thumbnail) : [])] : form.images || [],
      latitude: form.latitude ? Number(form.latitude) : null,
      longitude: form.longitude ? Number(form.longitude) : null,
    };

    try {
      if (editing) {
        const res = await adminApi.patch(`/admin/properties/${editing.id}`, payload);
        const saved = normalizeProperty(res?.data || { ...editing, ...payload });
        setProperties((prev) => prev.map((p) => (p.id === editing.id ? saved : p)));
        addToast('Đã cập nhật thông tin dự án.');
      } else {
        const res = await adminApi.post('/admin/properties', payload);
        const created = normalizeProperty(res?.data || { id: `prop-${Date.now()}`, ...payload });
        setProperties((prev) => [created, ...prev]);
        addToast('Đã thêm mới dự án thành công.');
      }
      setModalOpen(false);
    } catch (err) {
      addToast(err.message || 'Không thể lưu dự án', 'error');
    }
  };

  const handleDelete = async (item) => {
    try {
      await adminApi.delete(`/admin/properties/${item.id}`);
      setProperties((prev) => prev.filter((p) => p.id !== item.id));
      onMoveToTrash?.({
        id: item.id,
        entityType: 'property',
        type: 'Property',
        label: item.name?.vi || item.slug,
        detail: `${item.category} · ${item.address || ''}`,
        deletedAt: new Date().toISOString(),
      });
      addToast('Đã chuyển dự án vào Thùng rác.');
    } catch (err) {
      addToast(err.message || 'Không thể xóa dự án', 'error');
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Dự án / Tòa nhà',
      render: (r) => (
        <div className="flex items-center gap-3">
          <div className="w-14 h-10 rounded-lg bg-slate-100 overflow-hidden shrink-0">
            {r.thumbnail ? (
              <img src={r.thumbnail} alt={r.name?.vi} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-300">
                <ImageIcon className="w-4 h-4" />
              </div>
            )}
          </div>
          <div>
            <p className="font-semibold text-[#0F1A41]">{r.name?.vi || r.name?.en || r.slug}</p>
            <p className="text-xs text-slate-400 line-clamp-1">{r.address || '—'}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'brand',
      label: 'Thương hiệu',
      render: (r) => {
        const b = brands.find((x) => x.id === r.brandId);
        return <span className="text-xs font-medium text-slate-700">{b?.name || '—'}</span>;
      },
    },
    {
      key: 'scale',
      label: 'Quy mô',
      render: (r) => (
        <span className="text-xs">
          {typeof r.scale === 'object' ? r.scale?.vi || r.scale?.en || '—' : r.scale || '—'}
        </span>
      ),
    },
    { key: 'status', label: 'Trạng thái', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'updatedAt', label: 'Cập nhật', render: (r) => <span className="text-xs text-slate-400">{r.updatedAt}</span> },
    {
      key: 'actions',
      label: 'Thao tác',
      className: 'text-right',
      cellClassName: 'text-right',
      render: (r) => (
        <div className="inline-flex items-center gap-1">
          <a
            href={`/dang-hoat-dong/${r.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#0F1A41] hover:bg-slate-100"
            title="Xem trang chi tiết"
          >
            <Eye className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => openEdit(r)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F1A41] hover:bg-slate-100 cursor-pointer"
            title="Chỉnh sửa"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(r)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
            title="Xóa mềm"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const catLabel = CATEGORY_LABELS[category] || category;
  const stLabel = STATUS_LABELS[statusFilter] || 'Tất cả';

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={`${catLabel} — ${stLabel}`}
        subtitle={`Quản lý danh sách ${catLabel.toLowerCase()} (${stLabel.toLowerCase()}), thông tin song ngữ, bản đồ và cấu hình SEO.`}
        badge={`${filtered.length} dự án`}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Thêm {catLabel}
          </button>
        }
      />

      <AdminTable
        columns={columns}
        data={filtered}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder={`Tìm ${catLabel.toLowerCase()} theo tên hoặc địa chỉ...`}
      />

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Chỉnh sửa: ${editing.name?.vi}` : `Thêm mới ${catLabel}`}
        subtitle="Nhập liệu song ngữ Việt/Anh, tọa độ bản đồ và cấu hình SEO."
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
              form="property-form"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0F1A41] hover:bg-[#1C2D6B] rounded-xl cursor-pointer"
            >
              {editing ? 'Lưu thay đổi' : 'Tạo dự án'}
            </button>
          </>
        }
      >
        {/* Modal Tabs */}
        <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3 overflow-x-auto">
          {[
            { id: 'general', label: 'Thông tin chung', icon: Layers },
            { id: 'map', label: 'Vị trí & Bản đồ', icon: MapPin },
            { id: 'media', label: 'Hình ảnh & Tiện nghi', icon: ImageIcon },
            { id: 'seo', label: 'Cấu hình SEO', icon: Globe },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-[#0F1A41] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        <form id="property-form" onSubmit={handleSave} className="space-y-4 pt-1">
          {activeTab === 'general' && (
            <>
              <BilingualInput
                label="Tên dự án / Tòa nhà"
                required
                value={form.name}
                onChange={(name) => setForm({ ...form, name })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phân loại</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl"
                  >
                    <option value="HOTEL">Hotel</option>
                    <option value="OFFICE">Văn phòng</option>
                    <option value="APARTMENT">Bất động sản</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Trạng thái</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl"
                  >
                    <option value="ACTIVE">Đang hoạt động</option>
                    <option value="COMING_SOON">Sắp ra mắt</option>
                    <option value="CLOSED">Ngừng hoạt động</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Thương hiệu</label>
                  <select
                    value={form.brandId}
                    onChange={(e) => setForm({ ...form, brandId: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl"
                  >
                    <option value="">-- Chọn thương hiệu --</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Quy mô</label>
                  <input
                    type="text"
                    value={form.scale}
                    onChange={(e) => setForm({ ...form, scale: e.target.value })}
                    placeholder="VD: 42 căn hộ dịch vụ"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Diện tích</label>
                  <input
                    type="text"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    placeholder="VD: 2,400 m²"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mức giá tham khảo</label>
                  <input
                    type="text"
                    value={form.priceRange}
                    onChange={(e) => setForm({ ...form, priceRange: e.target.value })}
                    placeholder="VD: 18 – 35 triệu/tháng"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <BilingualInput
                label="Mô tả tổng quan"
                multiline
                rows={4}
                value={form.description}
                onChange={(description) => setForm({ ...form, description })}
              />
            </>
          )}

          {activeTab === 'map' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Khu vực (Location)</label>
                  <select
                    value={form.locationId}
                    onChange={(e) => setForm({ ...form, locationId: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                  >
                    <option value="">-- Chọn khu vực --</option>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name?.vi}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Địa chỉ chi tiết</label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Số nhà, đường, phường, quận..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Vĩ độ (Latitude)</label>
                  <input
                    type="text"
                    value={form.latitude}
                    onChange={(e) => setForm({ ...form, latitude: e.target.value })}
                    placeholder="10.7745"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Kinh độ (Longitude)</label>
                  <input
                    type="text"
                    value={form.longitude}
                    onChange={(e) => setForm({ ...form, longitude: e.target.value })}
                    placeholder="106.6932"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Google Maps URL</label>
                <input
                  type="text"
                  value={form.googleMapUrl}
                  onChange={(e) => setForm({ ...form, googleMapUrl: e.target.value })}
                  placeholder="https://maps.google.com/?q=..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Google Maps Iframe Embed URL</label>
                <input
                  type="text"
                  value={form.googleMapIframeUrl}
                  onChange={(e) => setForm({ ...form, googleMapIframeUrl: e.target.value })}
                  placeholder="https://www.google.com/maps/embed?pb=..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>
            </>
          )}

          {activeTab === 'media' && (
            <>
              <ImageUploader
                label="Ảnh đại diện dự án"
                value={form.thumbnail}
                onChange={(thumbnail) => setForm({ ...form, thumbnail })}
                helperText="Khuyến nghị tỷ lệ 16:9 hoặc 4:3, dung lượng tối ưu < 500KB."
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">Tiện nghi dự án</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {amenities.map((am) => {
                    const checked = (form.amenityIds || []).includes(am.id);
                    return (
                      <label
                        key={am.id}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs cursor-pointer ${
                          checked
                            ? 'bg-[#0F1A41]/5 border-[#0F1A41] text-[#0F1A41] font-semibold'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleId('amenityIds', am.id)}
                        />
                        <span className="truncate">{am.name?.vi}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">Tags liên kết</label>
                <div className="flex flex-wrap gap-2">
                  {tags
                    .filter((t) => t.type === 'GENERAL')
                    .map((t) => {
                      const checked = (form.tagIds || []).includes(t.id);
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => toggleId('tagIds', t.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                            checked
                              ? 'bg-[#0F1A41] text-white border-[#0F1A41]'
                              : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          #{t.name?.vi}
                        </button>
                      );
                    })}
                </div>
              </div>
            </>
          )}

          {activeTab === 'seo' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Đường dẫn tĩnh (Slug)</label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="cityhouse-soul-kabana"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>
              <BilingualInput
                label="SEO Title"
                value={form.seoTitle}
                onChange={(seoTitle) => setForm({ ...form, seoTitle })}
              />
              <BilingualInput
                label="SEO Description"
                multiline
                rows={3}
                value={form.seoDescription}
                onChange={(seoDescription) => setForm({ ...form, seoDescription })}
              />
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">SEO Keywords</label>
                <input
                  type="text"
                  value={form.seoKeywords}
                  onChange={(e) => setForm({ ...form, seoKeywords: e.target.value })}
                  placeholder="cityhouse, quan 1, can ho dich vu"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>
            </>
          )}
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => handleDelete(deleteTarget)}
        title="Xóa mềm dự án"
        message={`Dự án "${deleteTarget?.name?.vi}" sẽ được chuyển vào Thùng rác và có thể khôi phục sau.`}
      />
    </div>
  );
}
