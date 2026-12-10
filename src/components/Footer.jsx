import React, { useState } from 'react';
import { ArrowUp, Download, Calendar } from 'lucide-react';
import LuxuryIcon, { LuxuryCheckBadge } from './common/LuxuryIcon.jsx';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { downloadCompanyProfile } from '../utils/profileDownload.js';
import { COMPANY_INFO } from '../data/siteConfig.js';

export default function Footer({ onOpenModal }) {
  const { navigate } = useNavigation();
  const { t, isEN } = useLanguage();
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (path, e) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(path);
    }
  };

  const handleDownloadProfile = () => {
    downloadCompanyProfile(isEN);
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 2500);
  };

  return (
    <footer className="footer bg-[#080E24] text-[#F4EFEA] border-t border-[#B9887B]/20 pt-0 font-sans">
      {/* ── 1. End-of-Page CTA Banner ── */}
      <div className="bg-gradient-to-r from-[#0F1A41] via-[#162456] to-[#0F1A41] border-b border-[#B9887B]/30 py-12 px-6 font-sans">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#B9887B] block mb-2">
              {t('footer.ctaPre', 'KẾT NỐI VỚI CHUYÊN GIA QUẢN LÝ GIA SẢN')}
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-white tracking-tight">
              {t('footer.ctaTitle', 'Bạn đang tìm cách nâng cao hiệu quả khai thác tài sản?')}
            </h3>
            <p className="text-xs md:text-sm text-white/75 mt-1.5 max-w-xl font-normal">
              {t('footer.ctaDesc', 'Trao đổi với CityHouse ngay hôm nay để nhận báo cáo phân tích tiềm năng và lộ trình tối ưu dòng tiền hoàn toàn miễn phí.')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 font-sans w-full md:w-auto shrink-0">
            {/* Action 1: Đặt lịch tư vấn */}
            <a
              href="/contact"
              onClick={(e) => handleLink('/contact', e)}
              className="w-full sm:w-auto sm:min-w-[230px] max-w-full flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] text-xs font-bold uppercase tracking-[0.14em] rounded-full transition-all duration-300 shadow-xl cursor-pointer hover:shadow-2xl whitespace-nowrap"
              style={{
                backgroundColor: '#966453',
                color: '#FFFFFF',
                border: '1px solid #966453',
                boxShadow: '0 4px 20px rgba(150, 100, 83, 0.45)',
              }}
            >
              <Calendar size={15} className="text-white shrink-0" />
              <span>{t('footer.bookConsult', 'ĐẶT LỊCH TƯ VẤN NGAY')}</span>
            </a>

            {/* Action 2: Tải hồ sơ năng lực PDF */}
            <button
              type="button"
              onClick={handleDownloadProfile}
              className={`w-full sm:w-auto sm:min-w-[230px] max-w-full flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] text-xs font-bold uppercase tracking-[0.14em] transition-all duration-300 rounded-full cursor-pointer whitespace-nowrap border ${
                downloadSuccess
                  ? 'border-[#B9887B] text-[#B9887B] bg-[#B9887B]/10'
                  : 'text-white border-white/40 hover:border-[#B9887B] hover:text-[#B9887B]'
              }`}
            >
              {downloadSuccess ? (
                <>
                  <LuxuryCheckBadge size="xs" variant="copper" />
                  <span>{t('footer.downloaded', 'ĐÃ TẢI XUỐNG HỒ SƠ (PDF)')}</span>
                </>
              ) : (
                <>
                  <Download size={15} className="shrink-0" />
                  <span>{t('footer.downloadProfile', 'TẢI HỒ SƠ NĂNG LỰC')}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── 2. Footer Main Information (Chuẩn theo cityhousemore.com) ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-12 sm:py-14 font-sans">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Brand & Công ty (col-span-2 on mobile, md:col-span-4, lg:col-span-4) */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <a
              href="/"
              className="wordmark flex flex-col mb-4 select-none group"
              onClick={(e) => handleLink('/', e)}
            >
              <span className="font-serif tracking-wider font-semibold text-2xl text-white">
                <span className="font-light">CITY</span>HOUSE<small className="text-[#B9887B] text-xs tracking-[0.25em] font-sans font-bold block ml-1">MORE</small>
              </span>
            </a>
            
            <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-white mb-2">
              {isEN ? COMPANY_INFO.legalName.en : COMPANY_INFO.legalName.vi}
            </h4>
            
            <p className="text-xs text-white/70 leading-relaxed mb-5 max-w-sm font-normal">
              {t('footer.brandDesc', 'Giải pháp toàn diện giúp bất động sản tạo dòng tiền hôm nay và bồi đắp giá trị bền vững qua nhiều thế hệ.')}
            </p>

            <div className="flex flex-col gap-2.5 text-xs text-white/80 border-t border-white/10 pt-4 font-sans">
              <div className="flex items-start gap-2">
                <LuxuryIcon name="mapPin" size={14} className="text-[#B9887B] shrink-0 mt-0.5" strokeWidth={1.35} />
                <span className="leading-snug">{isEN ? COMPANY_INFO.address.en : COMPANY_INFO.address.viShort}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#B9887B] font-bold text-[11px] uppercase tracking-wider">{isEN ? 'TAX ID:' : 'MÃ SỐ THUẾ:'}</span>
                <span className="font-mono text-white/90">{COMPANY_INFO.taxId}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <LuxuryIcon name="phone" size={14} className="text-[#B9887B] shrink-0" strokeWidth={1.35} />
                <span>{isEN ? 'Direct Hotline:' : 'Tư vấn trực tiếp:'} <a href={COMPANY_INFO.hotlineHref} className="font-bold text-white hover:text-[#B9887B]">{COMPANY_INFO.hotline}</a></span>
              </div>
              <div className="flex items-center gap-2">
                <LuxuryIcon name="mail" size={14} className="text-[#B9887B] shrink-0" strokeWidth={1.35} />
                <span>Email: <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#B9887B]">{COMPANY_INFO.email}</a></span>
              </div>
            </div>
          </div>

          {/* Column 2: Giải pháp (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-4">
              {isEN ? 'SOLUTIONS' : 'GIẢI PHÁP'}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-white/75 font-sans">
              <li>
                <a href="/giai-phap/dau-tu-phat-trien-du-an" onClick={(e) => handleLink('/giai-phap/dau-tu-phat-trien-du-an', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Investment Advisory' : 'Tư vấn Đầu tư'}
                </a>
              </li>
              <li>
                <a href="/giai-phap/cai-tao-tai-dinh-vi" onClick={(e) => handleLink('/giai-phap/cai-tao-tai-dinh-vi', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Renovation Advisory' : 'Tư vấn Cải tạo'}
                </a>
              </li>
              <li>
                <a href="/giai-phap/khai-thac-van-hanh" onClick={(e) => handleLink('/giai-phap/khai-thac-van-hanh', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Operations Advisory' : 'Tư vấn Mô hình'}
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink('/contact', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Schedule Advisory' : 'Đặt lịch tư vấn'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: CityHouse (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-4">
              CITYHOUSE
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-white/75 font-sans">
              <li>
                <a href="/ve-he-thong" onClick={(e) => handleLink('/ve-he-thong', e)} className="hover:text-white transition-colors">
                  {isEN ? 'About CityHouse' : 'Về CityHouse'}
                </a>
              </li>
              <li>
                <a href="/dang-hoat-dong" onClick={(e) => handleLink('/dang-hoat-dong', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Active Portfolio' : 'Dự án đang hoạt động'}
                </a>
              </li>
              <li>
                <a href="/careers" onClick={(e) => handleLink('/careers', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Careers' : 'Tuyển dụng'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Góc nhìn (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-4">
              {isEN ? 'INSIGHTS' : 'GÓC NHÌN'}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-white/75 font-sans">
              <li>
                <a href="/goc-nhin" onClick={(e) => handleLink('/goc-nhin', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Knowledge & Research' : 'Kiến thức và Cập nhật'}
                </a>
              </li>
              <li>
                <a href="/goc-nhin" onClick={(e) => handleLink('/goc-nhin', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Market Trends' : 'Thị trường'}
                </a>
              </li>
              <li>
                <a href="/ve-he-thong" onClick={(e) => handleLink('/ve-he-thong', e)} className="hover:text-white transition-colors">
                  CityHouse More
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Hỗ trợ (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-4">
              <a href="/ho-tro" onClick={(e) => handleLink('/ho-tro', e)} className="hover:text-white transition-colors">
                {isEN ? 'SUPPORT' : 'HỖ TRỢ'}
              </a>
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-white/75 font-sans">
              <li>
                <a href="/ho-tro" onClick={(e) => handleLink('/ho-tro', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Help Center (FAQ)' : 'Trung tâm trợ giúp (FAQ)'}
                </a>
              </li>
              <li>
                <a href="/dieu-khoan-dieu-kien" onClick={(e) => handleLink('/dieu-khoan-dieu-kien', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Terms & Conditions' : 'Điều khoản và Điều kiện'}
                </a>
              </li>
              <li>
                <a href="/chinh-sach-bao-mat" onClick={(e) => handleLink('/chinh-sach-bao-mat', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Privacy Policy' : 'Chính sách bảo mật'}
                </a>
              </li>
              <li>
                <a href="/khieu-nai" onClick={(e) => handleLink('/khieu-nai', e)} className="hover:text-white transition-colors">
                  {isEN ? 'Complaints & Feedback' : 'Gửi khiếu nại'}
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ── 3. Footer Bottom Bar (Chuẩn theo cityhousemore.com) ── */}
      <div className="border-t border-white/10 py-6 px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-sans">
        <div>
          © 2009–2026 CityHouse More, Inc. {isEN ? 'All rights reserved.' : 'Bảo lưu mọi quyền.'}
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6">
          <a
            href="/chinh-sach-bao-mat"
            onClick={(e) => handleLink('/chinh-sach-bao-mat', e)}
            className="hover:text-[#B9887B] transition-colors"
          >
            {isEN ? 'Privacy Policy' : 'Quyền riêng tư'}
          </a>

          <a
            href="/dieu-khoan-dieu-kien"
            onClick={(e) => handleLink('/dieu-khoan-dieu-kien', e)}
            className="hover:text-[#B9887B] transition-colors"
          >
            {isEN ? 'Terms of Use' : 'Điều khoản sử dụng'}
          </a>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-[#B9887B] text-white/70 transition-colors cursor-pointer"
            title={isEN ? 'Back to top' : 'Lên đầu trang'}
            aria-label={isEN ? 'Back to top' : 'Lên đầu trang'}
          >
            <span>{isEN ? 'Back to top' : 'Lên đầu trang'}</span>
            <div className="w-6 h-6 rounded-full bg-white/10 hover:bg-[#B9887B] text-white flex items-center justify-center transition-colors">
              <ArrowUp size={12} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
