import React, { useState } from 'react';
import { Eye, Trash2, Download, CheckCircle2 } from 'lucide-react';
import {
  AdminPageHeader,
  AdminTable,
  AdminModal,
  ConfirmDialog,
  StatusBadge,
  useToast,
} from '../components/AdminUI.jsx';
import { adminApi } from '../services/api.js';

export function ContactCrmPage({
  mode,
  consultations,
  setConsultations,
  messages,
  setMessages,
  subscriptions,
  setSubscriptions,
  onMoveToTrash,
}) {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedItem, setSelectedItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  if (mode === 'consultations') {
    const filtered = consultations.filter((c) => {
      const matchSearch = `${c.fullName} ${c.phone} ${c.propertyType}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchStatus = statusFilter === 'ALL' || c.status === statusFilter;
      return matchSearch && matchStatus;
    });

    const updateStatus = async (id, status) => {
      try {
        await adminApi.patch(`/admin/consultations/${id}/status`, { status });
        setConsultations((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
        addToast('Đã cập nhật trạng thái yêu cầu tư vấn.');
      } catch (err) {
        addToast(err.message || 'Không thể cập nhật trạng thái', 'error');
      }
    };

    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Yêu cầu tư vấn (Consultations)"
          subtitle="Theo dõi và cập nhật tiến độ xử lý yêu cầu tư vấn từ Chủ đầu tư."
          badge={`${consultations.filter((c) => c.status === 'NEW').length} mới`}
        />
        <AdminTable
          data={filtered}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Tìm theo tên, SĐT, loại tài sản..."
          filters={
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
            >
              <option value="ALL">Tất cả trạng thái</option>
              <option value="NEW">Mới tiếp nhận</option>
              <option value="PROCESSING">Đang xử lý</option>
              <option value="DONE">Hoàn tất</option>
            </select>
          }
          columns={[
            {
              key: 'fullName',
              label: 'Khách hàng',
              render: (r) => (
                <div>
                  <p className="font-semibold text-[#0F1A41]">{r.fullName}</p>
                  <p className="text-xs text-slate-400">{r.phone} · {r.email}</p>
                </div>
              ),
            },
            { key: 'propertyType', label: 'Loại tài sản' },
            { key: 'interest', label: 'Nhu cầu' },
            {
              key: 'status',
              label: 'Trạng thái',
              render: (r) => (
                <select
                  value={r.status}
                  onChange={(e) => updateStatus(r.id, e.target.value)}
                  className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-slate-200 bg-white"
                >
                  <option value="NEW">Mới tiếp nhận</option>
                  <option value="PROCESSING">Đang xử lý</option>
                  <option value="DONE">Hoàn tất</option>
                </select>
              ),
            },
            { key: 'createdAt', label: 'Thời gian', render: (r) => <span className="text-xs text-slate-400">{r.createdAt}</span> },
            {
              key: 'actions',
              label: 'Thao tác',
              className: 'text-right',
              cellClassName: 'text-right',
              render: (r) => (
                <div className="inline-flex gap-1">
                  <button type="button" onClick={() => setSelectedItem(r)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
                    <Eye className="w-4 h-4" />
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
          open={Boolean(selectedItem)}
          onClose={() => setSelectedItem(null)}
          title="Chi tiết yêu cầu tư vấn"
          footer={
            <button type="button" onClick={() => setSelectedItem(null)} className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer">
              Đóng
            </button>
          }
        >
          {selectedItem && (
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50">
                <div><span className="text-xs text-slate-400 block">Khách hàng</span><strong>{selectedItem.fullName}</strong></div>
                <div><span className="text-xs text-slate-400 block">Điện thoại</span><strong>{selectedItem.phone}</strong></div>
                <div><span className="text-xs text-slate-400 block">Loại tài sản</span><strong>{selectedItem.propertyType}</strong></div>
                <div><span className="text-xs text-slate-400 block">Khu vực</span><strong>{selectedItem.location}</strong></div>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">Ghi chú từ khách hàng:</p>
                <p className="p-3.5 rounded-xl border border-slate-200 bg-white text-slate-700">{selectedItem.note || 'Không có ghi chú'}</p>
              </div>
            </div>
          )}
        </AdminModal>

        <ConfirmDialog
          open={Boolean(deleteTarget)}
          onClose={() => setDeleteTarget(null)}
          onConfirm={async () => {
            try {
              await adminApi.delete(`/admin/consultations/${deleteTarget.id}`);
              setConsultations((prev) => prev.filter((c) => c.id !== deleteTarget.id));
              onMoveToTrash?.({
                id: deleteTarget.id,
                entityType: 'consultation',
                type: 'Consultation',
                label: deleteTarget.fullName,
                detail: `${deleteTarget.propertyType} · ${deleteTarget.phone}`,
                deletedAt: new Date().toISOString(),
              });
              addToast('Đã chuyển yêu cầu tư vấn vào Thùng rác.');
            } catch (err) {
              addToast(err.message || 'Không thể xóa yêu cầu tư vấn', 'error');
            }
          }}
          title="Xóa mềm yêu cầu tư vấn"
          message={`Chuyển yêu cầu của "${deleteTarget?.fullName}" vào Thùng rác?`}
        />
      </div>
    );
  }

  if (mode === 'messages') {
    const filtered = messages.filter((m) =>
      `${m.fullName} ${m.subject} ${m.email}`.toLowerCase().includes(search.toLowerCase())
    );

    const markRead = async (id) => {
      try {
        await adminApi.patch(`/admin/contact-messages/${id}/read`, {});
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, isRead: true } : m)));
        addToast('Đã đánh dấu đã xử lý.');
      } catch (err) {
        addToast(err.message || 'Không thể đánh dấu đã đọc', 'error');
      }
    };

    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Tin nhắn liên hệ"
          subtitle="Quản lý tin nhắn gửi từ trang Liên hệ của website."
          badge={`${messages.filter((m) => !m.isRead).length} chưa đọc`}
        />
        <AdminTable
          data={filtered}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Tìm theo người gửi, tiêu đề..."
          columns={[
            {
              key: 'fullName',
              label: 'Người gửi',
              render: (r) => (
                <div>
                  <p className={`text-sm ${!r.isRead ? 'font-bold text-[#0F1A41]' : 'font-medium text-slate-700'}`}>
                    {r.fullName}
                  </p>
                  <p className="text-xs text-slate-400">{r.email}</p>
                </div>
              ),
            },
            { key: 'subject', label: 'Tiêu đề', render: (r) => <span className="text-xs font-medium">{r.subject}</span> },
            {
              key: 'isRead',
              label: 'Trạng thái',
              render: (r) => (
                <StatusBadge
                  status={r.isRead ? 'DONE' : 'NEW'}
                  customLabel={r.isRead ? 'Đã xử lý' : 'Chưa đọc'}
                />
              ),
            },
            { key: 'createdAt', label: 'Thời gian', render: (r) => <span className="text-xs text-slate-400">{r.createdAt}</span> },
            {
              key: 'actions',
              label: 'Thao tác',
              className: 'text-right',
              cellClassName: 'text-right',
              render: (r) => (
                <div className="inline-flex gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedItem(r);
                      if (!r.isRead) markRead(r.id);
                    }}
                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  {!r.isRead && (
                    <button type="button" onClick={() => markRead(r.id)} className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 cursor-pointer" title="Đánh dấu đã xử lý">
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  )}
                  <button type="button" onClick={() => setDeleteTarget(r)} className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ),
            },
          ]}
        />

        <AdminModal
          open={Boolean(selectedItem)}
          onClose={() => setSelectedItem(null)}
          title={selectedItem?.subject || 'Chi tiết tin nhắn'}
          footer={
            <button type="button" onClick={() => setSelectedItem(null)} className="px-4 py-2 text-sm font-semibold text-white bg-[#0F1A41] rounded-xl cursor-pointer">
              Đóng
            </button>
          }
        >
          {selectedItem && (
            <div className="space-y-3 text-sm">
              <p className="text-xs text-slate-500">
                Từ: <strong>{selectedItem.fullName}</strong> ({selectedItem.email} · {selectedItem.phone})
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed">
                {selectedItem.message}
              </div>
            </div>
          )}
        </AdminModal>

        <ConfirmDialog
          open={Boolean(deleteTarget)}
          onClose={() => setDeleteTarget(null)}
          onConfirm={async () => {
            try {
              await adminApi.delete(`/admin/contact-messages/${deleteTarget.id}`);
              setMessages((prev) => prev.filter((m) => m.id !== deleteTarget.id));
              addToast('Đã xóa tin nhắn.');
            } catch (err) {
              addToast(err.message || 'Không thể xóa tin nhắn', 'error');
            }
          }}
          title="Xóa tin nhắn"
          message={`Bạn có chắc muốn xóa tin nhắn từ "${deleteTarget?.fullName}"?`}
        />
      </div>
    );
  }

  // Subscriptions
  const filteredSubs = subscriptions.filter((s) =>
    `${s.email} ${s.source}`.toLowerCase().includes(search.toLowerCase())
  );

  const handleExportCsv = () => {
    const csv = [
      'Email,Nguon,Trang thai,Ngay dang ky',
      ...filteredSubs.map((s) => `${s.email},${s.source},${s.status},${s.createdAt}`),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cityhouse-subscriptions.csv';
    a.click();
    URL.revokeObjectURL(url);
    addToast('Đã xuất danh sách email ra file CSV.');
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Đăng ký nhận Email (Subscriptions)"
        subtitle="Danh sách email đăng ký nhận bản tin thị trường từ website."
        badge={`${subscriptions.length} email`}
        actions={
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-sm font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Xuất CSV
          </button>
        }
      />

      <AdminTable
        data={filteredSubs}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tìm theo email hoặc nguồn..."
        columns={[
          { key: 'email', label: 'Email', render: (r) => <span className="font-semibold text-[#0F1A41]">{r.email}</span> },
          { key: 'source', label: 'Nguồn đăng ký', render: (r) => <span className="text-xs text-slate-600">{r.source}</span> },
          { key: 'status', label: 'Trạng thái', render: (r) => <StatusBadge status={r.status} /> },
          { key: 'createdAt', label: 'Ngày đăng ký', render: (r) => <span className="text-xs text-slate-400">{r.createdAt}</span> },
          {
            key: 'actions',
            label: 'Xóa',
            className: 'text-right',
            cellClassName: 'text-right',
            render: (r) => (
              <button type="button" onClick={() => setDeleteTarget(r)} className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            ),
          },
        ]}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          try {
            await adminApi.delete(`/admin/subscriptions/${deleteTarget.id}`);
            setSubscriptions((prev) => prev.filter((s) => s.id !== deleteTarget.id));
            addToast('Đã xóa email đăng ký.');
          } catch (err) {
            addToast(err.message || 'Không thể xóa email đăng ký', 'error');
          }
        }}
        title="Xóa đăng ký"
        message={`Xóa email "${deleteTarget?.email}" khỏi danh sách?`}
      />
    </div>
  );
}
