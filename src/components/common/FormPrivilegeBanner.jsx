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
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFFEFB] via-[#F4EFEA] to-[#E9E1D2]/60 p-3.5 sm:p-4 border border-[#B9887B]/35 shadow-[0_4px_20px_rgba(15,26,65,0.04)] text-[#0F1A41] ${className}`}>
        {/* Shimmer top metallic hairline accent */}
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B9887B]/80 to-transparent pointer-events-none" />
        
        {/* Subtle decorative background watermark glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#B9887B]/10 blur-2xl pointer-events-none" />

        {/* Header Bar */}
        <div className="relative flex items-start gap-2.5 sm:gap-3 pb-2.5 mb-2.5 border-b border-[#B9887B]/20">
          {/* Jewel Medallion Shield */}
          <div className="relative shrink-0 flex items-center justify-center w-8.5 h-8.5 rounded-xl bg-gradient-to-br from-[#FFFFFF] via-[#F4EFEA] to-[#E9E1D2] border border-[#B9887B]/45 shadow-[0_2px_8px_rgba(185,136,123,0.22)] mt-0.5">
            <LuxuryIcon name="shieldCheck" size={17} strokeWidth={1.6} className="text-[#8A5A3D]" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#B9887B] border border-white ring-1 ring-[#B9887B]/30" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-1">
              <span className="text-[9.5px] font-sans font-bold uppercase tracking-[0.16em] leading-snug text-[#8A5A3D]">
                {defaultEyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wider bg-[#0F1A41] text-[#E9E1D2] border border-[#C79A3B]/30 shadow-xs shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C79A3B] animate-pulse" />
                {defaultBadgeText}
              </span>
            </div>
            <h4 className="font-serif text-[clamp(11.5px,3.1vw,13.5px)] lg:text-[13px] font-bold text-[#0F1A41] tracking-[-0.015em] leading-[1.35] text-balance">
              {title || (isEN ? 'EXCLUSIVE PRIVILEGES FOR PROPERTY OWNERS' : 'QUYỀN LỢI ĐẶC QUYỀN CỦA CHỦ TÀI SẢN')}
            </h4>
          </div>
        </div>

        {/* Benefit Items List */}
        <ul className="relative flex flex-col gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#0F1A41]/85">
          {displayItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-gradient-to-br from-[#FFFFFF] to-[#F4EFEA] text-[#8A5A3D] border border-[#B9887B]/40 shrink-0 shadow-2xs">
                <LuxuryIcon name="check" size={9} strokeWidth={2.4} />
              </span>
              <div className="leading-snug sm:leading-relaxed">
                <span>{item.title} </span>
                {item.highlight && (
                  <strong className="text-[#0F1A41] font-bold underline decoration-[#B9887B]/50 underline-offset-2">
                    {item.highlight}
                  </strong>
                )}
                {item.desc && (
                  <span className="hidden sm:block text-[10.5px] text-[#0F1A41]/65 font-normal mt-0.5">
                    {item.desc}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>

        {/* Micro Guarantee & Commitment Footer */}
        <div className="relative mt-3.5 pt-2.5 border-t border-[#B9887B]/15 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[10.5px] text-[#0F1A41]/70 font-sans">
          <span className="flex items-center gap-1.5">
            <LuxuryIcon name="lock" size={11} className="text-[#8A5A3D] shrink-0" />
            <span>{isEN ? '100% asset dossier confidentiality under private wealth standards' : 'Bảo mật 100% hồ sơ theo tiêu chuẩn quản lý gia sản'}</span>
          </span>
          <span className="flex items-center gap-1 text-[#8A5A3D] font-semibold">
            <LuxuryIcon name="clock" size={11} className="shrink-0" />
            <span>{isEN ? 'Response within 24 business hours' : 'Phản hồi trong 24 giờ làm việc'}</span>
          </span>
        </div>
      </div>
    );
  }

  // Default: Compact Variant
  return (
    <div className={`relative overflow-hidden rounded-xl bg-gradient-to-br from-[#FFFEFB] via-[#F4EFEA] to-[#E9E1D2]/60 p-3 sm:p-3.5 border border-[#B9887B]/35 shadow-[0_2px_12px_rgba(15,26,65,0.04)] text-[#0F1A41] ${className}`}>
      {/* Top metallic shimmer hairline */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B9887B]/70 to-transparent pointer-events-none" />
      
      <div className="flex items-center gap-3">
        {/* Jewel Medallion Emblem */}
        <div className="relative shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFFFFF] via-[#F4EFEA] to-[#E9E1D2] border border-[#B9887B]/45 shadow-[0_2px_6px_rgba(185,136,123,0.18)]">
          <LuxuryIcon name="shieldCheck" size={16} strokeWidth={1.6} className="text-[#8A5A3D]" />
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#B9887B] border border-white" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1.5 mb-0.5">
            <span className="text-[9.5px] font-sans font-bold uppercase tracking-[0.16em] text-[#8A5A3D] truncate">
              {defaultEyebrow}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#0F1A41] text-[#E9E1D2] border border-[#C79A3B]/30 shadow-2xs shrink-0">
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
