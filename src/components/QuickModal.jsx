import React, { useState, useEffect } from 'react';
import LuxuryIcon, { LuxuryPrivilegeBadge, LuxurySuccessMedallion } from './common/LuxuryIcon.jsx';
import FormPrivilegeBanner from './common/FormPrivilegeBanner.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import {
  INITIAL_CONTACT_FORM,
  getPropertyTypeOptions,
  getInterestOptions,
  validateContactFields,
  submitContactLead,
} from '../utils/contactApi.js';

export default function QuickModal({ isOpen, onClose }) {
  const { isEN } = useLanguage();
  const propertyTypeOptions = getPropertyTypeOptions(isEN);
  const interestOptions = getInterestOptions(isEN, { compact: true });
  const [formData, setFormData] = useState({ ...INITIAL_CONTACT_FORM });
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
    setShowOptional(false);
    setErrors({});
    setSubmitError('');
    setFormData({ ...INITIAL_CONTACT_FORM });
    onClose();
  };

  return (
    <>
      {/* ── 1. Subtle, Lightweight Backdrop ── */}
      <div
        className="fixed inset-0 z-[60] bg-[#0F1A41]/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── 2. Floating Popup Form ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-consultation-title"
        className="fixed z-[70] bottom-0 left-0 right-0 md:bottom-6 md:right-6 md:left-auto md:w-[410px] md:max-w-[calc(100vw-32px)] max-h-[92dvh] md:max-h-[calc(100dvh-48px)] bg-[#F4EFEA] text-[#0F1A41] rounded-t-2xl md:rounded-2xl shadow-[0_20px_60px_-15px_rgba(15,26,65,0.45)] border border-[#0F1A41]/15 flex flex-col overflow-hidden animate-popup font-sans"
      >
        {/* Mobile Pull Handle Indicator */}
        <div className="w-10 h-1 bg-[#0F1A41]/20 rounded-full mx-auto my-2 md:hidden" />

        {/* ── Popup Header (Deep Navy Luxury Bar) ── */}
        <div className="bg-gradient-to-r from-[#0F1A41] via-[#152354] to-[#0F1A41] text-white px-5 py-4 flex items-start justify-between relative border-b border-[#B9887B]/35 shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-sans text-[#B9887B] font-bold uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
              <span>{isEN ? 'CITYHOUSE EXPERT ADVISORY' : 'KẾT NỐI CHUYÊN GIA CITYHOUSE'}</span>
            </div>
            <h3
              id="popup-consultation-title"
              className="font-serif text-lg sm:text-xl font-bold text-white mt-1 leading-snug"
            >
              {isEN ? 'Schedule Property Advisory' : 'Đặt Lịch Tư Vấn và Đánh Giá'}
            </h3>
            <p className="text-[11px] text-[#F4EFEA]/80 mt-0.5 leading-normal">
              {isEN ? 'On-site survey and cash-flow report within 24 hours' : 'Khảo sát hiện trạng và báo cáo dòng tiền trong 24 giờ'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#B9887B] border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-3 mt-0.5"
            aria-label={isEN ? "Close popup" : "Đóng popup"}
          >
            <LuxuryIcon name="x" size={14} strokeWidth={1.5} />
          </button>
        </div>

        {/* ── Popup Content Body ── */}
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain space-y-3.5 text-xs">
          {sent ? (
            /* Success State */
            <div role="status" aria-live="polite" className="py-6 px-4 text-center space-y-3 bg-[#FFFEFB] rounded-xl border border-[#0F1A41]/10">
              <LuxurySuccessMedallion />
              <h4 className="font-serif text-lg font-bold text-[#0F1A41]">
                {isEN ? 'REQUEST SUBMITTED SUCCESSFULLY!' : 'GỬI YÊU CẦU THÀNH CÔNG!'}
              </h4>
              <p className="text-xs text-[#0F1A41]/75 leading-relaxed max-w-xs mx-auto">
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
                  className="px-6 py-2.5 bg-[#0F1A41] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#1C2D6B] transition-colors cursor-pointer shadow"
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
                <label htmlFor="quickModalFullName" className="text-[11px] font-bold text-[#0F1A41] uppercase tracking-[0.14em]">
                  {isEN ? 'Your Full Name' : 'Họ và tên của bạn'} <span className="text-[#8A5A3D]">*</span>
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
                  className={`w-full px-3.5 py-2.5 bg-[#FFFEFB] border rounded-xl text-xs text-[#0F1A41] placeholder:text-[#0F1A41]/40 focus:outline-none focus:bg-white focus:ring-1 transition-all ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600'
                      : 'border-[#0F1A41]/12 focus:border-[#B9887B] focus:ring-[#B9887B]/40'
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
                <label htmlFor="quickModalPhone" className="text-[11px] font-bold text-[#0F1A41] uppercase tracking-[0.14em]">
                  {isEN ? 'Contact Phone Number' : 'Số điện thoại liên hệ'} <span className="text-[#8A5A3D]">*</span>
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
                  className={`w-full px-3.5 py-2.5 bg-[#FFFEFB] border rounded-xl text-xs text-[#0F1A41] placeholder:text-[#0F1A41]/40 focus:outline-none focus:bg-white focus:ring-1 transition-all ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600'
                      : 'border-[#0F1A41]/12 focus:border-[#B9887B] focus:ring-[#B9887B]/40'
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
                <label htmlFor="quickModalPropertyType" className="text-[11px] font-bold text-[#0F1A41] uppercase tracking-[0.14em]">
                  {isEN ? 'Property Type' : 'Loại tài sản của bạn'}
                </label>
                <div className="relative">
                  <select
                    id="quickModalPropertyType"
                    name="propertyType"
                    className="w-full px-3.5 py-2.5 bg-[#FFFEFB] border border-[#0F1A41]/12 rounded-xl text-xs text-[#0F1A41] focus:outline-none focus:bg-white focus:border-[#B9887B] focus:ring-1 focus:ring-[#B9887B]/40 cursor-pointer transition-all appearance-none pr-10"
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  >
                    {propertyTypeOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <LuxuryIcon name="chevronDown" size={14} strokeWidth={1.4} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0F1A41]/50 pointer-events-none" />
                </div>
              </div>

              {/* Field 4: Nhu cầu quan tâm chính */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-[#0F1A41] uppercase tracking-[0.14em]">
                  {isEN ? 'Primary Advisory Need' : 'Nhu cầu quan tâm chính'}
                </label>
                <div
                  role="radiogroup"
                  aria-label={isEN ? 'Primary Advisory Need' : 'Nhu cầu quan tâm chính'}
                  className="grid grid-cols-2 gap-1.5"
                >
                  {interestOptions.map((item) => {
                    const isSelected = formData.interest === item.id;
                    return (
                      <button
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        key={item.id}
                        onClick={() => setFormData({ ...formData, interest: item.id })}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-[11px] text-left cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#FFFEFB] border-[#B9887B] text-[#0F1A41] font-semibold ring-1 ring-[#B9887B]/25 shadow-2xs'
                            : 'bg-[#FFFEFB]/75 border-[#0F1A41]/12 text-[#0F1A41]/80 hover:bg-[#FFFEFB] hover:border-[#B9887B]/45'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                            isSelected
                              ? 'border-[#B9887B] bg-[#B9887B] text-white'
                              : 'border-[#0F1A41]/25 bg-white text-transparent'
                          }`}
                        >
                          {isSelected && <LuxuryIcon name="check" size={10} strokeWidth={2.5} />}
                        </span>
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
                  className="text-[11px] text-[#0F1A41]/75 hover:text-[#8A5A3D] flex items-center gap-1 font-sans font-medium cursor-pointer py-1 transition-colors"
                >
                  <span>{showOptional ? (isEN ? '− Collapse extra details' : '− Thu gọn thông tin thêm') : (isEN ? '+ Add Email or notes (Optional)' : '+ Thêm Email hoặc ghi chú (Tùy chọn)')}</span>
                  <LuxuryIcon name="chevronDown" size={12} strokeWidth={1.4} className={`transform transition-transform ${showOptional ? 'rotate-180' : ''}`} />
                </button>

                {showOptional && (
                  <div className="mt-2 flex flex-col gap-2 p-3 bg-[#FFFEFB]/80 border border-[#0F1A41]/10 rounded-xl animate-fadeIn">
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
                      className="w-full px-3 py-2 bg-[#FFFEFB] border border-[#0F1A41]/12 rounded-xl text-xs text-[#0F1A41] placeholder:text-[#0F1A41]/40 focus:outline-none focus:bg-white focus:border-[#B9887B] focus:ring-1 focus:ring-[#B9887B]/40 transition-all"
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
                      className="w-full px-3 py-2 bg-[#FFFEFB] border border-[#0F1A41]/12 rounded-xl text-xs text-[#0F1A41] placeholder:text-[#0F1A41]/40 focus:outline-none focus:bg-white focus:border-[#B9887B] focus:ring-1 focus:ring-[#B9887B]/40 resize-none transition-all"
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
                className="w-full py-3.5 px-4 text-center text-xs font-bold uppercase tracking-[0.14em] rounded-full transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg text-white mt-1 bg-[#0F1A41] hover:bg-[#1C2D6B] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                <span>{submitting ? (isEN ? 'SENDING...' : 'ĐANG GỬI...') : (isEN ? 'CONFIRM REQUEST (FREE)' : 'XÁC NHẬN GỬI YÊU CẦU (MIỄN PHÍ)')}</span>
                <LuxuryIcon name="arrowUpRight" size={15} strokeWidth={1.5} className="text-[#B9887B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              {/* Micro Footer Notice */}
              <div className="pt-2 border-t border-[#0F1A41]/10 flex items-center justify-between text-[10.5px] text-[#0F1A41]/65 font-sans">
                <span>{isEN ? '24/7 Hotline:' : 'Hotline 24/7:'} <a href="tel:0878253545" className="text-[#0F1A41] font-bold hover:text-[#8A5A3D] transition-colors">0878 253 545</a></span>
                <span className="flex items-center gap-1.5"><LuxuryIcon name="shieldCheck" size={13} strokeWidth={1.5} className="text-[#8A5A3D]" /> {isEN ? '100% Confidential' : 'Bảo mật 100%'}</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
