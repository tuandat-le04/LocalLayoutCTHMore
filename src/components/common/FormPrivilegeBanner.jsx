import React from 'react';
import LuxuryIcon, { LuxuryCheckBadge } from './LuxuryIcon.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';

/**
 * FormPrivilegeBanner — Modern Ultra-Luxury Privilege & Guarantee Banner
 */
export default function FormPrivilegeBanner({
  variant = 'compact',
  title,
  subtitle,
  items,
  badgeText,
  eyebrow,
  className = ''
}) {
  const { isEN } = useLanguage();
  const defaultBadgeText = badgeText || (isEN ? '100% Free' : 'Miễn phí 100%');
  const defaultEyebrow = eyebrow || (isEN ? 'Property Owner Privilege' : 'Đặc quyền Chủ tài sản');

  if (variant === 'dark') {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent p-3.5 border border-[#B9887B]/35 backdrop-blur-sm shadow-md ${className}`}>
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B9887B]/60 to-transparent pointer-events-none" />
        <div className="flex items-center gap-3">
          <div className="relative shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-[#B9887B]/20 border border-[#B9887B]/40 text-[#B9887B] shadow-inner">
            <LuxuryIcon name="shieldCheck" size={16} strokeWidth={1.6} />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#C79A3B]" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.18em] text-[#B9887B] block mb-0.5">
              {eyebrow || (isEN ? 'PRIVACY & SERVICE COMMITMENT' : 'CAM KẾT BẢO MẬT & DỊCH VỤ')}
            </span>
            <p className="text-xs text-white/95 font-medium leading-relaxed">
              {title || (isEN ? '100% asset confidentiality and private investor data protection guarantee' : 'Cam kết bảo mật 100% hồ sơ tài sản và thông tin khách hàng')}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'detailed') {
    const defaultItems = isEN ? [
      {
        title: 'On-site Survey & Asset Cash-Flow Feasibility Report',
        highlight: 'completely free of charge',
        desc: 'Our architecture & operations team conducts thorough on-site physical evaluation.'
      },
      {
        title: 'Revenue Projections & Yield Optimization Plan',
        highlight: 'tailored precisely to location',
        desc: 'Establishing exact financial break-even modeling and unit configurations.'
      }
    ] : [
      {
        title: 'Khảo sát hiện trạng & Báo cáo đánh giá tiềm năng khai thác',
        highlight: 'hoàn toàn miễn phí',
        desc: 'Đội ngũ chuyên gia kiến trúc & vận hành đến khảo sát thực địa tận nơi.'
      },
      {
        title: 'Dự phóng doanh thu phòng & Phương án tối ưu dòng tiền',
        highlight: 'may đo chuẩn xác theo vị trí',
        desc: 'Thiết lập bài toán tài chính hoàn vốn và cơ cấu buồng phòng tối ưu.'
      }
    ];

    const displayItems = items || defaultItems;

    return (
      <div className={`relative overflow-hidden rounded-2xl bg-[#F8F5F0] p-4 sm:p-5 border border-[#0F1A41]/10 text-[#0F1A41] ${className}`}>
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[#0F1A41]/8">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-xl bg-white border border-[#B9887B]/30 text-[#B9887B]">
              <LuxuryIcon name="shieldCheck" size={16} strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <span className="text-[9.5px] font-sans font-bold uppercase tracking-[0.16em] text-[#B9887B] block">
                {defaultEyebrow}
              </span>
              <h4 className="font-serif text-[13px] sm:text-sm font-medium text-[#0F1A41] leading-snug truncate">
                {title || (isEN ? 'Exclusive Privileges for Property Owners' : 'Quyền lợi đặc quyền của Chủ tài sản')}
              </h4>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9.5px] font-bold uppercase tracking-[0.12em] bg-[#B9887B]/12 text-[#8A5A3D] border border-[#B9887B]/25 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]" />
            {defaultBadgeText}
          </span>
        </div>

        {/* Benefit Items List */}
        <ul className="flex flex-col gap-2 text-[11.5px] sm:text-xs text-[#0F1A41]/80">
          {displayItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-white text-[#B9887B] border border-[#B9887B]/35 shrink-0">
                <LuxuryIcon name="check" size={9} strokeWidth={2.2} />
              </span>
              <div className="leading-snug sm:leading-relaxed">
                <span>{item.title} </span>
                {item.highlight && (
                  <strong className="text-[#0F1A41] font-semibold">
                    {item.highlight}
                  </strong>
                )}
                {item.desc && (
                  <span className="hidden sm:block text-[10.5px] text-[#0F1A41]/55 font-light mt-0.5">
                    {item.desc}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Default: Compact Variant
  return (
    <div className={`relative overflow-hidden rounded-xl bg-[#F8F5F0] p-3.5 border border-[#0F1A41]/10 text-[#0F1A41] ${className}`}>
      <div className="flex items-center gap-3">
        <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-[#B9887B]/30 text-[#B9887B]">
          <LuxuryIcon name="shieldCheck" size={16} strokeWidth={1.5} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1.5 mb-0.5">
            <span className="text-[9.5px] font-sans font-bold uppercase tracking-[0.16em] text-[#B9887B] truncate">
              {defaultEyebrow}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#B9887B]/12 text-[#8A5A3D] border border-[#B9887B]/25 shrink-0">
              <span className="w-1 h-1 rounded-full bg-[#C79A3B]" />
              {defaultBadgeText}
            </span>
          </div>
          <p className="text-[11px] sm:text-[11.5px] leading-snug text-[#0F1A41] font-medium">
            {title || (
              isEN ? (
                <>
                  On-site Inspection &amp; Cash Flow Projection <strong className="font-bold text-[#0F1A41] underline decoration-[#B9887B]/40 underline-offset-2">100% Complimentary</strong>
                </>
              ) : (
                <>
                  Khảo sát hiện trạng &amp; Báo cáo dòng tiền <strong className="font-bold text-[#0F1A41] underline decoration-[#B9887B]/40 underline-offset-2">hoàn toàn miễn phí</strong>
                </>
              )
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
