import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations.js';

const LanguageContext = createContext({
  lang: 'vi',
  setLang: () => {},
  toggleLang: () => {},
  isEN: false,
  t: (path, fallback) => fallback || path,
  tObj: (vi, en) => vi,
  translations: translations.vi
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('cityhouse_lang');
      return saved === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  const setLang = (newLang) => {
    const valid = newLang === 'en' ? 'en' : 'vi';
    setLangState(valid);
    try {
      localStorage.setItem('cityhouse_lang', valid);
    } catch (e) {
      console.warn('Could not save language to localStorage:', e);
    }
  };

  const toggleLang = () => {
    setLang(lang === 'vi' ? 'en' : 'vi');
  };

  // Helper to safely lookup nested key e.g. "footer.ctaTitle"
  const t = (path, fallback) => {
    if (!path) return fallback || '';
    const parts = path.split('.');
    
    // Check current language dictionary
    let cur = translations[lang];
    let found = true;
    for (const p of parts) {
      if (cur && typeof cur === 'object' && p in cur) {
        cur = cur[p];
      } else {
        found = false;
        break;
      }
    }
    if (found && cur !== undefined) return cur;

    // Fallback to Vietnamese if not found
    if (lang !== 'vi') {
      let viCur = translations.vi;
      let viFound = true;
      for (const p of parts) {
        if (viCur && typeof viCur === 'object' && p in viCur) {
          viCur = viCur[p];
        } else {
          viFound = false;
          break;
        }
      }
      if (viFound && viCur !== undefined) return viCur;
    }

    return fallback !== undefined ? fallback : path;
  };

  const tObj = (vi, en) => (lang === 'en' ? en : vi);

  // Update HTML lang attribute for SEO and accessibility
  useEffect(() => {
    try {
      document.documentElement.lang = lang;
    } catch (e) {
      // ignore
    }
  }, [lang]);

  const value = {
    lang,
    setLang,
    toggleLang,
    isEN: lang === 'en',
    t,
    tObj,
    translations: translations[lang] || translations.vi
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
