import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Menu, X, Phone, Calendar, ChevronRight } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import BrandLogo from './common/BrandLogo.jsx';

export default function Header({ menuOpen, setMenuOpen, onOpenModal }) {
  const { currentPath, navigate } = useNavigation();
  const { lang, setLang, t, isEN } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const dropdownTimerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const wasMenuOpenRef = useRef(false);

  const consultationSubLinks = [
    { 
      href: '/giai-phap/dau-tu-phat-trien-du-an', 
      label: isEN ? 'INVESTMENT ADVISORY' : 'TƯ VẤN ĐẦU TƯ', 
      id: 'tu-van-dau-tu' 
    },
    { 
      href: '/giai-phap/cai-tao-tai-dinh-vi', 
      label: isEN ? 'UPGRADE ADVISORY' : 'TƯ VẤN NÂNG CẤP', 
      id: 'tu-van-cai-tao' 
    },
    { 
      href: '/giai-phap/khai-thac-van-hanh', 
      label: isEN ? 'OPERATIONS ADVISORY' : 'TƯ VẤN VẬN HÀNH', 
      id: 'tu-van-mo-hinh' 
    },
  ];

  const desktopNavLinks = [
    { href: '/giai-phap', label: isEN ? 'SOLUTIONS' : 'GIẢI PHÁP' },
    { href: '/dang-hoat-dong', label: isEN ? 'PORTFOLIO' : 'DANH MỤC TÀI SẢN' },
    { 
      href: '/tu-van', 
      label: isEN ? 'ADVISORY' : 'TƯ VẤN', 
      hasDropdown: true,
      subLinks: consultationSubLinks 
    },
    { href: '/ve-he-thong', label: isEN ? 'ABOUT US' : 'VỀ HỆ THỐNG' },
    { href: '/goc-nhin', label: isEN ? 'INSIGHTS' : 'GÓC NHÌN' },
    { href: '/careers', label: isEN ? 'CAREERS' : 'TUYỂN DỤNG' },
  ];

  const mobileNavLinks = [
    { 
      href: '/giai-phap', 
      label: isEN ? 'SOLUTIONS' : 'GIẢI PHÁP', 
      desc: isEN ? 'Investment · Renovation · Operations' : 'Đầu tư · Cải tạo · Vận hành' 
    },
    { 
      href: '/dang-hoat-dong', 
      label: isEN ? 'PORTFOLIO' : 'DANH MỤC TÀI SẢN', 
      desc: isEN ? 'Active Real-World Assets' : 'Danh mục tài sản thực chiến' 
    },
    { 
      href: '/tu-van', 
      label: isEN ? 'ADVISORY' : 'TƯ VẤN', 
      hasDropdown: true,
      desc: isEN ? 'Investment · Upgrade · Operations' : 'Đầu tư · Nâng cấp · Vận hành',
      subLinks: consultationSubLinks 
    },
    { 
      href: '/ve-he-thong', 
      label: isEN ? 'ABOUT US' : 'VỀ HỆ THỐNG', 
      desc: isEN ? 'Sustainable Wealth Management' : 'Quản lý gia sản vững bền' 
    },
    { 
      href: '/goc-nhin', 
      label: isEN ? 'INSIGHTS' : 'GÓC NHÌN', 
      desc: isEN ? 'Market Insights & Case Studies' : 'Phân tích thị trường và Case study' 
    },
    { 
      href: '/careers', 
      label: isEN ? 'CAREERS' : 'TUYỂN DỤNG', 
      desc: isEN ? 'Career Opportunities & Pathways' : 'Cơ hội nghề nghiệp và Lộ trình' 
    },
  ];

  // Lock body scroll & manage focus trap / Escape key when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      wasMenuOpenRef.current = true;
      document.body.style.overflow = 'hidden';

      const drawer = mobileDrawerRef.current;
      const focusTimer = setTimeout(() => {
        if (drawer) {
          const firstFocusable = drawer.querySelector(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (firstFocusable) firstFocusable.focus();
        }
      }, 20);

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setMenuOpen(false);
          return;
        }
        if (e.key === 'Tab' && drawer) {
          const focusables = Array.from(
            drawer.querySelectorAll(
              'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          ).filter((el) => el.offsetParent !== null);
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
      if (wasMenuOpenRef.current) {
        wasMenuOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, setMenuOpen]);

  // Auto-close menu when resized to desktop (lg: >= 1024px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen, setMenuOpen]);

  const handleNavClick = (href, anchorId) => {
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate(href);

    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  const handleMouseEnterDropdown = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeaveDropdown = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 200);
  };

  const isLinkActive = (link) => {
    if (link.href === '/' && currentPath === '/') return true;
    if (link.href === '/tu-van') {
      return currentPath.startsWith('/tu-van');
    }
    if (link.href === '/giai-phap') {
      return currentPath === '/giai-phap';
    }
    if (link.href === '/dang-hoat-dong') {
      return currentPath.startsWith('/dang-hoat-dong') || currentPath.startsWith('/danh-muc-tai-san');
    }
    if (link.href === '/ve-he-thong') {
      return currentPath === '/ve-he-thong' || currentPath === '/about';
    }
    if (link.href === '/careers') {
      return currentPath === '/careers' || currentPath === '/tuyen-dung';
    }
    if (link.href !== '/' && currentPath.startsWith(link.href)) return true;
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full h-[60px] sm:h-[68px] flex items-center bg-[#0F1A41]/95 backdrop-blur-md border-b border-white/10 px-3.5 sm:px-6 lg:px-8 xl:px-12 transition-all">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          
          {/* 1. Official CityHouse Brand Wordmark with Subtitle Badge */}
          <a
            href="/"
            className="inline-flex items-center shrink-0"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            aria-label="CityHouse Apartment - Hotel - Office"
          >
            <BrandLogo size="header" />
          </a>

          {/* 2. Main Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8 mx-auto">
            {desktopNavLinks.map((link) => {
              if (link.hasDropdown) {
                const active = isLinkActive(link);
                return (
                  <div
                    key={link.label}
                    className="relative py-2"
                    onMouseEnter={handleMouseEnterDropdown}
                    onMouseLeave={handleMouseLeaveDropdown}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }
                      }}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      className={`flex items-center gap-1.5 font-sans text-[11.5px] xl:text-[12px] uppercase tracking-[0.15em] font-semibold py-1 transition-colors duration-200 relative cursor-pointer ${
                        active || dropdownOpen
                          ? 'text-white border-b-2 border-white/80 pb-0.5'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {dropdownOpen ? (
                        <ChevronUp size={14} className="text-white/90 transition-transform duration-200" />
                      ) : (
                        <ChevronDown size={14} className="text-white/70 transition-transform duration-200" />
                      )}
                    </a>

                    {/* Dropdown Menu Card */}
                    {dropdownOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                        <div className="w-56 bg-[#0F1A41] border border-white/15 rounded-2xl shadow-2xl p-2 backdrop-blur-xl flex flex-col gap-1 animate-fadeIn">
                          {link.subLinks.map((sub) => {
                            const isSubActive = currentPath === sub.href;
                            return (
                              <a
                                key={sub.href}
                                href={sub.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleNavClick(sub.href, sub.id);
                                }}
                                className={`px-4 py-2.5 rounded-xl font-sans text-xs tracking-[0.12em] uppercase font-semibold transition-all duration-200 cursor-pointer ${
                                  isSubActive
                                    ? 'bg-white/15 text-white shadow-sm'
                                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {sub.label}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const active = isLinkActive(link);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`font-sans text-[11.5px] xl:text-[12px] uppercase tracking-[0.15em] font-semibold py-1 transition-colors duration-200 relative cursor-pointer ${
                    active
                      ? 'text-white border-b-2 border-white/80 pb-0.5'
                      : 'text-white/80 hover:text-white'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* 3. Header Actions (Language Toggle, CTA Button & Hamburger) */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            {/* Language Capsule Switcher [ VI | EN ] */}
            <div className="flex items-center bg-[#0A1128]/80 border border-white/20 rounded-full p-0.5 shadow-inner">
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                  lang === 'vi'
                    ? 'bg-white text-[#0F1A41] shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
                aria-label="Tiếng Việt"
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#0F1A41] shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
                aria-label="English"
              >
                EN
              </button>
            </div>

            {/* Pill Outline CTA Link: LIÊN HỆ NGAY (Shown on sm+ to prevent mobile header overflow) */}
            <a
              href="/contact"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  handleNavClick('/contact');
                }
              }}
              className="hidden sm:inline-flex items-center justify-center px-4 sm:px-5 py-2 rounded-full border border-white/85 hover:border-white text-white font-bold text-[11px] sm:text-xs uppercase tracking-[0.14em] hover:bg-white/10 transition-all duration-300 shadow-sm cursor-pointer whitespace-nowrap"
              aria-label={t('nav.contactCta', 'LIÊN HỆ NGAY')}
            >
              {t('nav.contactCta', 'LIÊN HỆ NGAY')}
            </a>

            {/* Mobile Menu Hamburger Button */}
            <button
              ref={menuButtonRef}
              type="button"
              className={`lg:hidden p-1.5 sm:p-2 text-white/90 hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer rounded-lg ${
                menuOpen
                  ? 'border border-white/15 bg-white/[0.04]'
                  : 'hover:bg-white/10'
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? (isEN ? 'Close menu' : 'Đóng menu') : (isEN ? 'Open menu' : 'Mở menu')}
            >
              {menuOpen ? <X size={20} className="sm:w-5 sm:h-5" /> : <Menu size={22} className="sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full Mobile & Tablet Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={mobileDrawerRef}
          role="dialog"
          aria-modal="true"
          aria-label={isEN ? 'Mobile navigation menu' : 'Menu điều hướng di động'}
          className="mobile-nav-drawer text-white animate-drawerIn fixed inset-0 z-[60] bg-[#0F1A41] flex flex-col overflow-y-auto"
        >
          {/* Drawer Top Bar (keeps logo + close button fixed at top regardless of page scroll) */}
          <div className="h-[60px] sm:h-[68px] shrink-0 flex items-center justify-between px-3.5 sm:px-6 border-b border-white/10">
            <a
              href="/"
              className="inline-flex items-center shrink-0"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/');
              }}
              aria-label="CityHouse Apartment - Hotel - Office"
            >
              <BrandLogo size="header" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="p-1.5 sm:p-2 text-white/90 hover:text-white border border-white/15 bg-white/[0.04] hover:bg-white/10 rounded-lg transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              aria-label={isEN ? 'Close menu' : 'Đóng menu'}
            >
              <X size={20} />
            </button>
          </div>

          {/* Streamlined Navigation Links */}
          <nav className="flex flex-col font-sans px-6 sm:px-8 pt-5 pb-[max(2rem,env(safe-area-inset-bottom))]" aria-label={isEN ? 'Mobile navigation' : 'Điều hướng di động'}>
            {mobileNavLinks.map((link) => {
              const active = isLinkActive(link);

              if (link.hasDropdown) {
                return (
                  <div key={link.label} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                      aria-expanded={mobileDropdownOpen}
                      className={`flex items-center justify-between py-3.5 w-full text-left cursor-pointer transition-colors duration-200 ${
                        mobileDropdownOpen || active
                          ? 'text-[#B9887B]'
                          : 'text-white/90 hover:text-white'
                      }`}
                    >
                      <span className="font-semibold text-[13px] tracking-[0.16em] uppercase">
                        {link.label}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          mobileDropdownOpen ? 'rotate-180 text-[#B9887B]' : 'text-white/60'
                        }`}
                      />
                    </button>

                    {/* Smooth Accordion Sub-links */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        mobileDropdownOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pl-4 ml-1 mb-2 border-l border-[#B9887B]/35 flex flex-col gap-0.5">
                          {link.subLinks.map((sub) => (
                            <a
                              key={sub.href}
                              href={sub.href}
                              onClick={(e) => {
                                e.preventDefault();
                                handleNavClick(sub.href, sub.id);
                              }}
                              className={`py-2.5 px-2 rounded-md font-sans text-xs tracking-[0.14em] uppercase font-medium transition-colors cursor-pointer ${
                                currentPath === sub.href
                                  ? 'text-[#B9887B]'
                                  : 'text-white/75 hover:text-white'
                              }`}
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`py-3.5 font-semibold text-[13px] tracking-[0.16em] uppercase transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'text-[#B9887B]'
                      : 'text-white/90 hover:text-white'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                >
                  {link.label}
                </a>
              );
            })}

            {/* Divider + Language Switcher + Primary CTA */}
            <div className="mt-4 pt-5 border-t border-white/10 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                  {isEN ? 'LANGUAGE' : 'LANGUAGE'}
                </span>
                <div className="flex items-center bg-[#0A1128]/90 border border-white/20 rounded-full p-0.5">
                  <button
                    type="button"
                    onClick={() => setLang('vi')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                      lang === 'vi'
                        ? 'bg-white text-[#0F1A41] shadow-xs'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    VI
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                      lang === 'en'
                        ? 'bg-white text-[#0F1A41] shadow-xs'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <a
                href="/contact"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    handleNavClick('/contact');
                  }
                }}
                className="w-full py-3.5 px-6 text-center font-bold text-xs uppercase tracking-[0.16em] text-white border border-white/25 hover:border-white hover:bg-white/10 rounded-full transition-all duration-200 active:scale-[0.99] cursor-pointer"
              >
                {t('nav.contactCta', 'LIÊN HỆ NGAY')}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
