import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import {
  AdminPageHeader,
  AdminTable,
  AdminModal,
  ConfirmDialog,
  useToast,
} from '../components/AdminUI.jsx';
import { BilingualInput } from '../components/BilingualInput.jsx';
import { adminApi } from '../services/api.js';

const ENDPOINT_MAP = {
  locations: '/admin/locations',
  'nearby-places': '/admin/nearby-places',
  'surrounding-amenities': '/admin/surrounding-amenities',
  brands: '/admin/brands',
  tags: '/admin/tags',
  'article-tags': '/admin/tags',
  'article-categories': '/admin/tags',
  amenities: '/admin/amenities',
  'room-types': '/admin/room-types',
  partners: '/admin/partners',
};

const RESOURCE_CONFIG = {
  locations: {
    title: 'Vị trí / Khu vực (Location)',
    subtitle: 'Quản lý danh sách tỉnh/thành phố và quận/huyện theo cấu trúc cha - con.',
    addLabel: 'Thêm vị trí',
  },
  'nearby-places': {
    title: 'Địa điểm xung quanh',
    subtitle: 'Các địa danh, trung tâm, công viên gần các dự án của CityHouse More.',
    addLabel: 'Thêm địa điểm',
  },
  'surrounding-amenities': {
    title: 'Tiện ích xung quanh',
    subtitle: 'Danh mục tiện ích ngoại khu (trang có sẵn, đang ẩn trên menu).',
    addLabel: 'Thêm tiện ích ngoại khu',
    hiddenBadge: 'Đang ẩn trên menu',
  },
  brands: {
    title: 'Thương hiệu (Brands)',
    subtitle: 'Quản lý hệ thống thương hiệu trực thuộc CityHouse More.',
    addLabel: 'Thêm thương hiệu',
  },
  tags: {
    title: 'Tags chung',
    subtitle: 'Quản lý nhãn phân loại dùng chung cho dự án và hệ thống.',
    addLabel: 'Thêm Tag',
  },
  'article-tags': {
    title: 'Tags bài viết',
    subtitle: 'Quản lý từ khóa gắn với chuyên mục Tin tức & Góc nhìn.',
    addLabel: 'Thêm Tag bài viết',
  },
  'article-categories': {
    title: 'Danh mục tin tức',
    subtitle: 'Phân nhóm chuyên mục bài viết trên trang Góc nhìn.',
    addLabel: 'Thêm danh mục',
  },
  amenities: {
    title: 'Tiện nghi (Amenities)',
    subtitle: 'Tiện nghi cấp tòa nhà (Property) và cấp phòng (Room).',
    addLabel: 'Thêm tiện nghi',
  },
  'room-types': {
    title: 'Loại phòng (Room Types)',
    subtitle: 'Quản lý hạng phòng gắn với các dự án (trang có sẵn, đang ẩn trên menu).',
    addLabel: 'Thêm loại phòng',
    hiddenBadge: 'Đang ẩn trên menu',
  },
  partners: {
    title: 'Logo Đối tác',
    subtitle: 'Quản lý danh sách đối tác chiến lược hiển thị trên website.',
    addLabel: 'Thêm đối tác',
  },
};

export function MasterDataPage({ resourceKey, items, setItems, properties = [] }) {
  const cfg = RESOURCE_CONFIG[resourceKey] || RESOURCE_CONFIG.tags;
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({
    name: { vi: '', en: '' },
    plainName: '',
    slug: '',
    extra1: '',
    extra2: '',
    bilingualExtra: { vi: '', en: '' },
  });

  const getItemTitle = (item) => {
    if (typeof item.name === 'object') return item.name?.vi || item.name?.en || '';
    return item.name || '';
  };

  const filtered = items.filter((item) =>
    `${getItemTitle(item)} ${item.slug || ''} ${item.group || ''} ${item.propertyName || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: { vi: '', en: '' },
      plainName: '',
      slug: '',
      extra1: resourceKey === 'amenities' ? 'Property' : '',
      extra2: '',
      bilingualExtra: { vi: '', en: '' },
    });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      name: typeof item.name === 'object' ? item.name : { vi: item.name || '', en: '' },
      plainName: typeof item.name === 'string' ? item.name : '',
      slug: item.slug || '',
      extra1: item.type || item.group || item.distance || item.area || '',
      extra2: item.website || item.category || item.price || item.propertyName || '',
      bilingualExtra: item.tagline || item.description || { vi: '', en: '' },
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const endpoint = ENDPOINT_MAP[resourceKey] || '/admin/tags';
    const isPlainName = resourceKey === 'brands';
    const defaultPropId = editing?.propertyId || properties[0]?.id;

    const payload = {
      name: isPlainName ? form.plainName : resourceKey === 'partners' ? { vi: form.plainName, en: form.plainName } : form.name,
      ...(form.slug ? { slug: form.slug } : {}),
      ...(resourceKey === 'amenities' ? { type: form.extra1 || 'Property' } : {}),
      ...(resourceKey === 'partners' ? { group: form.extra1 || 'INVESTOR', websiteUrl: form.extra2 || undefined } : {}),
      ...(resourceKey === 'brands' ? { tagline: form.bilingualExtra } : {}),
      ...(resourceKey === 'nearby-places' ? { distance: form.extra1, propertyId: defaultPropId } : {}),
      ...(resourceKey === 'room-types' ? { propertyId: defaultPropId, ...(form.extra2 ? { pricePerNight: Number(form.extra2) || undefined } : {}) } : {}),
      ...(resourceKey === 'tags' ? { type: 'GENERAL' } : {}),
      ...(resourceKey === 'article-tags' ? { type: 'ARTICLE' } : {}),
      ...(resourceKey === 'article-categories' ? { type: 'ARTICLE_CATEGORY' } : {}),
    };

    try {
      if (editing) {
        const res = await adminApi.put(`${endpoint}/${editing.id}`, payload);
        const saved = res?.data || { ...editing, ...payload };
        setItems((prev) => prev.map((x) => (x.id === editing.id ? saved : x)));
        addToast('Đã cập nhật dữ liệu.');
      } else {
        const res = await adminApi.post(endpoint, payload);
        const created = res?.data || { id: `${resourceKey}-${Date.now()}`, ...payload };
        setItems((prev) => [created, ...prev]);
        addToast('Đã thêm mới dữ liệu.');
      }
      setModalOpen(false);
    } catch (err) {
      addToast(err.message || 'Không thể lưu dữ liệu', 'error');
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Tên / Tiêu đề',
      render: (r) => (
        <div>
          <p className="font-semibold text-[#0F1A41]">{getItemTitle(r)}</p>
          {typeof r.name === 'object' && r.name?.en && (
            <p className="text-xs text-slate-400">{r.name.en}</p>
          )}
        </div>
      ),
    },
    {
      key: 'meta',
      label: 'Thông tin bổ sung',
      render: (r) => (
        <span className="text-xs text-slate-600">
          {r.tagline?.vi || r.description?.vi || r.group || r.distance || r.area || r.type || r.slug || '—'}
        </span>
      ),
    },
    {
      key: 'extra',
      label: 'Chi tiết',
      render: (r) => (
        <span className="text-xs text-slate-500">
          {r.website || r.propertyName || r.price || (r.propertyCount !== undefined ? `${r.propertyCount} dự án` : '—')}
        </span>
      ),
    },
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

  const isPlainName = resourceKey === 'brands' || resourceKey === 'partners';

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={cfg.title}
        subtitle={cfg.subtitle}
        badge={cfg.hiddenBadge}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {cfg.addLabel}
          </button>
        }
      />

      <AdminTable
        columns={columns}
        data={filtered}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tìm kiếm..."
      />

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Chỉnh sửa bản ghi' : cfg.addLabel}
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
              form="master-form"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer"
            >
              Lưu dữ liệu
            </button>
          </>
        }
      >
        <form id="master-form" onSubmit={handleSave} className="space-y-4">
          {isPlainName ? (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tên gọi *</label>
              <input
                type="text"
                required
                value={form.plainName}
                onChange={(e) => setForm({ ...form, plainName: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              />
            </div>
          ) : (
            <BilingualInput
              label="Tên hiển thị"
              required
              value={form.name}
              onChange={(name) => setForm({ ...form, name })}
            />
          )}

          {(resourceKey === 'brands' || resourceKey === 'surrounding-amenities') && (
            <BilingualInput
              label={resourceKey === 'brands' ? 'Tagline thương hiệu' : 'Mô tả tiện ích'}
              value={form.bilingualExtra}
              onChange={(bilingualExtra) => setForm({ ...form, bilingualExtra })}
            />
          )}

          {resourceKey === 'amenities' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phân loại tiện nghi</label>
              <select
                value={form.extra1 || 'Property'}
                onChange={(e) => setForm({ ...form, extra1: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              >
                <option value="Property">Tiện nghi tòa nhà (Property)</option>
                <option value="Room">Tiện nghi phòng (Room)</option>
              </select>
            </div>
          )}

          {(resourceKey === 'partners' || resourceKey === 'nearby-places' || resourceKey === 'room-types') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {resourceKey === 'partners' ? 'Nhóm đối tác' : resourceKey === 'room-types' ? 'Diện tích' : 'Khoảng cách'}
                </label>
                <input
                  type="text"
                  value={form.extra1}
                  onChange={(e) => setForm({ ...form, extra1: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {resourceKey === 'partners' ? 'Website' : resourceKey === 'room-types' ? 'Giá tham khảo' : 'Phân loại'}
                </label>
                <input
                  type="text"
                  value={form.extra2}
                  onChange={(e) => setForm({ ...form, extra2: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Slug (tùy chọn)</label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="tu-dong-tao-neu-de-trong"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          try {
            const endpoint = ENDPOINT_MAP[resourceKey] || '/admin/tags';
            await adminApi.delete(`${endpoint}/${deleteTarget.id}`);
            setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
            addToast('Đã xóa bản ghi.');
          } catch (err) {
            addToast(err.message || 'Không thể xóa bản ghi', 'error');
          }
        }}
        title="Xác nhận xóa"
        message={`Bạn có chắc muốn xóa "${deleteTarget ? getItemTitle(deleteTarget) : ''}"?`}
      />
    </div>
  );
}
