import React, { useState, useEffect } from 'react';
import { X, ExternalLink, ChevronDown } from 'lucide-react';
import { ADMIN_DASHBOARD_ITEM, ADMIN_MENU_GROUPS } from '../data/adminMenu.js';
import { useAdminRouter } from '../context/AdminRouterContext.jsx';

export function AdminSidebar({ mobileOpen, onClose, badges = {} }) {
  const { fullPath, pathname, navigate } = useAdminRouter();

  const isItemActive = (itemPath) => {
    if (itemPath === '/admin') {
      return pathname === '/admin' || pathname === '/admin/';
    }
    return fullPath === itemPath || (pathname === itemPath && !itemPath.includes('?'));
  };

  // Find which group contains the active route so only that group opens automatically
  const findActiveGroupId = () => {
    for (const group of ADMIN_MENU_GROUPS) {
      if (group.items.some((item) => isItemActive(item.path))) {
        return group.id;
      }
    }
    return null;
  };

  const [openGroupId, setOpenGroupId] = useState(findActiveGroupId);

  useEffect(() => {
    const activeId = findActiveGroupId();
    if (activeId) {
      setOpenGroupId(activeId);
    }
  }, [fullPath, pathname]);

  const toggleGroup = (groupId) => {
    setOpenGroupId((prev) => (prev === groupId ? null : groupId));
  };

  const handleNav = (path) => {
    navigate(path);
    onClose?.();
  };

  const DashboardIcon = ADMIN_DASHBOARD_ITEM.icon;
  const dashboardActive = isItemActive(ADMIN_DASHBOARD_ITEM.path);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0F1A41] text-white w-68 select-none">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <button
          type="button"
          onClick={() => handleNav('/admin')}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-white text-[#0F1A41] font-serif font-bold text-lg flex items-center justify-center shadow-sm">
            C
          </div>
          <div>
            <p className="font-serif font-bold text-sm tracking-wide text-white leading-tight">
              CITYHOUSE MORE
            </p>
            <p className="text-[10px] uppercase tracking-widest text-white/60">
              Admin Portal
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Scrollable Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
        {/* Top-level Dashboard item */}
        <button
          type="button"
          onClick={() => handleNav(ADMIN_DASHBOARD_ITEM.path)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all cursor-pointer mb-2 ${
            dashboardActive
              ? 'bg-white text-[#0F1A41] shadow-sm font-semibold'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
        >
          <DashboardIcon className="w-4 h-4 shrink-0" />
          <span className="flex-1 text-left">{ADMIN_DASHBOARD_ITEM.label}</span>
        </button>

        {/* Collapsible Accordion Groups */}
        {ADMIN_MENU_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) => !item.hidden);
          if (visibleItems.length === 0) return null;

          const GroupIcon = group.icon;
          const isOpen = openGroupId === group.id;
          const hasActiveChild = group.items.some((item) => isItemActive(item.path));
          const groupBadgeTotal = visibleItems.reduce(
            (sum, item) => sum + (item.badgeKey ? badges[item.badgeKey] || 0 : 0),
            0
          );

          return (
            <div key={group.id} className="rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                  hasActiveChild && !isOpen
                    ? 'bg-white/12 text-white font-semibold'
                    : isOpen
                    ? 'bg-white/8 text-white font-semibold'
                    : 'text-white/75 hover:text-white hover:bg-white/6'
                }`}
              >
                <GroupIcon
                  className={`w-4 h-4 shrink-0 ${
                    isOpen || hasActiveChild ? 'text-white' : 'text-white/60'
                  }`}
                />
                <span className="flex-1 text-left truncate">{group.label}</span>
                {!isOpen && groupBadgeTotal > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-[#0F1A41]">
                    {groupBadgeTotal}
                  </span>
                )}
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-white/50 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-white/80' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-white/10 space-y-0.5 py-0.5">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    const active = isItemActive(item.path);
                    const badgeCount = item.badgeKey ? badges[item.badgeKey] : 0;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNav(item.path)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12.5px] font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-white text-[#0F1A41] shadow-sm font-semibold'
                            : 'text-white/75 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#0F1A41]' : 'text-white/55'}`} />
                        <span className="flex-1 text-left truncate">{item.label}</span>
                        {badgeCount > 0 && (
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                              active
                                ? 'bg-[#0F1A41] text-white'
                                : 'bg-white/20 text-white'
                            }`}
                          >
                            {badgeCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer Link to Client */}
      <div className="p-3 border-t border-white/10 shrink-0">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-white/80 hover:text-white transition-colors"
        >
          <span>Xem trang khách hàng</span>
          <ExternalLink className="w-3.5 h-3.5 text-white/60" />
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 h-screen sticky top-0 border-r border-slate-200">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0A1128]/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <div className="relative z-10 h-full shadow-2xl">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
