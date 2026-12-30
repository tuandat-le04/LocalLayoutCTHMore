import React, { useState, useEffect, useCallback } from 'react';
import './admin.css';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext.jsx';
import { AdminRouterProvider, useAdminRouter } from './context/AdminRouterContext.jsx';
import { ToastProvider, useToast } from './components/AdminUI.jsx';
import { AdminLayout } from './layouts/AdminLayout.jsx';
import { adminApi } from './services/api.js';
import {
  resolveMediaUrl,
  normalizeUser,
  normalizeNotification,
  normalizeProperty,
  normalizeGalleryItem,
  normalizeArticle,
  normalizeConsultation,
  normalizeTrashResponse,
} from './services/adminNormalizers.js';

import { LoginPage } from './pages/LoginPage.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';
import { UsersPage } from './pages/UsersPage.jsx';
import { PropertiesPage } from './pages/PropertiesPage.jsx';
import { MasterDataPage } from './pages/MasterDataPage.jsx';
import { GalleryPage } from './pages/GalleryPage.jsx';
import { ArticlesPage } from './pages/ArticlesPage.jsx';
import { StaticContentPage } from './pages/StaticContentPage.jsx';
import { ContactCrmPage } from './pages/ContactCrmPage.jsx';
import { SystemPage } from './pages/SystemPage.jsx';

function AdminShell() {
  const { isAuthenticated, checkingAuth } = useAdminAuth();
  const { pathname, query, navigate } = useAdminRouter();
  const { addToast } = useToast();

  const [dashboardStats, setDashboardStats] = useState(null);
  const [properties, setProperties] = useState([]);
  const [locations, setLocations] = useState([]);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);
  const [surroundingAmenities, setSurroundingAmenities] = useState([]);
  const [brands, setBrands] = useState([]);
  const [tags, setTags] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [partners, setPartners] = useState([]);
  const [articleCategories, setArticleCategories] = useState([]);
  const [articles, setArticles] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [staticPages, setStaticPages] = useState([]);
  const [seoSettings, setSeoSettings] = useState([]);
  const [aboutPage, setAboutPage] = useState(null);
  const [consultations, setConsultations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [users, setUsers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [translations, setTranslations] = useState([]);
  const [trashItems, setTrashItems] = useState([]);
  const [websiteSettings, setWebsiteSettings] = useState({});

  const loadAllAdminData = useCallback(async () => {
    const endpoints = [
      ['/admin/dashboard?year=2026', (d) => setDashboardStats(d || null)],
      ['/admin/notifications?limit=50', (d) => setNotifications((d || []).map(normalizeNotification))],
      ['/admin/properties?limit=100', (d) => setProperties((d || []).map(normalizeProperty))],
      ['/admin/locations', (d) => setLocations(d || [])],
      ['/admin/nearby-places', (d) => setNearbyPlaces((d || []).map((x) => ({ ...x, imageUrl: resolveMediaUrl(x.imageUrl) })))],
      ['/admin/surrounding-amenities', (d) => setSurroundingAmenities((d || []).map((x) => ({ ...x, imageUrl: resolveMediaUrl(x.imageUrl) })))],
      ['/admin/brands', (d) => setBrands((d || []).map((x) => ({ ...x, imageUrl: resolveMediaUrl(x.imageUrl) })))],
      [
        '/admin/tags',
        (d) => {
          const allTags = d || [];
          setTags(allTags);
          setArticleCategories(
            allTags.filter((t) => String(t.type).toUpperCase().includes('CATEGORY'))
          );
        },
      ],
      ['/admin/amenities', (d) => setAmenities(d || [])],
      ['/admin/room-types', (d) => setRoomTypes(d || [])],
      ['/admin/partners', (d) => setPartners((d || []).map((x) => ({ ...x, logoUrl: resolveMediaUrl(x.logoUrl) })))],
      ['/admin/gallery', (d) => setGallery((d || []).map(normalizeGalleryItem))],
      ['/admin/articles?limit=100', (d) => setArticles((d || []).map(normalizeArticle))],
      ['/admin/faqs', (d) => setFaqs(d || [])],
      ['/admin/static-pages', (d) => setStaticPages(d || [])],
      ['/admin/seo-settings', (d) => setSeoSettings(d || [])],
      ['/admin/about-page', (d) => setAboutPage(d || null)],
      ['/admin/consultations?limit=100', (d) => setConsultations((d || []).map(normalizeConsultation))],
      ['/admin/contact-messages?limit=100', (d) => setMessages(d || [])],
      ['/admin/subscriptions?limit=100', (d) => setSubscriptions(d || [])],
      ['/admin/users?limit=100', (d) => setUsers((d || []).map(normalizeUser))],
      ['/admin/customers?limit=100', (d) => setCustomers((d || []).map(normalizeUser))],
      ['/admin/translations', (d) => setTranslations(d || [])],
      ['/admin/trash', (d) => setTrashItems(normalizeTrashResponse(d))],
      ['/admin/settings', (d) => setWebsiteSettings(d || {})],
    ];

    await Promise.allSettled(
      endpoints.map(async ([url, setter]) => {
        try {
          const res = await adminApi.get(url);
          setter(res?.data);
        } catch {
          // Keep default empty state if an endpoint is restricted by role
        }
      })
    );
  }, []);

  useEffect(() => {
    document.title = 'CityHouse More — Admin Portal';
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadAllAdminData();
    }
  }, [isAuthenticated, loadAllAdminData]);

  useEffect(() => {
    if (!checkingAuth && !isAuthenticated && pathname !== '/admin/login') {
      navigate('/admin/login', { replace: true });
    }
  }, [checkingAuth, isAuthenticated, pathname, navigate]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm font-semibold text-[#0F1A41]">
        Đang xác thực phiên đăng nhập...
      </div>
    );
  }

  if (!isAuthenticated || pathname === '/admin/login') {
    return <LoginPage />;
  }

  const moveToTrash = (item) => {
    setTrashItems((prev) => [item, ...prev]);
  };

  const handleYearChange = async (year) => {
    try {
      const res = await adminApi.get(`/admin/dashboard?year=${year}`);
      if (res?.data) setDashboardStats(res.data);
    } catch (err) {
      addToast(err.message || 'Không thể tải thống kê theo năm', 'error');
    }
  };

  const markNotificationRead = async (id) => {
    try {
      await adminApi.patch(`/admin/notifications/${id}/read`, {});
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      addToast(err.message || 'Không thể cập nhật thông báo', 'error');
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      await adminApi.patch('/admin/notifications/read-all', {});
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      addToast(err.message || 'Không thể cập nhật thông báo', 'error');
    }
  };

  const handleRestoreTrash = async (item) => {
    try {
      const entityType = item.entityType || String(item.type || 'property').toLowerCase();
      await adminApi.patch(`/admin/trash/${entityType}/${item.id}/restore`, {});
      setTrashItems((prev) => prev.filter((t) => t.id !== item.id));
      await loadAllAdminData();
      addToast('Đã khôi phục dữ liệu thành công.');
    } catch (err) {
      addToast(err.message || 'Không thể khôi phục dữ liệu', 'error');
    }
  };

  const handlePermanentDeleteTrash = async (item) => {
    try {
      const entityType = item.entityType || String(item.type || 'property').toLowerCase();
      await adminApi.delete(`/admin/trash/${entityType}/${item.id}`);
      setTrashItems((prev) => prev.filter((t) => t.id !== item.id));
      addToast('Đã xóa vĩnh viễn khỏi cơ sở dữ liệu.');
    } catch (err) {
      addToast(err.message || 'Không thể xóa vĩnh viễn', 'error');
    }
  };

  const badges = {
    consultations: consultations.filter((c) => c.status === 'NEW').length,
    messages: messages.filter((m) => !m.isRead).length,
  };

  const renderPage = () => {
    const cleanPath = pathname.replace(/\/+$/, '') || '/admin';

    if (cleanPath === '/admin') {
      return (
        <DashboardPage
          properties={properties}
          articles={articles}
          consultations={consultations}
          messages={messages}
          customers={customers}
          notifications={notifications}
          dashboardStats={dashboardStats}
          onYearChange={handleYearChange}
          onMarkNotificationRead={markNotificationRead}
        />
      );
    }

    if (cleanPath === '/admin/profile') return <ProfilePage defaultTab="profile" />;
    if (cleanPath === '/admin/change-password') return <ProfilePage defaultTab="password" />;

    if (cleanPath.startsWith('/admin/properties/')) {
      const catSlug = cleanPath.replace('/admin/properties/', '').toUpperCase();
      const category = ['HOTEL', 'OFFICE', 'APARTMENT'].includes(catSlug) ? catSlug : 'HOTEL';
      const statusFilter = query.get('status') || 'ACTIVE';
      return (
        <PropertiesPage
          category={category}
          statusFilter={statusFilter}
          properties={properties}
          setProperties={setProperties}
          locations={locations}
          brands={brands}
          amenities={amenities}
          tags={tags}
          onMoveToTrash={moveToTrash}
        />
      );
    }

    switch (cleanPath) {
      case '/admin/locations':
        return <MasterDataPage resourceKey="locations" items={locations} setItems={setLocations} />;
      case '/admin/nearby-places':
        return <MasterDataPage resourceKey="nearby-places" items={nearbyPlaces} setItems={setNearbyPlaces} properties={properties} />;
      case '/admin/surrounding-amenities':
        return <MasterDataPage resourceKey="surrounding-amenities" items={surroundingAmenities} setItems={setSurroundingAmenities} />;
      case '/admin/brands':
        return <MasterDataPage resourceKey="brands" items={brands} setItems={setBrands} />;
      case '/admin/tags':
        return (
          <MasterDataPage
            resourceKey="tags"
            items={tags.filter((t) => String(t.type).toUpperCase() === 'GENERAL')}
            setItems={(updater) =>
              setTags((prev) => {
                const others = prev.filter((t) => String(t.type).toUpperCase() !== 'GENERAL');
                const current = prev.filter((t) => String(t.type).toUpperCase() === 'GENERAL');
                const next = typeof updater === 'function' ? updater(current) : updater;
                return [...next, ...others];
              })
            }
          />
        );
      case '/admin/article-tags':
        return (
          <MasterDataPage
            resourceKey="article-tags"
            items={tags.filter((t) => String(t.type).toUpperCase() === 'ARTICLE')}
            setItems={(updater) =>
              setTags((prev) => {
                const others = prev.filter((t) => String(t.type).toUpperCase() !== 'ARTICLE');
                const current = prev.filter((t) => String(t.type).toUpperCase() === 'ARTICLE');
                const next = typeof updater === 'function' ? updater(current) : updater;
                return [...next, ...others];
              })
            }
          />
        );
      case '/admin/article-categories':
        return <MasterDataPage resourceKey="article-categories" items={articleCategories} setItems={setArticleCategories} />;
      case '/admin/amenities':
        return <MasterDataPage resourceKey="amenities" items={amenities} setItems={setAmenities} />;
      case '/admin/room-types':
        return <MasterDataPage resourceKey="room-types" items={roomTypes} setItems={setRoomTypes} properties={properties} />;
      case '/admin/partners':
        return <MasterDataPage resourceKey="partners" items={partners} setItems={setPartners} />;
      case '/admin/gallery':
        return <GalleryPage gallery={gallery} setGallery={setGallery} properties={properties} />;
      case '/admin/articles':
        return (
          <ArticlesPage
            articles={articles}
            setArticles={setArticles}
            categories={articleCategories}
            tags={tags}
            onMoveToTrash={moveToTrash}
          />
        );
      case '/admin/static-pages':
        return (
          <StaticContentPage
            mode="static-pages"
            staticPages={staticPages}
            setStaticPages={setStaticPages}
          />
        );
      case '/admin/seo-settings':
        return (
          <StaticContentPage
            mode="seo-settings"
            seoSettings={seoSettings}
            setSeoSettings={setSeoSettings}
          />
        );
      case '/admin/about-page':
        return <StaticContentPage mode="about-page" aboutPage={aboutPage} setAboutPage={setAboutPage} />;
      case '/admin/faqs':
        return <StaticContentPage mode="faqs" faqs={faqs} setFaqs={setFaqs} />;
      case '/admin/consultations':
        return (
          <ContactCrmPage
            mode="consultations"
            consultations={consultations}
            setConsultations={setConsultations}
            onMoveToTrash={moveToTrash}
          />
        );
      case '/admin/contact-messages':
        return (
          <ContactCrmPage
            mode="messages"
            messages={messages}
            setMessages={setMessages}
          />
        );
      case '/admin/subscriptions':
        return (
          <ContactCrmPage
            mode="subscriptions"
            subscriptions={subscriptions}
            setSubscriptions={setSubscriptions}
          />
        );
      case '/admin/customers':
        return (
          <UsersPage
            users={customers}
            setUsers={setCustomers}
            mode="customers"
            onMoveToTrash={moveToTrash}
          />
        );
      case '/admin/users':
        return (
          <UsersPage
            users={users}
            setUsers={setUsers}
            mode="admin"
            onMoveToTrash={moveToTrash}
          />
        );
      case '/admin/notifications':
        return (
          <SystemPage
            mode="notifications"
            notifications={notifications}
            onMarkNotificationRead={markNotificationRead}
            onMarkAllNotificationsRead={markAllNotificationsRead}
          />
        );
      case '/admin/translations':
        return (
          <SystemPage
            mode="translations"
            translations={translations}
            setTranslations={setTranslations}
          />
        );
      case '/admin/trash':
        return (
          <SystemPage
            mode="trash"
            trashItems={trashItems}
            onRestoreTrash={handleRestoreTrash}
            onPermanentDeleteTrash={handlePermanentDeleteTrash}
          />
        );
      case '/admin/settings':
        return (
          <SystemPage
            mode="settings"
            websiteSettings={websiteSettings}
            setWebsiteSettings={setWebsiteSettings}
          />
        );
      default:
        return (
          <DashboardPage
            properties={properties}
            articles={articles}
            consultations={consultations}
            messages={messages}
            customers={customers}
            notifications={notifications}
            dashboardStats={dashboardStats}
            onYearChange={handleYearChange}
            onMarkNotificationRead={markNotificationRead}
          />
        );
    }
  };

  return (
    <AdminLayout
      badges={badges}
      notifications={notifications}
      onMarkNotificationRead={markNotificationRead}
      onMarkAllNotificationsRead={markAllNotificationsRead}
    >
      {renderPage()}
    </AdminLayout>
  );
}

export default function AdminApp() {
  return (
    <div className="admin-root">
      <ToastProvider>
        <AdminAuthProvider>
          <AdminRouterProvider>
            <AdminShell />
          </AdminRouterProvider>
        </AdminAuthProvider>
      </ToastProvider>
    </div>
  );
}
