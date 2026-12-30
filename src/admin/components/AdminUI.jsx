import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  AlertCircle,
  Info,
  Inbox,
} from 'lucide-react';

/* ---------------- Toast Notification Context ---------------- */
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((t) => {
          const styles =
            t.type === 'error'
              ? 'bg-red-950 text-white border-red-800'
              : t.type === 'info'
              ? 'bg-[#0F1A41] text-white border-[#1C2D6B]'
              : 'bg-[#0F1A41] text-white border-[#1C2D6B]';
          const Icon =
            t.type === 'error' ? AlertCircle : t.type === 'info' ? Info : CheckCircle2;
          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl text-sm font-medium ${styles}`}
            >
              <Icon className="w-4 h-4 shrink-0 text-white" />
              <span className="flex-1">{t.message}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return { addToast: () => {} };
  }
  return ctx;
}

/* ---------------- Page Header ---------------- */
export function AdminPageHeader({ title, subtitle, actions, badge }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F1A41] tracking-tight">
            {title}
          </h1>
          {badge && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#0F1A41]/8 text-[#0F1A41] border border-[#0F1A41]/15">
              {badge}
            </span>
          )}
        </div>
        {subtitle && (
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2.5 flex-wrap">{actions}</div>}
    </div>
  );
}

/* ---------------- Stat Card ---------------- */
export function StatCard({ label, value, trend, icon: Icon, accent = 'navy', onClick }) {
  const accentMap = {
    navy: 'bg-[#0F1A41]/8 text-[#0F1A41]',
    terracotta: 'bg-[#0F1A41]/8 text-[#0F1A41]',
    emerald: 'bg-[#0F1A41]/8 text-[#0F1A41]',
    amber: 'bg-[#0F1A41]/8 text-[#0F1A41]',
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs transition-all ${
        onClick ? 'cursor-pointer hover:border-[#0F1A41]/40 hover:shadow-md' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {label}
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-[#0F1A41] mt-2">
            {value}
          </p>
          {trend && (
            <p className="text-xs font-medium text-slate-500 mt-1.5">{trend}</p>
          )}
        </div>
        {Icon && (
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accentMap[accent] || accentMap.navy}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Status Badge ---------------- */
const STATUS_CONFIG = {
  ACTIVE: { label: 'Đang hoạt động', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  PUBLISHED: { label: 'Đã xuất bản', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  COMING_SOON: { label: 'Sắp ra mắt', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  CLOSED: { label: 'Ngừng hoạt động', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
  DRAFT: { label: 'Bản nháp', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
  NEW: { label: 'Mới tiếp nhận', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
  PROCESSING: { label: 'Đang xử lý', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  DONE: { label: 'Hoàn tất', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  UNSUBSCRIBED: { label: 'Đã hủy đăng ký', cls: 'bg-slate-100 text-slate-500 border-slate-200' },
  ADMIN: { label: 'ADMIN', cls: 'bg-[#0F1A41] text-white border-[#0F1A41]' },
  HOST: { label: 'HOST', cls: 'bg-[#0F1A41]/10 text-[#0F1A41] border-[#0F1A41]/20' },
  GUEST: { label: 'KHÁCH HÀNG', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
};

export function StatusBadge({ status, customLabel }) {
  const cfg = STATUS_CONFIG[status] || {
    label: status,
    cls: 'bg-slate-100 text-slate-700 border-slate-200',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cfg.cls}`}>
      {customLabel || cfg.label}
    </span>
  );
}

/* ---------------- Data Table ---------------- */
export function AdminTable({
  columns,
  data,
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Tìm kiếm...',
  filters,
  pageSize = 8,
  emptyTitle = 'Chưa có dữ liệu',
  emptyDescription = 'Hãy thêm mới bản ghi đầu tiên hoặc thay đổi bộ lọc tìm kiếm.',
}) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = data.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      {(onSearchChange || filters) && (
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          {onSearchChange ? (
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setPage(1);
                }}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41] transition-colors"
              />
            </div>
          ) : (
            <div />
          )}
          {filters && <div className="flex items-center gap-2.5 flex-wrap">{filters}</div>}
        </div>
      )}

      {data.length === 0 ? (
        <div className="py-14 px-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Inbox className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-slate-700">{emptyTitle}</p>
          <p className="text-xs text-slate-400 mt-1">{emptyDescription}</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {columns.map((col) => (
                    <th key={col.key} className={`py-3.5 px-4 whitespace-nowrap ${col.className || ''}`}>
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginated.map((row, idx) => (
                  <tr
                    key={row.id || idx}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    {columns.map((col) => (
                      <td key={col.key} className={`py-3.5 px-4 align-middle ${col.cellClassName || ''}`}>
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/40">
            <span>
              Hiển thị {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, data.length)} / {data.length} bản ghi
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2 font-medium text-slate-700">
                Trang {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------- Modal ---------------- */
export function AdminModal({ open, onClose, title, subtitle, children, footer, maxWidth = 'max-w-2xl' }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1128]/60 backdrop-blur-xs">
      <div className={`bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden`}>
        <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#0F1A41]">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-4">{children}</div>

        {footer && (
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-end gap-2.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Confirm Dialog ---------------- */
export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Xác nhận', danger = true }) {
  if (!open) return null;

  return (
    <AdminModal
      open={open}
      onClose={onClose}
      title={title || 'Xác nhận thao tác'}
      maxWidth="max-w-md"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2 text-sm font-semibold text-white rounded-xl cursor-pointer ${
              danger ? 'bg-red-600 hover:bg-red-700' : 'bg-[#0F1A41] hover:bg-[#1C2D6B]'
            }`}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p className="text-sm text-slate-600 leading-relaxed">{message}</p>
    </AdminModal>
  );
}
