import React, { useState } from 'react';
import LuxuryIcon, { LuxuryCheckBadge, LuxuryPrivilegeBadge, LuxurySuccessMedallion } from './common/LuxuryIcon.jsx';
import FormPrivilegeBanner from './common/FormPrivilegeBanner.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import {
  INITIAL_CONTACT_FORM,
  getPropertyTypeOptions,
  getInterestOptions,
  validateContactFields,
  submitContactLead,
} from '../utils/contactApi.js';

export default function ContactForm({
  title,
  subtitle,
  submitLabel,
  bannerVariant = 'detailed',
}) {
  const { isEN } = useLanguage();
  const effectiveSubmitLabel =
    submitLabel ||
    (isEN ? 'GET PRELIMINARY ASSET EVALUATION' : 'NHẬN ĐÁNH GIÁ SƠ BỘ TÀI SẢN');
  const propertyTypeOptions = getPropertyTypeOptions(isEN);
  const interestOptions = getInterestOptions(isEN);

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({ ...INITIAL_CONTACT_FORM });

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
            ? 'Unable to send your request right now. Please try again or call our hotline.'
            : 'Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc gọi hotline 0878 253 545.')
      );
      return;
    }

    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" aria-live="polite" className="p-8 text-center bg-white rounded-2xl border border-[#0F1A41]/10 shadow-lg font-sans">
        <LuxurySuccessMedallion />
        <h3 className="font-serif text-2xl font-bold text-[#0F1A41] mb-3 leading-snug">
          {isEN ? 'REQUEST RECEIVED SUCCESSFULLY' : 'ĐÃ TIẾP NHẬN YÊU CẦU THÀNH CÔNG'}
        </h3>
        <p className="text-sm text-[#0F1A41]/75 max-w-md mx-auto leading-relaxed mb-6 font-normal">
          {isEN ? (
            <>Thank you, <strong>{formData.fullName}</strong>. A CityHouse More asset management specialist will contact you via <strong>{formData.phone}</strong> within <strong>24 business hours</strong> to deliver your preliminary analysis.</>
          ) : (
            <>Cảm ơn Quý khách <strong>{formData.fullName}</strong>. Chuyên gia quản lý tài sản CityHouse More đã nhận được thông tin và sẽ trực tiếp liên hệ qua số điện thoại <strong>{formData.phone}</strong> trong vòng <strong>24 giờ làm việc</strong> để gửi báo cáo phân tích sơ bộ.</>
          )}
        </p>

        <div className="relative overflow-hidden p-4 bg-gradient-to-br from-[#FFFEFB] via-[#F4EFEA] to-[#E9E1D2]/60 rounded-xl border border-[#B9887B]/35 text-xs text-[#0F1A41]/85 max-w-sm mx-auto mb-6 shadow-xs">
          <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B9887B]/70 to-transparent pointer-events-none" />
          <div className="font-sans text-[10.5px] font-bold text-[#8A5A3D] uppercase tracking-[0.18em] mb-1 flex items-center justify-center gap-1.5">
            <LuxuryIcon name="shieldCheck" size={13} className="text-[#8A5A3D]" />
            <span>{isEN ? 'PRIVATE WEALTH COMMITMENT' : 'CAM KẾT DỊCH VỤ GIA SẢN'}</span>
          </div>
          {isEN
            ? '100% asset dossier confidentiality under private wealth management standards.'
            : 'Bảo mật thông tin hồ sơ tài sản 100% theo tiêu chuẩn quản lý gia sản tư nhân.'}
        </div>

        <button
          className="px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white bg-[#0F1A41] hover:bg-[#1C2D6B] rounded-full cursor-pointer transition-all shadow hover:shadow-md"
          onClick={() => {
            setSent(false);
            setShowOptional(false);
            setErrors({});
            setSubmitError('');
            setFormData({ ...INITIAL_CONTACT_FORM });
          }}
        >
          {isEN ? 'SUBMIT ANOTHER PROPERTY REQUEST' : 'GỬI THÊM YÊU CẦU CHO TÀI SẢN KHÁC'}
        </button>
      </div>
    );
  }

  return (
    <form
      method="POST"
      action="/api/v1/contact"
      noValidate
      className="b2b-form flex flex-col gap-3 sm:gap-3.5 font-sans text-[#0F1A41]"
      onSubmit={handleSubmit}
    >
      {/* Optional Form Header when passed by parent */}
      {(title || subtitle) && (
        <div className="mb-1">
          {title && (
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] leading-snug">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-[#0F1A41]/75 leading-relaxed mt-1.5">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Modern Luxury Privilege Card: What the property owner receives */}
      <FormPrivilegeBanner variant={bannerVariant} />

      {submitError && (
        <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
          {submitError}
        </div>
      )}

      {/* Field 1 & 2: Họ tên & Số điện thoại (2-col on sm+) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="formFullName" className="text-[10.5px] font-sans font-bold uppercase tracking-[0.12em] text-[#0F1A41]">
            {isEN ? 'Your Full Name' : 'Họ và tên'} <span className="text-[#8A5A3D]">*</span>
          </label>
          <input
            id="formFullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'formFullName-error' : 'formFullName-hint'}
            placeholder={isEN ? "e.g. Johnathan Miller" : "Ví dụ: Nguyễn Văn An"}
            className={`w-full px-3.5 py-2.5 bg-[#FFFEFB] border rounded-xl text-xs sm:text-[13px] text-[#0F1A41] placeholder:text-[#0F1A41]/40 focus:outline-none focus:bg-white focus:ring-1 transition-all duration-200 ${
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
          <span id="formFullName-hint" className="sr-only">
            {isEN ? 'Enter your full name for advisory contact.' : 'Nhập họ và tên để chuyên gia liên hệ tư vấn.'}
          </span>
          {errors.fullName && (
            <p id="formFullName-error" role="alert" className="text-[11px] text-red-700 font-medium">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="formPhone" className="text-[10.5px] font-sans font-bold uppercase tracking-[0.12em] text-[#0F1A41]">
            {isEN ? 'Phone Number' : 'Số điện thoại'} <span className="text-[#8A5A3D]">*</span>
          </label>
          <input
            id="formPhone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'formPhone-error' : 'formPhone-hint'}
            placeholder={isEN ? "e.g. +84 912 345 678" : "Ví dụ: 0912 345 678"}
            className={`w-full px-3.5 py-2.5 bg-[#FFFEFB] border rounded-xl text-xs sm:text-[13px] text-[#0F1A41] placeholder:text-[#0F1A41]/40 focus:outline-none focus:bg-white focus:ring-1 transition-all duration-200 ${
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
          <span id="formPhone-hint" className="sr-only">
            {isEN ? 'Enter a valid phone number.' : 'Nhập số điện thoại hợp lệ.'}
          </span>
          {errors.phone && (
            <p id="formPhone-error" role="alert" className="text-[11px] text-red-700 font-medium">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Field 3: Loại tài sản (Dropdown) */}
      <div className="flex flex-col gap-1">
        <label htmlFor="formPropertyType" className="text-[10.5px] font-sans font-bold uppercase tracking-[0.12em] text-[#0F1A41]">
          {isEN ? 'Property Type' : 'Loại tài sản của bạn'}
        </label>
        <div className="relative">
          <select
            id="formPropertyType"
            name="propertyType"
            className="w-full px-3.5 py-2.5 bg-[#FFFEFB] border border-[#0F1A41]/12 rounded-xl text-xs sm:text-[13px] text-[#0F1A41] focus:outline-none focus:bg-white focus:border-[#B9887B] focus:ring-1 focus:ring-[#B9887B]/40 cursor-pointer transition-all duration-200 appearance-none pr-10"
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

      {/* Field 4: Nhu cầu quan tâm chính (Compact 2x2 Grid) */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[10.5px] font-sans font-bold uppercase tracking-[0.12em] text-[#0F1A41]">
          {isEN ? 'Primary Advisory Need' : 'Nhu cầu quan tâm chính'}
        </label>
        <div
          role="radiogroup"
          aria-label={isEN ? 'Primary Advisory Need' : 'Nhu cầu quan tâm chính'}
          className="grid grid-cols-2 gap-2"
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
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-[11px] sm:text-xs text-left cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-[#B9887B] bg-white text-[#0F1A41] font-semibold ring-1 ring-[#B9887B]/25 shadow-2xs'
                    : 'border-[#0F1A41]/12 bg-[#FFFEFB] hover:bg-white hover:border-[#B9887B]/45 text-[#0F1A41]/85 font-normal'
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
                <span className="leading-snug line-clamp-2">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Fields Toggle (Email và Note) */}
      <div>
        <button
          type="button"
          onClick={() => setShowOptional(!showOptional)}
          className="inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold text-[#0F1A41]/75 hover:text-[#8A5A3D] transition-colors cursor-pointer py-1"
        >
          <span>{showOptional ? (isEN ? '− Collapse additional details' : '− Thu gọn thông tin bổ sung') : (isEN ? '+ Add Email & property notes (Optional)' : '+ Thêm Email hoặc thông tin chi tiết (Tùy chọn)')}</span>
          <LuxuryIcon name="chevronDown" size={13} strokeWidth={1.4} className={`transform transition-transform ${showOptional ? 'rotate-180' : ''}`} />
        </button>

        {showOptional && (
          <div className="mt-2.5 flex flex-col gap-3 p-4 bg-[#F4EFEA]/60 border border-[#0F1A41]/10 rounded-xl animate-fadeIn">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="formEmail" className="text-[10.5px] font-sans font-bold uppercase tracking-wider text-[#0F1A41]/75">
                {isEN ? 'Email for PDF Report (Optional)' : 'Email nhận báo cáo (Tùy chọn)'}
              </label>
              <input
                id="formEmail"
                name="email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'formEmail-error' : undefined}
                placeholder="name@gmail.com"
                className="w-full px-3.5 py-2.5 bg-[#FFFEFB] border border-[#0F1A41]/12 rounded-xl text-xs text-[#0F1A41] placeholder:text-[#0F1A41]/40 focus:outline-none focus:bg-white focus:border-[#B9887B] focus:ring-1 focus:ring-[#B9887B]/40 transition-all"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
              />
              {errors.email && (
                <p id="formEmail-error" role="alert" className="text-[11px] text-red-700 font-medium">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="formNote" className="text-[10.5px] font-sans font-bold uppercase tracking-wider text-[#0F1A41]/75">
                {isEN ? 'Property Notes (Location, current occupancy, scale...)' : 'Ghi chú về vị trí hoặc quy mô tài sản (Tùy chọn)'}
              </label>
              <textarea
                id="formNote"
                name="note"
                rows={2}
                placeholder={isEN ? "e.g. 35-room building in District 3, currently looking for full operations partner..." : "Ví dụ: Tòa nhà 30 phòng tại Quận 3, hiện đang trống 10 phòng..."}
                className="w-full px-3.5 py-2.5 bg-[#FFFEFB] border border-[#0F1A41]/12 rounded-xl text-xs text-[#0F1A41] placeholder:text-[#0F1A41]/40 focus:outline-none focus:bg-white focus:border-[#B9887B] focus:ring-1 focus:ring-[#B9887B]/40 resize-none transition-all"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              />
            </div>
          </div>
        )}
      </div>

      {/* Security & Response Guarantee */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#0F1A41]/65 pt-1 font-sans">
        <span className="inline-flex items-center gap-1.5">
          <LuxuryIcon name="shieldCheck" size={14} strokeWidth={1.5} className="text-[#8A5A3D] shrink-0" />
          <span>{isEN ? '100% Asset Data Confidentiality' : 'Bảo mật dữ liệu tài sản 100%'}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <LuxuryIcon name="clock" size={13} strokeWidth={1.4} className="text-[#8A5A3D] shrink-0" />
          <span>{isEN ? <>Specialist response within <strong>24 hours</strong></> : <>Phản hồi chuyên gia trong <strong>24 giờ</strong></>}</span>
        </span>
      </div>

      {/* High-visibility Action CTA Button */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3.5 px-6 text-center text-xs font-bold uppercase tracking-[0.16em] rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-[#0F1A41] hover:bg-[#192960] disabled:opacity-60 disabled:cursor-not-allowed text-white mt-1 font-sans group"
      >
        <span>{submitting ? (isEN ? 'SENDING...' : 'ĐANG GỬI...') : effectiveSubmitLabel}</span>
        <LuxuryIcon name="arrowUpRight" size={15} strokeWidth={1.5} className="text-[#B9887B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </button>
    </form>
  );
}
