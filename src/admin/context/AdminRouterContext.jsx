import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const AdminRouterContext = createContext(null);

export function AdminRouterProvider({ children }) {
  const [location, setLocation] = useState(() => ({
    pathname: window.location.pathname,
    search: window.location.search,
  }));

  useEffect(() => {
    const handlePopState = () => {
      setLocation({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    const url = new URL(to, window.location.origin);
    if (replace) {
      window.history.replaceState({}, '', url.pathname + url.search);
    } else {
      window.history.pushState({}, '', url.pathname + url.search);
    }
    setLocation({ pathname: url.pathname, search: url.search });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const query = new URLSearchParams(location.search);

  return (
    <AdminRouterContext.Provider
      value={{
        pathname: location.pathname,
        search: location.search,
        fullPath: location.pathname + location.search,
        query,
        navigate,
      }}
    >
      {children}
    </AdminRouterContext.Provider>
  );
}

export function useAdminRouter() {
  const ctx = useContext(AdminRouterContext);
  if (!ctx) {
    throw new Error('useAdminRouter must be used within AdminRouterProvider');
  }
  return ctx;
}
