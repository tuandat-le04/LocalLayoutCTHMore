import React from 'react';
import { ArrowLeft, Compass, Phone } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function NotFoundPage() {
  const { currentPath, navigate } = useNavigation();
  const { isEN } = useLanguage();

  const handleLink = (path, e) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(path);
    }
  };

  return (
    <section className="min-h-[75vh] bg-[#F4EFEA] text-[#0F1A41] flex items-center justify-center px-6 py-20 font-sans">
      <div className="max-w-2xl w-full bg-white border border-[#0F1A41]/10 rounded-3xl p-8 sm:p-12 text-center shadow-sm">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B9887B]/15 text-[#8F5B4A] text-[11px] font-bold uppercase tracking-[0.2em] mb-5">
          <Compass size={14} />
          <span>404 — {isEN ? 'Page Not Found' : 'Không tìm thấy trang'}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#0F1A41] mb-4 leading-tight">
          {isEN
            ? 'This page is unavailable or has moved'
            : 'Trang Quý khách tìm kiếm không tồn tại'}
        </h1>

        <p className="text-sm text-[#0F1A41]/75 leading-relaxed max-w-lg mx-auto mb-8">
          {isEN
            ? `The path "${currentPath}" could not be located on CityHouse More. You can return to the homepage or explore our active portfolio and advisory services.`
            : `Đường dẫn "${currentPath}" không tồn tại hoặc đã được cập nhật. Quý khách vui lòng quay về trang chủ hoặc truy cập các danh mục chính bên dưới.`}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
          <a
            href="/"
            onClick={(e) => handleLink('/', e)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0F1A41] hover:bg-[#1A2C6B] text-white text-xs font-bold uppercase tracking-[0.15em] transition-all shadow-md"
          >
            <ArrowLeft size={15} />
            <span>{isEN ? 'Back to Homepage' : 'Về Trang Chủ'}</span>
          </a>

          <a
            href="/contact"
            onClick={(e) => handleLink('/contact', e)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#B9887B] hover:bg-[#966453] text-white text-xs font-bold uppercase tracking-[0.15em] transition-all shadow-md"
          >
            <Phone size={14} />
            <span>{isEN ? 'Contact Advisory' : 'Liên Hệ Tư Vấn'}</span>
          </a>
        </div>

        <div className="pt-6 border-t border-[#0F1A41]/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-wider text-[#0F1A41]/75">
          <a href="/giai-phap" onClick={(e) => handleLink('/giai-phap', e)} className="hover:text-[#966453] transition-colors">
            {isEN ? 'Solutions' : 'Giải pháp'}
          </a>
          <a href="/dang-hoat-dong" onClick={(e) => handleLink('/dang-hoat-dong', e)} className="hover:text-[#966453] transition-colors">
            {isEN ? 'Portfolio' : 'Danh mục tài sản'}
          </a>
          <a href="/ve-he-thong" onClick={(e) => handleLink('/ve-he-thong', e)} className="hover:text-[#966453] transition-colors">
            {isEN ? 'About Us' : 'Về hệ thống'}
          </a>
          <a href="/goc-nhin" onClick={(e) => handleLink('/goc-nhin', e)} className="hover:text-[#966453] transition-colors">
            {isEN ? 'Insights' : 'Góc nhìn'}
          </a>
        </div>
      </div>
    </section>
  );
}
