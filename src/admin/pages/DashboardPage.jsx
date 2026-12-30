import React, { useState } from 'react';
import {
  Building2,
  Send,
  MessageSquare,
  Newspaper,
  Users,
  Settings,
  User,
  KeyRound,
  LogOut,
  CheckCircle2,
  Activity,
  Bell,
  ArrowUpRight,
} from 'lucide-react';
import { AdminPageHeader, StatCard, StatusBadge } from '../components/AdminUI.jsx';
import { useAdminRouter } from '../context/AdminRouterContext.jsx';
import { useAdminAuth } from '../context/AdminAuthContext.jsx';

const EMPTY_MONTHLY = Array.from({ length: 12 }, (_, idx) => ({
  month: `T${idx + 1}`,
  consultations: 0,
  properties: 0,
  articles: 0,
}));

export function DashboardPage({
  properties = [],
  articles = [],
  consultations = [],
  messages = [],
  customers = [],
  notifications = [],
  dashboardStats = null,
  onYearChange,
  onMarkNotificationRead,
}) {
  const { navigate } = useAdminRouter();
  const { logout } = useAdminAuth();
  const [selectedYear, setSelectedYear] = useState('2026');
  const [metric, setMetric] = useState('consultations');

  const monthlyStats = dashboardStats?.monthly?.length ? dashboardStats.monthly : EMPTY_MONTHLY;
  const maxMetricVal = Math.max(
    ...monthlyStats.map((item) => item[metric] || 1),
    1
  );

  const unreadMessages = messages.filter((m) => !m.isRead).length;
  const newConsultations = consultations.filter((c) => c.status === 'NEW').length;

  const quickActions = [
    {
      label: 'Thiết lập Website',
      desc: 'Logo, hotline, social & thống kê',
      icon: Settings,
      onClick: () => navigate('/admin/settings'),
    },
    {
      label: 'Danh sách Khách hàng',
      desc: `${customers.length} chủ đầu tư / khách hàng`,
      icon: Users,
      onClick: () => navigate('/admin/customers'),
    },
    {
      label: 'Hồ sơ cá nhân',
      desc: 'Cập nhật thông tin tài khoản',
      icon: User,
      onClick: () => navigate('/admin/profile'),
    },
    {
      label: 'Đổi mật khẩu',
      desc: 'Bảo mật tài khoản quản trị',
      icon: KeyRound,
      onClick: () => navigate('/admin/change-password'),
    },
    {
      label: 'Đăng xuất',
      desc: 'Kết thúc phiên làm việc',
      icon: LogOut,
      danger: true,
      onClick: () => {
        logout();
        navigate('/admin/login');
      },
    },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Bảng điều khiển"
        subtitle="Tổng quan vận hành hệ thống bất động sản, nội dung & yêu cầu tư vấn CityHouse More."
        badge={`Năm ${selectedYear}`}
        actions={
          <div className="flex items-center gap-2">
            <select
              value={selectedYear}
              onChange={(e) => {
                setSelectedYear(e.target.value);
                onYearChange?.(e.target.value);
              }}
              className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41]"
            >
              <option value="2026">Năm 2026</option>
              <option value="2025">Năm 2025</option>
            </select>
          </div>
        }
      />

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Tổng tài sản quản lý"
          value={properties.length}
          trend="+3 dự án mới trong quý"
          icon={Building2}
          accent="navy"
          onClick={() => navigate('/admin/properties/hotel?status=ACTIVE')}
        />
        <StatCard
          label="Yêu cầu tư vấn"
          value={consultations.length}
          trend={`${newConsultations} yêu cầu mới chờ xử lý`}
          icon={Send}
          accent="terracotta"
          onClick={() => navigate('/admin/consultations')}
        />
        <StatCard
          label="Tin nhắn liên hệ"
          value={messages.length}
          trend={`${unreadMessages} tin nhắn chưa đọc`}
          icon={MessageSquare}
          accent="amber"
          onClick={() => navigate('/admin/contact-messages')}
        />
        <StatCard
          label="Bài viết & Tin tức"
          value={articles.length}
          trend={`${articles.filter((a) => a.status === 'PUBLISHED').length} bài đã xuất bản`}
          icon={Newspaper}
          accent="emerald"
          onClick={() => navigate('/admin/articles')}
        />
      </div>

      {/* Main Grid: Chart + System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-base font-bold text-[#0F1A41]">
                Thống kê tăng trưởng theo tháng ({selectedYear})
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Theo dõi hiệu suất tiếp nhận tư vấn, tài sản và lượt truy cập
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
              {[
                { id: 'consultations', label: 'Tư vấn' },
                { id: 'properties', label: 'Dự án' },
                { id: 'articles', label: 'Bài viết' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMetric(tab.id)}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    metric === tab.id
                      ? 'bg-[#0F1A41] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-56 flex items-end gap-2 sm:gap-3 pt-6">
            {monthlyStats.map((row) => {
              const val = row[metric] || 0;
              const pct = Math.max(8, Math.round((val / maxMetricVal) * 100));
              return (
                <div key={row.month} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="w-full flex flex-col items-center justify-end h-44">
                    <span className="text-[10px] font-bold text-[#0F1A41] opacity-0 group-hover:opacity-100 transition-opacity mb-1">
                      {val}
                    </span>
                    <div
                      style={{ height: `${pct}%` }}
                      className="w-full max-w-[32px] rounded-t-lg bg-[#0F1A41]/85 group-hover:bg-[#0F1A41] transition-all"
                      title={`${row.month}: ${val}`}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">{row.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* System Status & Notifications */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-[#0F1A41] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#0F1A41]" />
                Trạng thái hệ thống
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Hoạt động ổn định
              </span>
            </div>
            <div className="space-y-2.5 text-xs">
              {[
                { label: 'PostgreSQL 17 (cityhouse_db)', value: 'Connected' },
                { label: 'API Gateway (CTH_BE)', value: 'Ready' },
                { label: 'Media Storage (uploads/)', value: '84% Free' },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                  <span className="text-slate-600">{s.label}</span>
                  <span className="font-semibold text-[#0F1A41] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#0F1A41] flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#0F1A41]" />
                Thông báo gần đây
              </h2>
              <button
                type="button"
                onClick={() => navigate('/admin/notifications')}
                className="text-xs font-semibold text-[#0F1A41] hover:underline cursor-pointer"
              >
                Tất cả
              </button>
            </div>
            <div className="space-y-2.5">
              {notifications.slice(0, 3).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => onMarkNotificationRead?.(n.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                    n.isRead
                      ? 'bg-slate-50/70 border-slate-100'
                      : 'bg-[#0F1A41]/5 border-[#0F1A41]/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#0F1A41] truncate">{n.title}</p>
                    {!n.isRead && <span className="w-2 h-2 rounded-full bg-[#0F1A41] shrink-0" />}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{n.message}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
          Truy cập nhanh
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.label}
                type="button"
                onClick={act.onClick}
                className={`text-left p-4 rounded-2xl border bg-white transition-all cursor-pointer group ${
                  act.danger
                    ? 'border-red-100 hover:border-red-300 hover:bg-red-50/40'
                    : 'border-slate-200/80 hover:border-[#0F1A41] hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      act.danger
                        ? 'bg-red-50 text-red-600'
                        : 'bg-[#0F1A41]/8 text-[#0F1A41] group-hover:bg-[#0F1A41] group-hover:text-white transition-colors'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#0F1A41]" />
                </div>
                <p className={`text-sm font-bold ${act.danger ? 'text-red-700' : 'text-[#0F1A41]'}`}>
                  {act.label}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{act.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Consultations Preview */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#0F1A41]">Yêu cầu tư vấn mới nhất</h2>
          <button
            type="button"
            onClick={() => navigate('/admin/consultations')}
            className="text-xs font-semibold text-[#0F1A41] hover:underline cursor-pointer"
          >
            Quản lý tất cả →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase text-slate-400">
                <th className="py-2.5 pr-4">Khách hàng</th>
                <th className="py-2.5 pr-4">Loại tài sản</th>
                <th className="py-2.5 pr-4">Nhu cầu</th>
                <th className="py-2.5 pr-4">Trạng thái</th>
                <th className="py-2.5">Thời gian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {consultations.slice(0, 4).map((c) => (
                <tr key={c.id}>
                  <td className="py-3 pr-4 font-semibold text-[#0F1A41]">{c.fullName}</td>
                  <td className="py-3 pr-4 text-slate-600">{c.propertyType}</td>
                  <td className="py-3 pr-4 text-slate-600">{c.interest}</td>
                  <td className="py-3 pr-4">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="py-3 text-xs text-slate-400">{c.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
