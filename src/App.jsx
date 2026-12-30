import React, { useEffect, useState } from 'react';
import ClientApp from './client/ClientApp.jsx';
import AdminApp from './admin/AdminApp.jsx';

function isAdminPath(pathname) {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (isAdminPath(pathname)) {
    return <AdminApp />;
  }

  return <ClientApp />;
}
