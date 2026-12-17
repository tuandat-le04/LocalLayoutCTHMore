import React from 'react';
import ContactForm from '../components/ContactForm.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteConfig.js';
import HeroBackground from '../components/HeroBackground.jsx';

export default function ContactPage() {
  const { isEN } = useLanguage();

  return (
    <div className="contact-page font-sans">
      {/* Hero */}
      <section className="inner-hero section-pad relative overflow-hidden font-sans">
        <HeroBackground variant="contact" />
        <div className="relative z-10">
        <p className="text-[11px] font-bold tracking-[0.25em] text-[#B9887B] uppercase mb-4 flex items-center gap-2 font-sans">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
          {isEN ? 'CONNECT WITH US — CITYHOUSE MORE' : 'KẾT NỐI VỚI CHÚNG TÔI — CITYHOUSE MORE'}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-white leading-[1.15] font-normal tracking-tight mb-5">
          {isEN ? (
            <>
              <span className="block">Begin the Journey of</span>{' '}
              <span className="block text-[#B9887B] font-serif italic">sustainable wealth management</span>
            </>
          ) : (
            <>
              <span className="block">Khởi đầu hành trình</span>{' '}
              <span className="block text-[#B9887B] font-serif italic">quản lý gia sản vững bền</span>
            </>
          )}
        </h1>
        <p className="lead text-sm sm:text-base md:text-lg text-[#F4EFEA]/80 max-w-2xl leading-relaxed font-normal font-sans">
          {isEN
            ? 'Our senior team of hospitality and private asset specialists is ready to listen, conduct on-site feasibility surveys, and design sustainable, high-yield solutions for your property.'
            : 'Đội ngũ chuyên gia của CityHouse More luôn sẵn sàng lắng nghe, khảo sát thực tế và đồng hành cùng Quý đối tác để kiến tạo giải pháp sinh lời bền vững nhất cho bất động sản.'}
        </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section-pad bg-[#F4EFEA] text-[#0F1A41]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Company Details */}
          <div>
            <div className="bg-white p-8 md:p-12 border border-[#0F1A41]/10 mb-8 rounded-2xl shadow-sm">
              <span className="font-sans text-xs uppercase tracking-widest text-[#B9887B] font-semibold block mb-2">
                {isEN ? 'HEADQUARTERS' : 'TRỤ SỞ CHÍNH'}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal leading-[1.2] tracking-tight mb-6">
                {isEN ? COMPANY_INFO.legalName.en : COMPANY_INFO.legalName.vi}
              </h2>

              <div className="flex flex-col gap-6 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-[#B9887B] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#0F1A41]">{isEN ? 'Office Address:' : 'Địa chỉ văn phòng:'}</strong>
                    <span className="text-[#0F1A41]/70">
                      {isEN
                        ? COMPANY_INFO.address.enFull
                        : COMPANY_INFO.address.vi}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone size={20} className="text-[#B9887B] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#0F1A41]">{isEN ? 'Development Advisory Hotline:' : 'Hotline tư vấn phát triển:'}</strong>
                    <a href={COMPANY_INFO.hotlineHref} className="text-[#B9887B] font-sans font-bold hover:underline">{COMPANY_INFO.hotline}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail size={20} className="text-[#B9887B] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#0F1A41]">{isEN ? 'Email & Property Dossier Submissions:' : 'Email liên hệ và Tiếp nhận hồ sơ:'}</strong>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#0F1A41]/80 hover:text-[#B9887B]">{COMPANY_INFO.email}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock size={20} className="text-[#B9887B] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#0F1A41]">{isEN ? 'Working Hours:' : 'Thời gian làm việc:'}</strong>
                    <span className="text-[#0F1A41]/70">
                      {isEN
                        ? 'Monday – Friday: 08:30 – 18:00 · Saturday: 08:30 – 12:00'
                        : 'Thứ Hai – Thứ Sáu: 08:30 – 18:00 · Thứ Bảy: 08:30 – 12:00'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#0F1A41]/10 text-xs font-sans text-[#0F1A41]/60">
                <div>
                  {isEN
                    ? `Business Registration No.: ${COMPANY_INFO.taxId} issued by Department of Planning and Investment of HCMC`
                    : `Mã số doanh nghiệp: ${COMPANY_INFO.taxId} do Sở Kế hoạch và Đầu tư TP.HCM cấp`}
                </div>
              </div>
            </div>

            {/* Privacy Promise */}
            <div className="bg-white p-6 border border-[#0F1A41]/10 flex items-start gap-4 rounded-2xl mb-6">
              <ShieldCheck size={28} className="text-[#8A5A3D] shrink-0" />
              <div>
                <h4 className="font-serif text-base font-semibold mb-2">
                  {isEN ? 'Strict Confidentiality Guarantee' : 'Cam kết bảo mật tuyệt đối'}
                </h4>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed">
                  {isEN
                    ? 'All architectural drawings, technical dossiers, revenue records, and property owner identities are safeguarded under strict private wealth management NDA standards.'
                    : 'Tất cả tài liệu quy hoạch, hồ sơ kỹ thuật, thông tin doanh thu và danh tính của Chủ sở hữu bất động sản đều được bảo vệ nghiêm ngặt theo tiêu chuẩn quản lý gia sản độc quyền.'}
                </p>
              </div>
            </div>

            {/* Pre-consultation Clarity Box */}
            <div className="bg-white p-6 border border-[#0F1A41]/10 rounded-2xl space-y-4">
              <h4 className="font-serif text-base font-semibold text-[#0F1A41]">
                {isEN ? 'What to Expect from Your Initial Consultation' : 'Thông tin trước buổi trao đổi ban đầu'}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#0F1A41]/80 leading-relaxed">
                <li>
                  <strong className="text-[#0F1A41]">{isEN ? 'Consultation Scope:' : 'Nội dung tư vấn:'}</strong>{' '}
                  {isEN
                    ? 'Preliminary property assessment, positioning direction, and cash-flow optimization options.'
                    : 'Đánh giá sơ bộ hiện trạng tài sản, định hướng mô hình và giải pháp tối ưu dòng tiền.'}
                </li>
                <li>
                  <strong className="text-[#0F1A41]">{isEN ? 'Response Time:' : 'Thời gian phản hồi:'}</strong>{' '}
                  {isEN
                    ? 'A senior CityHouse More asset advisor will reach out within 24 business hours.'
                    : 'Chuyên gia phụ trách tài sản của CityHouse More liên hệ trong vòng 24 giờ làm việc.'}
                </li>
                <li>
                  <strong className="text-[#0F1A41]">{isEN ? 'Initial Fee:' : 'Chi phí ban đầu:'}</strong>{' '}
                  {isEN
                    ? 'The initial consultation and preliminary assessment carry no advisory fee or obligation.'
                    : 'Buổi trao đổi ban đầu nhằm đánh giá sơ bộ tài sản và định hướng giải pháp. Không phát sinh phí tư vấn ban đầu.'}
                </li>
                <li>
                  <strong className="text-[#0F1A41]">{isEN ? 'Helpful Info to Prepare:' : 'Thông tin nên chuẩn bị:'}</strong>{' '}
                  {isEN
                    ? 'Property location, number of rooms/floors, current occupancy status, and your primary goal.'
                    : 'Vị trí tòa nhà, quy mô số phòng/sàn, tình trạng khai thác hiện tại và mục tiêu kỳ vọng.'}
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-12 border border-[#0F1A41]/10 rounded-2xl shadow-sm">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold mb-3 leading-snug">
              {isEN ? 'SCHEDULE AN ADVISORY MEETING' : 'ĐĂNG KÝ LỊCH HẸN TƯ VẤN'}
            </h3>
            <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-8">
              {isEN
                ? 'A senior specialist will reach out within 24 business hours to arrange an in-person meeting at our office or conduct a complimentary site survey.'
                : 'Chuyên gia của CityHouse sẽ liên hệ lại trong vòng 24 giờ làm việc để sắp xếp buổi gặp trực tiếp tại trụ sở hoặc khảo sát tại địa điểm tòa nhà của bạn.'}
            </p>

            <ContactForm submitLabel={isEN ? 'CONFIRM CONSULTATION REQUEST' : 'XÁC NHẬN ĐĂNG KÝ TƯ VẤN'} />
          </div>
        </div>
      </section>
    </div>
  );
}

