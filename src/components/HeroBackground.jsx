import React from 'react';

/**
 * HeroBackground — Preserves the quiet-luxury architectural layouts and bespoke
 * photography while giving each navbar tab its own refined, muted luxury color
 * grading (keeping the 3 Advisory sub-pages unified in layout with distinct pillar tones).
 */
export default function HeroBackground({ variant = 'solutions' }) {
  switch (variant) {
    /* 1. GIẢI PHÁP: Signature Midnight Navy & Rose-Copper */
    case 'solutions':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: '#0F1A41' }}
        >
          <div className="hidden lg:flex absolute inset-y-0 right-0 w-[48%] z-0">
            <div className="relative flex-1 h-full overflow-hidden">
              <img
                src="/images/hero/solutions.jpg"
                alt=""
                loading="eager"
                className="h-full w-full object-cover object-center opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F1A41] via-[#0F1A41]/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41] via-transparent to-[#0F1A41]/40" />
            </div>
            <div className="w-11 shrink-0 bg-[#0B1435] border-l border-[#B9887B]/25 flex items-center justify-center">
              <span className="font-sans text-[9px] font-semibold tracking-[0.42em] text-[#B9887B]/75 uppercase -rotate-90 whitespace-nowrap">
                ASSET STEWARDSHIP
              </span>
            </div>
          </div>
          <div className="lg:hidden absolute inset-0 opacity-25">
            <img src="/images/hero/solutions.jpg" alt="" className="h-full w-full object-cover" />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #0F1A41 0%, rgba(15, 26, 65, 0.94) 46%, rgba(15, 26, 65, 0.20) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 80% 24%, rgba(185, 136, 123, 0.16) 0%, transparent 55%)' }}
          />
        </div>
      );

    /* 2. DANH MỤC TÀI SẢN: Deep Obsidian Slate-Teal & Warm Sand-Gold */
    case 'portfolio':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: '#0B1C24' }}
        >
          <img
            src="/images/hero/portfolio.jpg"
            alt=""
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, #0B1C24 0%, rgba(11, 28, 36, 0.88) 46%, rgba(16, 40, 50, 0.36) 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B1C24] to-transparent" />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 78% 36%, rgba(200, 173, 127, 0.14) 0%, transparent 58%)' }}
          />
          <div className="hidden lg:flex absolute inset-y-0 right-0 w-11 border-l border-[#C8AD7F]/20 bg-[#08151B]/70 items-center justify-center">
            <span className="font-sans text-[9px] font-semibold tracking-[0.42em] text-[#C8AD7F]/75 uppercase -rotate-90 whitespace-nowrap">
              PORTFOLIO · HCMC
            </span>
          </div>
        </div>
      );

    /* 3. TƯ VẤN: Royal Indigo-Charcoal & Antique Gold */
    case 'advisory':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: '#12162E' }}
        >
          <div className="hidden lg:block absolute right-14 top-24 bottom-12 w-[40%] border border-[#C7A35B]/30 p-2">
            <div className="relative h-full w-full overflow-hidden">
              <img
                src="/images/hero/advisory.jpg"
                alt=""
                className="h-full w-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#12162E]/80 via-[#12162E]/20 to-transparent" />
            </div>
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, #12162E 0%, rgba(18, 22, 46, 0.92) 48%, rgba(18, 22, 46, 0.25) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 76% 42%, rgba(199, 163, 91, 0.15) 0%, transparent 55%)' }}
          />
        </div>
      );

    /* 4, 5, 6. 3 TRANG TƯ VẤN CHUYÊN SÂU (Giữ chung layout Private Office Dossier, phối màu riêng từng trụ cột) */
    case 'investment':
    case 'renovation':
    case 'operations': {
      const advisoryPillars = {
        investment: {
          bg: '#0A1D19',
          railBg: '#071512',
          scrim: 'linear-gradient(95deg, #0A1D19 0%, rgba(10, 29, 25, 0.94) 48%, rgba(10, 29, 25, 0.20) 100%)',
          glow: 'radial-gradient(circle at 76% 35%, rgba(199, 163, 91, 0.16) 0%, transparent 55%)',
          accent: '#C7A35B',
          border: 'rgba(199, 163, 91, 0.28)',
          image: '/images/hero/investment.jpg',
          railTag: 'PILLAR 01 · INVESTMENT',
        },
        renovation: {
          bg: '#1E1412',
          railBg: '#160E0D',
          scrim: 'linear-gradient(95deg, #1E1412 0%, rgba(30, 20, 18, 0.94) 48%, rgba(30, 20, 18, 0.20) 100%)',
          glow: 'radial-gradient(circle at 76% 35%, rgba(201, 140, 120, 0.16) 0%, transparent 55%)',
          accent: '#C98C78',
          border: 'rgba(201, 140, 120, 0.28)',
          image: '/images/hero/renovation.jpg',
          railTag: 'PILLAR 02 · RENOVATION',
        },
        operations: {
          bg: '#0C1A30',
          railBg: '#081223',
          scrim: 'linear-gradient(95deg, #0C1A30 0%, rgba(12, 26, 48, 0.94) 48%, rgba(12, 26, 48, 0.20) 100%)',
          glow: 'radial-gradient(circle at 76% 35%, rgba(143, 168, 200, 0.16) 0%, transparent 55%)',
          accent: '#8FA8C8',
          border: 'rgba(143, 168, 200, 0.28)',
          image: '/images/hero/operations.jpg',
          railTag: 'PILLAR 03 · OPERATIONS',
        },
      }[variant];

      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: advisoryPillars.bg }}
        >
          <div className="hidden lg:flex absolute inset-y-0 right-0 w-[46%]">
            <div
              className="relative flex-1 h-full overflow-hidden"
              style={{ borderLeft: `1px solid ${advisoryPillars.border}` }}
            >
              <img
                src={advisoryPillars.image}
                alt=""
                loading="eager"
                className="h-full w-full object-cover opacity-70"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(90deg, ${advisoryPillars.bg} 0%, ${advisoryPillars.bg}73 45%, transparent 100%)`,
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(0deg, ${advisoryPillars.bg} 0%, transparent 55%, ${advisoryPillars.bg}66 100%)`,
                }}
              />
            </div>
            <div
              className="w-11 shrink-0 flex items-center justify-center"
              style={{
                backgroundColor: advisoryPillars.railBg,
                borderLeft: `1px solid ${advisoryPillars.border}`,
              }}
            >
              <span
                className="font-sans text-[9px] font-semibold tracking-[0.38em] uppercase -rotate-90 whitespace-nowrap"
                style={{ color: `${advisoryPillars.accent}B3` }}
              >
                {advisoryPillars.railTag}
              </span>
            </div>
          </div>
          <div className="lg:hidden absolute inset-0 opacity-25">
            <img src={advisoryPillars.image} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0" style={{ background: advisoryPillars.scrim }} />
          <div className="absolute inset-0" style={{ background: advisoryPillars.glow }} />
        </div>
      );
    }

    /* 7. VỀ HỆ THỐNG: Heritage Charcoal-Bronze & Antique Brass */
    case 'about':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: '#16141A' }}
        >
          <img
            src="/images/hero/about.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 76% 46%, rgba(22, 20, 26, 0.35) 0%, rgba(22, 20, 26, 0.90) 62%, #16141A 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 75% 45%, rgba(197, 160, 89, 0.14) 0%, transparent 55%)' }}
          />
          <div className="hidden md:block absolute inset-x-8 top-24 bottom-8 border border-[#C5A059]/22 pointer-events-none" />
          <div className="hidden lg:flex absolute inset-y-0 right-0 w-11 border-l border-[#C5A059]/20 bg-[#110F14]/70 items-center justify-center">
            <span className="font-sans text-[9px] font-semibold tracking-[0.42em] text-[#C5A059]/75 uppercase -rotate-90 whitespace-nowrap">
              HERITAGE · EST. 2009
            </span>
          </div>
        </div>
      );

    /* 8. GÓC NHÌN: Editorial Graphite-Ink & Warm Linen-Blush */
    case 'insights':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: '#111319' }}
        >
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[45%] border-l border-[#D8A496]/25 overflow-hidden">
            <img
              src="/images/hero/insights.jpg"
              alt=""
              className="h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111319] via-[#111319]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111319] via-transparent to-[#111319]/50" />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #111319 0%, rgba(17, 19, 25, 0.94) 52%, rgba(17, 19, 25, 0.20) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 82% 28%, rgba(216, 164, 150, 0.14) 0%, transparent 55%)' }}
          />
        </div>
      );

    /* 9. TUYỂN DỤNG: Deep Aubergine-Navy & Warm Amber-Copper */
    case 'careers':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: '#19142B' }}
        >
          <img
            src="/images/hero/careers.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #19142B 0%, rgba(25, 20, 43, 0.68) 52%, rgba(25, 20, 43, 0.94) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(25, 20, 43, 0.92) 0%, rgba(25, 20, 43, 0.50) 55%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 78% 68%, rgba(209, 155, 114, 0.16) 0%, transparent 55%)' }}
          />
          <div className="hidden lg:flex absolute inset-y-0 right-0 w-11 border-l border-[#D19B72]/20 bg-[#130F22]/70 items-center justify-center">
            <span className="font-sans text-[9px] font-semibold tracking-[0.42em] text-[#D19B72]/75 uppercase -rotate-90 whitespace-nowrap">
              PEOPLE & CULTURE
            </span>
          </div>
        </div>
      );

    /* 10. LIÊN HỆ: Warm Velvet Taupe-Espresso & Soft Champagne-Rose */
    case 'contact':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: '#1D161A' }}
        >
          <img
            src="/images/hero/contact.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 80% 48%, rgba(201, 150, 137, 0.16) 0%, rgba(29, 22, 26, 0.86) 54%, #1D161A 100%)',
            }}
          />
          <div className="hidden lg:flex absolute inset-y-0 right-0 w-11 border-l border-[#C99689]/20 bg-[#151013]/70 items-center justify-center">
            <span className="font-sans text-[9px] font-semibold tracking-[0.42em] text-[#C99689]/75 uppercase -rotate-90 whitespace-nowrap">
              PRIVATE OFFICE
            </span>
          </div>
        </div>
      );

    /* 11. THƯƠNG HIỆU: Deep Onyx-Indigo & Brushed Gold */
    case 'brands':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{ backgroundColor: '#0D1126' }}
        >
          <div className="hidden lg:grid grid-cols-2 gap-px bg-[#C9A461]/25 absolute inset-y-0 right-0 w-[48%]">
            <div className="relative h-full overflow-hidden bg-[#0D1126]">
              <img
                src="/images/hero/solutions.jpg"
                alt=""
                className="h-full w-full object-cover opacity-70"
              />
            </div>
            <div className="relative h-full overflow-hidden bg-[#0D1126]">
              <img
                src="/images/hero/brands.jpg"
                alt=""
                className="h-full w-full object-cover opacity-70"
              />
            </div>
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(92deg, #0D1126 0%, rgba(13, 17, 38, 0.94) 48%, rgba(13, 17, 38, 0.25) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 78% 35%, rgba(201, 164, 97, 0.14) 0%, transparent 55%)' }}
          />
        </div>
      );

    default:
      return null;
  }
}
