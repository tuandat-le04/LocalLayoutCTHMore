import React, { useState, useEffect } from 'react';
import './admin.css';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext.jsx';
import { AdminRouterProvider, useAdminRouter } from './context/AdminRouterContext.jsx';
import { ToastProvider } from './components/AdminUI.jsx';
import { AdminLayout } from './layouts/AdminLayout.jsx';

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

import {
  INITIAL_PROPERTIES,
  INITIAL_LOCATIONS,
  INITIAL_NEARBY_PLACES,
  INITIAL_SURROUNDING_AMENITIES,
  INITIAL_BRANDS,
  INITIAL_TAGS,
  INITIAL_AMENITIES,
  INITIAL_ROOM_TYPES,
  INITIAL_GALLERY,
  INITIAL_PARTNERS,
  INITIAL_ARTICLE_CATEGORIES,
  INITIAL_ARTICLES,
  INITIAL_FAQS,
  INITIAL_STATIC_PAGES,
  INITIAL_SEO_SETTINGS,
  INITIAL_CONSULTATIONS,
  INITIAL_CONTACT_MESSAGES,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_USERS,
  INITIAL_CUSTOMERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TRANSLATIONS,
  INITIAL_TRASH,
  INITIAL_WEBSITE_SETTINGS,
} from './data/mockAdminData.js';

function AdminShell() {
  const { isAuthenticated, checkingAuth } = useAdminAuth();
  const { pathname, query, navigate } = useAdminRouter();

  // Stateful Admin Store (ready to connect to CTH_BE APIs)
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [locations, setLocations] = useState(INITIAL_LOCATIONS);
  const [nearbyPlaces, setNearbyPlaces] = useState(INITIAL_NEARBY_PLACES);
  const [surroundingAmenities, setSurroundingAmenities] = useState(INITIAL_SURROUNDING_AMENITIES);
  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [tags, setTags] = useState(INITIAL_TAGS);
  const [amenities, setAmenities] = useState(INITIAL_AMENITIES);
  const [roomTypes, setRoomTypes] = useState(INITIAL_ROOM_TYPES);
  const [gallery, setGallery] = useState(INITIAL_GALLERY);
  const [partners, setPartners] = useState(INITIAL_PARTNERS);
  const [articleCategories, setArticleCategories] = useState(INITIAL_ARTICLE_CATEGORIES);
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [faqs, setFaqs] = useState(INITIAL_FAQS);
  const [staticPages, setStaticPages] = useState(INITIAL_STATIC_PAGES);
  const [seoSettings, setSeoSettings] = useState(INITIAL_SEO_SETTINGS);
  const [consultations, setConsultations] = useState(INITIAL_CONSULTATIONS);
  const [messages, setMessages] = useState(INITIAL_CONTACT_MESSAGES);
  const [subscriptions, setSubscriptions] = useState(INITIAL_SUBSCRIPTIONS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [translations, setTranslations] = useState(INITIAL_TRANSLATIONS);
  const [trashItems, setTrashItems] = useState(INITIAL_TRASH);
  const [websiteSettings, setWebsiteSettings] = useState(INITIAL_WEBSITE_SETTINGS);

  useEffect(() => {
    document.title = 'CityHouse More — Admin Portal';
  }, []);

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

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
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
        return <MasterDataPage resourceKey="nearby-places" items={nearbyPlaces} setItems={setNearbyPlaces} />;
      case '/admin/surrounding-amenities':
        return <MasterDataPage resourceKey="surrounding-amenities" items={surroundingAmenities} setItems={setSurroundingAmenities} />;
      case '/admin/brands':
        return <MasterDataPage resourceKey="brands" items={brands} setItems={setBrands} />;
      case '/admin/tags':
        return (
          <MasterDataPage
            resourceKey="tags"
            items={tags.filter((t) => t.type === 'GENERAL')}
            setItems={(updater) =>
              setTags((prev) => {
                const others = prev.filter((t) => t.type !== 'GENERAL');
                const current = prev.filter((t) => t.type === 'GENERAL');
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
            items={tags.filter((t) => t.type === 'ARTICLE')}
            setItems={(updater) =>
              setTags((prev) => {
                const others = prev.filter((t) => t.type !== 'ARTICLE');
                const current = prev.filter((t) => t.type === 'ARTICLE');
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
        return <MasterDataPage resourceKey="room-types" items={roomTypes} setItems={setRoomTypes} />;
      case '/admin/partners':
        return <MasterDataPage resourceKey="partners" items={partners} setItems={setPartners} />;
      case '/admin/gallery':
        return <GalleryPage gallery={gallery} setGallery={setGallery} />;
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
        return <StaticContentPage mode="about-page" />;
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
            onRestoreTrash={(id) => setTrashItems((prev) => prev.filter((t) => t.id !== id))}
            onPermanentDeleteTrash={(id) => setTrashItems((prev) => prev.filter((t) => t.id !== id))}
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
