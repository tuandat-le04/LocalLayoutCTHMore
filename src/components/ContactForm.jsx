import React, { useState } from 'react';
import LuxuryIcon, { LuxuryCheckBadge, LuxuryPrivilegeBadge, LuxurySuccessMedallion } from './common/LuxuryIcon.jsx';
import FormPrivilegeBanner from './common/FormPrivilegeBanner.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { validateContactFields, submitContactLead } from '../utils/contactApi.js';

export default function ContactForm({
  title,
  subtitle,
  submitLabel
}) {
  const { t, isEN } = useLanguage();
  const effectiveTitle = title || t('form.title', 'ĐĂNG KÝ NHẬN ĐÁNH GIÁ TÀI SẢN');
  const effectiveSubtitle = subtitle || t('form.subtitle', 'Điền thông tin cơ bản để Chuyên gia CityHouseMore gửi báo cáo phân tích tiềm năng và đề xuất giải pháp.');
  const effectiveSubmitLabel = submitLabel || t('form.submit', 'NHẬN ĐÁNH GIÁ SƠ BỘ TÀI SẢN');

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    propertyType: 'apartment',
    interest: 'evaluate', // evaluate | renovate | operate | lease
    email: '',
    note: ''
  });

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
        <h3 className="font-serif text-2xl font-bold text-[#101C42] mb-3 leading-snug">
          {t('form.successTitle', 'ĐÃ TIẾP NHẬN YÊU CẦU THÀNH CÔNG')}
        </h3>
        <p className="text-xs sm:text-sm text-[#101C42]/75 max-w-md mx-auto leading-relaxed mb-6 font-normal">
          {isEN ? (
            <>Thank you, <strong>{formData.fullName}</strong>. A CityHouseMore asset management specialist will contact you via <strong>{formData.phone}</strong> within <strong>24 business hours</strong> to deliver your preliminary analysis.</>
          ) : (
            <>Cảm ơn Quý khách <strong>{formData.fullName}</strong>. Chuyên gia quản lý tài sản CityHouseMore đã nhận được thông tin và sẽ trực tiếp liên hệ qua số điện thoại <strong>{formData.phone}</strong> trong vòng <strong>24 giờ làm việc</strong> để gửi báo cáo phân tích sơ bộ.</>
          )}
        </p>

        <div className="relative overflow-hidden p-4 bg-gradient-to-br from-[#FDFBF9] via-[#FAF5EE] to-[#F1E8DD] rounded-xl border border-[#B9887B]/35 text-xs text-[#101C42]/85 max-w-sm mx-auto mb-6 shadow-xs">
          <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B9887B]/70 to-transparent pointer-events-none" />
          <div className="font-sans text-[10.5px] font-bold text-[#966453] uppercase tracking-[0.18em] mb-1 flex items-center justify-center gap-1.5">
            <LuxuryIcon name="shieldCheck" size={13} className="text-[#966453]" />
            <span>{t('form.privilegeBadge', 'CAM KẾT DỊCH VỤ GIA SẢN')}</span>
          </div>
          {t('form.privilege', 'Bảo mật thông tin hồ sơ tài sản 100% theo tiêu chuẩn quản lý gia sản tư nhân.')}
        </div>

        <button
          className="px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white bg-[#101C42] hover:bg-[#1A2C6B] rounded-full cursor-pointer transition-all shadow hover:shadow-md"
          onClick={() => {
            setSent(false);
            setFormData({
              fullName: '',
              phone: '',
              propertyType: 'apartment',
              interest: 'evaluate',
              email: '',
              note: ''
            });
          }}
        >
          {t('form.sendAnother', 'GỬI THÊM YÊU CẦU CHO TÀI SẢN KHÁC')}
        </button>
      </div>
    );
  }

  return (
    <form
      method="POST"
      action="/api/v1/contact"
      noValidate
      className="b2b-form flex flex-col gap-5 font-sans text-[#101C42]"
      onSubmit={handleSubmit}
    >
      {/* Modern Luxury Privilege Card: What the property owner receives */}
      <FormPrivilegeBanner variant="detailed" />

      {submitError && (
        <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
          {submitError}
        </div>
      )}

      {/* Field 1: Họ và tên (Bắt buộc) */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="formFullName" className="text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-[#101C42]">
          {isEN ? 'Your Full Name' : 'Họ và tên của bạn'} <span className="text-[#966453]">*</span>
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
          className={`w-full px-4 py-3 bg-[#FCFBF9] border rounded-xl text-xs sm:text-sm text-[#101C42] placeholder:text-[#101C42]/45 focus:outline-none focus:bg-white focus:ring-1 transition-all duration-200 ${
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
        <span id="formFullName-hint" className="sr-only">
          {isEN ? 'Enter your full name for advisory contact.' : 'Nhập họ và tên để chuyên gia liên hệ tư vấn.'}
        </span>
        {errors.fullName && (
          <p id="formFullName-error" role="alert" className="text-[11px] text-red-700 font-medium">
            {errors.fullName}
          </p>
        )}
      </div>

      {/* Field 2: Số điện thoại (Bắt buộc) */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="formPhone" className="text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-[#101C42]">
          {isEN ? 'Contact Phone Number' : 'Số điện thoại liên hệ'} <span className="text-[#966453]">*</span>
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
          className={`w-full px-4 py-3 bg-[#FCFBF9] border rounded-xl text-xs sm:text-sm text-[#101C42] placeholder:text-[#101C42]/45 focus:outline-none focus:bg-white focus:ring-1 transition-all duration-200 ${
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
        <span id="formPhone-hint" className="sr-only">
          {isEN ? 'Enter a valid phone number.' : 'Nhập số điện thoại hợp lệ.'}
        </span>
        {errors.phone && (
          <p id="formPhone-error" role="alert" className="text-[11px] text-red-700 font-medium">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Field 3: Loại tài sản (Dropdown) */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="formPropertyType" className="text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-[#101C42]">
          {isEN ? 'Property Type' : 'Loại tài sản của bạn'}
        </label>
        <div className="relative">
          <select
            id="formPropertyType"
            name="propertyType"
            className="w-full px-4 py-3 bg-[#FCFBF9] border border-[#101C42]/15 rounded-xl text-xs sm:text-sm text-[#101C42] focus:outline-none focus:bg-white focus:border-[#101C42] focus:ring-1 focus:ring-[#101C42] cursor-pointer transition-all duration-200 appearance-none pr-10"
            value={formData.propertyType}
            onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
          >
            <option value="apartment">{t('form.propertyTypes.apartment', 'Căn hộ dịch vụ (Serviced Apartment)')}</option>
            <option value="hotel">{t('form.propertyTypes.hotel', 'Khách sạn Boutique / Nhà nghỉ (Hotel)')}</option>
            <option value="office">{t('form.propertyTypes.office', 'Tòa nhà văn phòng Mini (Office)')}</option>
            <option value="land">{t('form.propertyTypes.land', 'Đất nền / Nhà phố cần cải tạo (Land / Renovation)')}</option>
            <option value="other">{t('form.propertyTypes.other', 'Loại hình tài sản khác (Other Property)')}</option>
          </select>
          <LuxuryIcon name="chevronDown" size={14} strokeWidth={1.4} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#101C42]/50 pointer-events-none" />
        </div>
      </div>

      {/* Field 4: Nhu cầu quan tâm chính (Selectable Luxury Tiles) */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-[#101C42]">
          {isEN ? 'Primary Advisory Need' : 'Nhu cầu quan tâm chính'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { id: 'evaluate', label: t('form.interests.evaluate', 'Đánh giá tiềm năng và tính toán bài toán đầu tư') },
            { id: 'renovate', label: t('form.interests.renovate', 'Cải tạo và nâng cấp định vị tòa nhà cũ') },
            { id: 'operate', label: t('form.interests.operate', 'Ủy thác quản lý vận hành và khai thác khách thuê') },
            { id: 'lease', label: t('form.interests.lease', 'Hợp tác cho thuê nguyên tòa dài hạn') },
          ].map((item) => {
            const isSelected = formData.interest === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setFormData({ ...formData, interest: item.id })}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs text-left cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#101C42] border-[#101C42] text-white shadow-sm font-semibold'
                    : 'bg-[#F4EFEA]/50 border-[#101C42]/12 text-[#101C42]/80 hover:bg-white hover:border-[#101C42]/30 font-medium'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isSelected
                      ? 'border-[#C79A3B] bg-[#C79A3B]'
                      : 'border-[#101C42]/25 bg-transparent'
                  }`}
                >
                  {isSelected && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                </span>
                <span className="leading-snug">{item.label}</span>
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
          className="inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold text-[#101C42]/70 hover:text-[#B9887B] transition-colors cursor-pointer py-1"
        >
          <span>{showOptional ? (isEN ? '− Collapse additional details' : '− Thu gọn thông tin bổ sung') : (isEN ? '+ Add Email & property notes (Optional)' : '+ Thêm Email hoặc thông tin chi tiết (Tùy chọn)')}</span>
          <LuxuryIcon name="chevronDown" size={13} strokeWidth={1.4} className={`transform transition-transform ${showOptional ? 'rotate-180' : ''}`} />
        </button>

        {showOptional && (
          <div className="mt-2.5 flex flex-col gap-3 p-4 bg-[#F4EFEA]/50 border border-[#101C42]/10 rounded-xl animate-fadeIn">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="formEmail" className="text-[10.5px] font-sans font-bold uppercase tracking-wider text-[#101C42]/70">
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
                className="w-full px-3.5 py-2.5 bg-white border border-[#101C42]/15 rounded-xl text-xs text-[#101C42] placeholder:text-[#101C42]/45 focus:outline-none focus:border-[#101C42] focus:ring-1 focus:ring-[#101C42] transition-all"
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
              <label htmlFor="formNote" className="text-[10.5px] font-sans font-bold uppercase tracking-wider text-[#101C42]/70">
                {isEN ? 'Property Notes (Location, current occupancy, scale...)' : 'Ghi chú về vị trí hoặc quy mô tài sản (Tùy chọn)'}
              </label>
              <textarea
                id="formNote"
                name="note"
                rows={2}
                placeholder={isEN ? "e.g. 35-room building in District 3, currently looking for full operations partner..." : "Ví dụ: Tòa nhà 30 phòng tại Quận 3, hiện đang trống 10 phòng..."}
                className="w-full px-3.5 py-2.5 bg-white border border-[#101C42]/15 rounded-xl text-xs text-[#101C42] placeholder:text-[#101C42]/45 focus:outline-none focus:border-[#101C42] focus:ring-1 focus:ring-[#101C42] resize-none transition-all"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              />
            </div>
          </div>
        )}
      </div>

      {/* Security & Response Guarantee */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#101C42]/70 pt-1 font-sans">
        <span className="inline-flex items-center gap-1.5">
          <LuxuryIcon name="shieldCheck" size={14} strokeWidth={1.5} className="text-[#B9887B] shrink-0" />
          <span>{isEN ? '100% Asset Data Confidentiality' : 'Bảo mật dữ liệu tài sản 100%'}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <LuxuryIcon name="clock" size={13} strokeWidth={1.4} className="text-[#C79A3B] shrink-0" />
          <span>{isEN ? <>Specialist response within <strong>24 hours</strong></> : <>Phản hồi chuyên gia trong <strong>24 giờ</strong></>}</span>
        </span>
      </div>

      {/* High-visibility Action CTA Button: Deep Midnight Navy with Gold Jewel Accent */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full py-4 px-6 text-center text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-[#101C42] hover:bg-[#1A2C6B] disabled:opacity-60 disabled:cursor-not-allowed text-white shadow-[0_8px_25px_rgba(16,28,66,0.22)] hover:shadow-[0_12px_30px_rgba(16,28,66,0.32)] hover:-translate-y-0.5 mt-2 font-sans group"
      >
        <span>{submitting ? (isEN ? 'SENDING...' : 'ĐANG GỬI...') : effectiveSubmitLabel}</span>
        <LuxuryIcon name="arrowUpRight" size={15} strokeWidth={1.5} className="text-[#C79A3B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </button>
    </form>
  );
}
