import React, { useState, useEffect } from 'react';
import LuxuryIcon, { LuxuryPrivilegeBadge, LuxurySuccessMedallion } from './common/LuxuryIcon.jsx';
import FormPrivilegeBanner from './common/FormPrivilegeBanner.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { validateContactFields, submitContactLead } from '../utils/contactApi.js';

export default function QuickModal({ isOpen, onClose }) {
  const { t, isEN } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    propertyType: 'apartment',
    interest: 'evaluate',
    email: '',
    note: ''
  });
  const [showOptional, setShowOptional] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validateContactFields(formData, isEN);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const result = await submitContactLead({
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      propertyType: formData.propertyType,
      interest: formData.interest,
      email: formData.email.trim() || undefined,
      note: formData.note.trim() || undefined,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(
        result.error ||
          (isEN
            ? 'Unable to send your request right now. Please try again or call 0878 253 545.'
            : 'Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc gọi 0878 253 545.')
      );
      return;
    }

    setSent(true);
  };

  const handleResetAndClose = () => {
    setSent(false);
    setFormData({
      fullName: '',
      phone: '',
      propertyType: 'apartment',
      interest: 'evaluate',
      email: '',
      note: ''
    });
    onClose();
  };

  return (
    <>
      {/* ── 1. Subtle, Lightweight Backdrop ── */}
      <div
        className="fixed inset-0 z-[60] bg-black/20 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── 2. Floating Popup Form ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-consultation-title"
        className="fixed z-[70] bottom-0 left-0 right-0 md:bottom-6 md:right-6 md:left-auto md:w-[410px] md:max-w-[calc(100vw-32px)] max-h-[92dvh] md:max-h-[calc(100dvh-48px)] bg-[#FFFEFB] text-[#0F1A41] rounded-t-2xl md:rounded-2xl shadow-[0_20px_60px_-15px_rgba(15,26,65,0.35)] border border-[#0F1A41]/12 flex flex-col overflow-hidden animate-popup font-sans"
      >
        {/* Mobile Pull Handle Indicator */}
        <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto my-2 md:hidden" />

        {/* ── Popup Header (Deep Navy Luxury Bar) ── */}
        <div className="bg-[#0F1A41] text-white px-5 py-4 flex items-start justify-between relative border-b border-white/10 shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-sans text-[#B9887B] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
              <span>{isEN ? 'CITYHOUSE EXPERT ADVISORY' : 'KẾT NỐI CHUYÊN GIA CITYHOUSE'}</span>
            </div>
            <h3
              id="popup-consultation-title"
              className="font-serif text-lg sm:text-xl font-bold text-white mt-1 leading-snug"
            >
              {isEN ? 'Schedule Property Advisory' : 'Đặt Lịch Tư Vấn và Đánh Giá'}
            </h3>
            <p className="text-[11px] text-white/75 mt-0.5 leading-normal">
              {isEN ? 'On-site survey and cash-flow report within 24 hours' : 'Khảo sát hiện trạng và báo cáo dòng tiền trong 24 giờ'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-3 mt-0.5"
            aria-label={isEN ? "Close popup" : "Đóng popup"}
          >
            <LuxuryIcon name="x" size={14} strokeWidth={1.5} />
          </button>
        </div>

        {/* ── Popup Content Body ── */}
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain space-y-3.5 text-xs">
          {sent ? (
            /* Success State */
            <div role="status" aria-live="polite" className="py-6 px-2 text-center space-y-3">
              <LuxurySuccessMedallion />
              <h4 className="font-serif text-lg font-bold text-[#101C42]">
                {t('form.successTitle', 'GỬI YÊU CẦU THÀNH CÔNG!')}
              </h4>
              <p className="text-xs text-[#101C42]/75 leading-relaxed max-w-xs mx-auto">
                {isEN ? (
                  <>Thank you, <strong>{formData.fullName}</strong>. CityHouse specialists will contact you directly via <strong>{formData.phone}</strong> within 24 business hours.</>
                ) : (
                  <>Cảm ơn Quý khách <strong>{formData.fullName}</strong>. Chuyên gia CityHouse More đã tiếp nhận và sẽ trực tiếp liên hệ qua số <strong>{formData.phone}</strong> trong vòng 24 giờ làm việc.</>
                )}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-6 py-2.5 bg-[#101C42] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#1A2C6B] transition-colors cursor-pointer shadow"
                >
                  {isEN ? 'DONE & CLOSE' : 'HOÀN TẤT VÀ ĐÓNG'}
                </button>
              </div>
            </div>
          ) : (
            /* Main Input Form */
            <form method="POST" action="/api/v1/contact" noValidate onSubmit={handleSubmit} className="flex flex-col gap-3 font-sans">
              {/* Modern Luxury Benefit Badge */}
              <FormPrivilegeBanner variant="compact" />

              {submitError && (
                <div role="alert" className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[11px] text-red-800 font-medium">
                  {submitError}
                </div>
              )}

              {/* Field 1: Họ và tên */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="quickModalFullName" className="text-[11px] font-bold text-[#101C42] uppercase tracking-[0.14em]">
                  {isEN ? 'Your Full Name' : 'Họ và tên của bạn'} <span className="text-[#966453]">*</span>
                </label>
                <input
                  id="quickModalFullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'quickModalFullName-error' : undefined}
                  placeholder={isEN ? "e.g. Johnathan Miller" : "Ví dụ: Nguyễn Văn An"}
                  className={`w-full px-3.5 py-2.5 bg-[#FCFBF9] border rounded-xl text-xs text-[#101C42] placeholder:text-[#101C42]/45 focus:outline-none focus:bg-white focus:ring-1 transition-all ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600'
                      : 'border-[#101C42]/15 focus:border-[#101C42] focus:ring-[#101C42]'
                  }`}
                  value={formData.fullName}
                  onChange={(e) => {
                    setFormData({ ...formData, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: '' });
                  }}
                />
                {errors.fullName && (
                  <p id="quickModalFullName-error" role="alert" className="text-[11px] text-red-700 font-medium">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Field 2: Số điện thoại */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="quickModalPhone" className="text-[11px] font-bold text-[#101C42] uppercase tracking-[0.14em]">
                  {isEN ? 'Contact Phone Number' : 'Số điện thoại liên hệ'} <span className="text-[#966453]">*</span>
                </label>
                <input
                  id="quickModalPhone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'quickModalPhone-error' : undefined}
                  placeholder={isEN ? "e.g. +84 912 345 678" : "Ví dụ: 0912 345 678"}
                  className={`w-full px-3.5 py-2.5 bg-[#FCFBF9] border rounded-xl text-xs text-[#101C42] placeholder:text-[#101C42]/45 focus:outline-none focus:bg-white focus:ring-1 transition-all ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600'
                      : 'border-[#101C42]/15 focus:border-[#101C42] focus:ring-[#101C42]'
                  }`}
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: '' });
                  }}
                />
                {errors.phone && (
                  <p id="quickModalPhone-error" role="alert" className="text-[11px] text-red-700 font-medium">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Field 3: Loại tài sản */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="quickModalPropertyType" className="text-[11px] font-bold text-[#101C42] uppercase tracking-[0.14em]">
                  {isEN ? 'Property Type' : 'Loại tài sản của bạn'}
                </label>
                <select
                  id="quickModalPropertyType"
                  name="propertyType"
                  className="w-full px-3.5 py-2.5 bg-[#FCFBF9] border border-[#101C42]/15 rounded-xl text-xs text-[#101C42] focus:outline-none focus:bg-white focus:border-[#101C42] focus:ring-1 focus:ring-[#101C42] cursor-pointer transition-all"
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                >
                  <option value="apartment">{t('form.propertyTypes.apartment', 'Căn hộ dịch vụ (Serviced Apartment)')}</option>
                  <option value="hotel">{t('form.propertyTypes.hotel', 'Khách sạn Boutique / Nhà nghỉ (Hotel)')}</option>
                  <option value="office">{t('form.propertyTypes.office', 'Tòa nhà văn phòng Mini (Office)')}</option>
                  <option value="land">{t('form.propertyTypes.land', 'Đất nền / Nhà phố cần cải tạo (Land / Renovation)')}</option>
                  <option value="other">{t('form.propertyTypes.other', 'Loại hình tài sản khác (Other Property)')}</option>
                </select>
              </div>

              {/* Field 4: Nhu cầu quan tâm chính */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-[#101C42] uppercase tracking-[0.14em]">
                  {isEN ? 'Primary Advisory Need' : 'Nhu cầu quan tâm chính'}
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'evaluate', label: isEN ? 'Asset Evaluation' : 'Đánh giá tài sản' },
                    { id: 'renovate', label: isEN ? 'Repositioning' : 'Tái định vị' },
                    { id: 'operate', label: isEN ? 'Hospitality Mgmt' : 'Ủy thác vận hành' },
                    { id: 'lease', label: isEN ? 'Master Lease' : 'Thuê khoán trọn gói' },
                  ].map((item) => {
                    const isSelected = formData.interest === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setFormData({ ...formData, interest: item.id })}
                        className={`flex items-center gap-1.5 p-2.5 rounded-xl border text-[11px] cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#101C42] border-[#101C42] text-white font-semibold shadow-xs'
                            : 'bg-[#F4EFEA]/60 border-[#101C42]/12 text-[#101C42]/75 hover:bg-white'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? 'border-[#C79A3B] bg-[#C79A3B]'
                              : 'border-[#101C42]/30 bg-transparent'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 5: Optional Collapsible */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowOptional(!showOptional)}
                  className="text-[11px] text-[#101C42]/70 hover:text-[#B9887B] flex items-center gap-1 font-sans cursor-pointer py-1 transition-colors"
                >
                  <span>{showOptional ? (isEN ? '− Collapse extra details' : '− Thu gọn thông tin thêm') : (isEN ? '+ Add Email or notes (Optional)' : '+ Thêm Email hoặc ghi chú (Tùy chọn)')}</span>
                  <LuxuryIcon name="chevronDown" size={12} strokeWidth={1.4} className={`transform transition-transform ${showOptional ? 'rotate-180' : ''}`} />
                </button>

                {showOptional && (
                  <div className="mt-2 flex flex-col gap-2 p-3 bg-[#F4EFEA]/50 border border-[#101C42]/10 rounded-xl animate-fadeIn">
                    <label htmlFor="quickModalEmail" className="sr-only">
                      {isEN ? 'Email for PDF report (Optional)' : 'Email nhận báo cáo (Tùy chọn)'}
                    </label>
                    <input
                      id="quickModalEmail"
                      name="email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'quickModalEmail-error' : undefined}
                      placeholder={isEN ? "Email for PDF report (Optional)" : "Email nhận báo cáo (Tùy chọn)"}
                      className="w-full px-3 py-2 bg-white border border-[#101C42]/15 rounded-xl text-xs text-[#101C42] placeholder:text-[#101C42]/45 focus:outline-none focus:border-[#101C42] focus:ring-1 focus:ring-[#101C42] transition-all"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                    />
                    {errors.email && (
                      <p id="quickModalEmail-error" role="alert" className="text-[11px] text-red-700 font-medium">
                        {errors.email}
                      </p>
                    )}
                    <label htmlFor="quickModalNote" className="sr-only">
                      {isEN ? 'Property notes' : 'Ghi chú tài sản'}
                    </label>
                    <textarea
                      id="quickModalNote"
                      name="note"
                      rows={2}
                      placeholder={isEN ? "Property notes, location, current units..." : "Ghi chú thêm về quy mô, vị trí tòa nhà..."}
                      className="w-full px-3 py-2 bg-white border border-[#101C42]/15 rounded-xl text-xs text-[#101C42] placeholder:text-[#101C42]/45 focus:outline-none focus:border-[#101C42] focus:ring-1 focus:ring-[#101C42] resize-none transition-all"
                      value={formData.note}
                      onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    />
                  </div>
                )}
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-4 text-center text-xs font-bold uppercase tracking-[0.14em] rounded-full transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg text-white mt-1 bg-[#101C42] hover:bg-[#1A2C6B] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                <span>{submitting ? (isEN ? 'SENDING...' : 'ĐANG GỬI...') : (isEN ? 'CONFIRM REQUEST (FREE)' : 'XÁC NHẬN GỬI YÊU CẦU (MIỄN PHÍ)')}</span>
                <span className="text-[#C79A3B] group-hover:translate-x-0.5 transition-transform">→</span>
              </button>

              {/* Micro Footer Notice */}
              <div className="pt-1 flex items-center justify-between text-[10.5px] text-[#101C42]/60 font-sans">
                <span>{isEN ? '24/7 Hotline:' : 'Hotline 24/7:'} <a href="tel:0878253545" className="text-[#101C42] font-bold hover:underline">0878 253 545</a></span>
                <span className="flex items-center gap-1.5"><LuxuryIcon name="shieldCheck" size={13} strokeWidth={1.5} className="text-[#B9887B]" /> {isEN ? '100% Confidential' : 'Bảo mật 100%'}</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
