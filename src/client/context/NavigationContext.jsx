import React, { createContext, useContext, useState, useEffect } from 'react';

const NavigationContext = createContext({
  currentPath: '/',
  currentSearch: '',
  navigate: () => {},
});

export function NavigationProvider({ children }) {
  // Normalize initial path (strip trailing slash, exclude query string)
  const getNormalizedPath = () => {
    const p = window.location.pathname.replace(/\/$/, '') || '/';
    return p;
  };

  const [currentPath, setCurrentPath] = useState(getNormalizedPath());
  const [currentSearch, setCurrentSearch] = useState(() => window.location.search || '');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(getNormalizedPath());
      setCurrentSearch(window.location.search || '');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    const [rawPath, rawSearch] = path.split('?');
    const targetPath = (rawPath || '/').replace(/\/$/, '') || '/';
    const targetSearch = rawSearch ? `?${rawSearch}` : '';
    const targetUrl = `${targetPath}${targetSearch}`;

    if (targetPath !== currentPath || targetSearch !== currentSearch) {
      window.history.pushState(null, '', targetUrl);
      setCurrentPath(targetPath);
      setCurrentSearch(targetSearch);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <NavigationContext.Provider value={{ currentPath, currentSearch, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}

