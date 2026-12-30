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
import { adminApi } from '../services/api.js';
import { normalizeUser } from '../services/adminNormalizers.js';

export function UsersPage({ users, setUsers, mode = 'admin', onMoveToTrash }) {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: 'HOST', company: '' });

  const isCustomerMode = mode === 'customers';

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.phone || '').includes(search);
    const matchRole = isCustomerMode || roleFilter === 'ALL' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', email: '', phone: '', role: 'HOST', company: '' });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      name: item.name,
      email: item.email,
      phone: item.phone || '',
      role: item.role || 'HOST',
      company: item.company || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      fullName: form.name,
      email: form.email,
      phone: form.phone,
      role: isCustomerMode ? 'GUEST' : form.role,
    };

    try {
      if (editing) {
        const res = await adminApi.put(`/admin/users/${editing.id}`, payload);
        const saved = normalizeUser(res?.data || { ...editing, ...payload });
        setUsers((prev) => prev.map((u) => (u.id === editing.id ? saved : u)));
        addToast('Đã cập nhật tài khoản.');
      } else {
        const res = await adminApi.post('/admin/users', payload);
        const created = normalizeUser(res?.data || { id: `usr-${Date.now()}`, ...payload });
        setUsers((prev) => [created, ...prev]);
        addToast('Đã tạo tài khoản mới.');
      }
      setModalOpen(false);
    } catch (err) {
      addToast(err.message || 'Không thể lưu tài khoản', 'error');
    }
  };

  const handleDelete = async (item) => {
    try {
      const endpoint = isCustomerMode ? `/admin/customers/${item.id}` : `/admin/users/${item.id}`;
      await adminApi.delete(endpoint);
      setUsers((prev) => prev.filter((u) => u.id !== item.id));
      onMoveToTrash?.({
        id: item.id,
        entityType: 'user',
        type: 'User',
        label: item.name,
        detail: `${item.role || 'GUEST'} · ${item.email}`,
        deletedAt: new Date().toISOString(),
      });
      addToast('Đã chuyển tài khoản vào Thùng rác.');
    } catch (err) {
      addToast(err.message || 'Không thể xóa tài khoản', 'error');
    }
  };

  const columns = [
    {
      key: 'name',
      label: isCustomerMode ? 'Khách hàng / Chủ đầu tư' : 'Tài khoản',
      render: (r) => (
        <div>
          <p className="font-semibold text-[#0F1A41]">{r.name}</p>
          <p className="text-xs text-slate-400">{r.email}</p>
        </div>
      ),
    },
    { key: 'phone', label: 'Điện thoại' },
    isCustomerMode
      ? { key: 'company', label: 'Đơn vị / Gia tộc', render: (r) => r.company || '—' }
      : {
          key: 'role',
          label: 'Phân quyền',
          render: (r) => <StatusBadge status={r.role} />,
        },
    { key: 'createdAt', label: 'Ngày tạo', render: (r) => <span className="text-xs text-slate-500">{r.createdAt}</span> },
    {
      key: 'actions',
      label: 'Thao tác',
      className: 'text-right',
      cellClassName: 'text-right',
      render: (r) => (
        <div className="inline-flex items-center gap-1.5">
          {!isCustomerMode && (
            <button
              type="button"
              onClick={() => openEdit(r)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F1A41] hover:bg-slate-100 cursor-pointer"
              title="Chỉnh sửa"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}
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

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={isCustomerMode ? 'Danh sách Khách hàng' : 'Tài khoản Admin & Điều hành'}
        subtitle={
          isCustomerMode
            ? 'Quản lý danh sách chủ đầu tư và khách hàng (GUEST) trong hệ thống.'
            : 'Phân quyền tài khoản ADMIN và HOST vận hành hệ thống.'
        }
        actions={
          !isCustomerMode && (
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Thêm tài khoản
            </button>
          )
        }
      />

      <AdminTable
        columns={columns}
        data={filtered}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tìm theo tên, email, số điện thoại..."
        filters={
          !isCustomerMode && (
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
            >
              <option value="ALL">Tất cả vai trò</option>
              <option value="ADMIN">ADMIN</option>
              <option value="HOST">HOST</option>
            </select>
          )
        }
      />

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Chỉnh sửa tài khoản' : 'Tạo tài khoản quản trị'}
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
              form="user-form"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer"
            >
              {editing ? 'Lưu thay đổi' : 'Tạo tài khoản'}
            </button>
          </>
        }
      >
        <form id="user-form" onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Họ và tên</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Số điện thoại</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Vai trò</label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
            >
              <option value="ADMIN">ADMIN (Toàn quyền)</option>
              <option value="HOST">HOST (Quản lý vận hành)</option>
            </select>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => handleDelete(deleteTarget)}
        title="Xóa mềm tài khoản"
        message={`Bạn có chắc muốn chuyển tài khoản "${deleteTarget?.name}" vào Thùng rác?`}
      />
    </div>
  );
}
