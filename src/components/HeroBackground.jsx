import React from 'react';

/**
 * HeroBackground — Renders a distinct, subtle luxury architectural background
 * tailored to each navbar page's theme while preserving high text contrast.
 *
 * Variants:
 * - solutions:   Blueprint grid + warm gold/copper radial halo
 * - portfolio:   Topographic contour arcs + urban coordinate grid
 * - advisory:    Concentric orbital rings + bespoke rose-gold aura
 * - investment:  Ascending yield trajectory lines + emerald/gold tint
 * - renovation:  Isometric structural facets + warm terracotta glow
 * - operations:  Interlocking system mesh + cool champagne-steel tint
 * - about:       Heritage concentric crest & diagonal brass hairlines
 * - insights:    Editorial columnar hairlines + warm ink spotlight
 * - careers:     Ascending horizon arcs + warm sunrise glow
 * - contact:     Welcoming architectural arch + warm lounge spotlight
 * - brands:      5-brand spectrum facet geometry
 */
export default function HeroBackground({ variant = 'solutions' }) {
  const configs = {
    solutions: {
      gradient:
        'radial-gradient(circle at 82% 24%, rgba(199, 154, 59, 0.18) 0%, rgba(185, 136, 123, 0.12) 28%, rgba(15, 26, 65, 0) 62%), linear-gradient(135deg, #0B1435 0%, #0F1A41 55%, #162454 100%)',
    },
    portfolio: {
      gradient:
        'radial-gradient(circle at 85% 55%, rgba(185, 136, 123, 0.20) 0%, rgba(24, 42, 92, 0.35) 38%, rgba(10, 18, 46, 0) 70%), linear-gradient(125deg, #09112B 0%, #0F1C44 50%, #16275B 100%)',
    },
    advisory: {
      gradient:
        'radial-gradient(circle at 78% 38%, rgba(185, 136, 123, 0.22) 0%, rgba(28, 45, 98, 0.30) 35%, rgba(15, 26, 65, 0) 68%), linear-gradient(140deg, #0B1332 0%, #111F4D 55%, #19295E 100%)',
    },
    investment: {
      gradient:
        'radial-gradient(circle at 85% 22%, rgba(199, 154, 59, 0.20) 0%, rgba(46, 107, 86, 0.18) 34%, rgba(10, 22, 51, 0) 66%), linear-gradient(135deg, #09142E 0%, #0E1F42 52%, #112A4A 100%)',
    },
    renovation: {
      gradient:
        'radial-gradient(circle at 80% 30%, rgba(185, 136, 123, 0.24) 0%, rgba(143, 91, 74, 0.18) 32%, rgba(20, 24, 56, 0) 65%), linear-gradient(135deg, #131636 0%, #1B1E45 50%, #242146 100%)',
    },
    operations: {
      gradient:
        'radial-gradient(circle at 82% 40%, rgba(124, 152, 182, 0.22) 0%, rgba(185, 136, 123, 0.12) 34%, rgba(11, 21, 54, 0) 68%), linear-gradient(130deg, #0A1330 0%, #102150 55%, #162D66 100%)',
    },
    about: {
      gradient:
        'radial-gradient(circle at 75% 45%, rgba(199, 154, 59, 0.15) 0%, rgba(185, 136, 123, 0.14) 30%, rgba(13, 22, 56, 0) 66%), linear-gradient(145deg, #0C1433 0%, #131E47 55%, #1B244E 100%)',
    },
    insights: {
      gradient:
        'radial-gradient(circle at 84% 26%, rgba(234, 178, 162, 0.18) 0%, rgba(185, 136, 123, 0.10) 32%, rgba(10, 17, 40, 0) 65%), linear-gradient(135deg, #090F24 0%, #0F1838 55%, #152148 100%)',
    },
    careers: {
      gradient:
        'radial-gradient(circle at 85% 75%, rgba(212, 163, 115, 0.22) 0%, rgba(185, 136, 123, 0.16) 34%, rgba(15, 26, 65, 0) 68%), linear-gradient(135deg, #0D163A 0%, #142052 55%, #1D2861 100%)',
    },
    contact: {
      gradient:
        'radial-gradient(circle at 78% 50%, rgba(185, 136, 123, 0.22) 0%, rgba(150, 100, 83, 0.12) 34%, rgba(15, 26, 65, 0) 66%), linear-gradient(135deg, #0B1435 0%, #111E4A 55%, #182656 100%)',
    },
    brands: {
      gradient:
        'radial-gradient(circle at 80% 35%, rgba(199, 154, 59, 0.16) 0%, rgba(185, 136, 123, 0.15) 30%, rgba(16, 28, 66, 0) 66%), linear-gradient(135deg, #0C1536 0%, #101C42 55%, #192859 100%)',
    },
  };

  const current = configs[variant] || configs.solutions;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{ background: current.gradient }}
    >
      {/* Variant-specific architectural SVG motif */}
      {variant === 'solutions' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hb-solutions-grid" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M 72 0 L 0 0 0 72" fill="none" stroke="#B9887B" strokeWidth="0.6" strokeOpacity="0.35" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hb-solutions-grid)" />
          <line x1="65%" y1="0" x2="100%" y2="75%" stroke="#C79A3B" strokeWidth="0.8" strokeOpacity="0.35" />
          <circle cx="84%" cy="28%" r="170" fill="none" stroke="#B9887B" strokeWidth="0.8" strokeOpacity="0.4" strokeDasharray="4 6" />
          <circle cx="84%" cy="28%" r="250" fill="none" stroke="#C79A3B" strokeWidth="0.6" strokeOpacity="0.25" />
        </svg>
      )}

      {variant === 'portfolio' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hb-portfolio-dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#B9887B" fillOpacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hb-portfolio-dots)" />
          <path d="M 55% 100% Q 72% 45% 105% 30%" fill="none" stroke="#B9887B" strokeWidth="1" strokeOpacity="0.45" />
          <path d="M 62% 100% Q 78% 55% 105% 45%" fill="none" stroke="#B9887B" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 69% 100% Q 84% 65% 105% 60%" fill="none" stroke="#B9887B" strokeWidth="0.6" strokeOpacity="0.25" />
        </svg>
      )}

      {variant === 'advisory' && (
        <svg className="absolute inset-0 h-full w-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <circle cx="82%" cy="46%" r="120" fill="none" stroke="#B9887B" strokeWidth="0.9" strokeOpacity="0.45" />
          <circle cx="82%" cy="46%" r="200" fill="none" stroke="#B9887B" strokeWidth="0.7" strokeOpacity="0.35" strokeDasharray="6 6" />
          <circle cx="82%" cy="46%" r="290" fill="none" stroke="#B9887B" strokeWidth="0.6" strokeOpacity="0.2" />
          <line x1="82%" y1="0%" x2="82%" y2="100%" stroke="#B9887B" strokeWidth="0.5" strokeOpacity="0.2" />
        </svg>
      )}

      {variant === 'investment' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <path d="M 55% 90% L 70% 68% L 82% 56% L 98% 22%" fill="none" stroke="#C79A3B" strokeWidth="1.2" strokeOpacity="0.55" />
          <path d="M 60% 100% L 75% 78% L 86% 64% L 102% 34%" fill="none" stroke="#4D9E82" strokeWidth="0.9" strokeOpacity="0.4" />
          <line x1="70%" y1="68%" x2="70%" y2="100%" stroke="#C79A3B" strokeWidth="0.6" strokeOpacity="0.25" strokeDasharray="3 4" />
          <line x1="82%" y1="56%" x2="82%" y2="100%" stroke="#C79A3B" strokeWidth="0.6" strokeOpacity="0.25" strokeDasharray="3 4" />
          <circle cx="82%" cy="56%" r="4" fill="#C79A3B" fillOpacity="0.7" />
        </svg>
      )}

      {variant === 'renovation' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <line x1="720" y1="600" x2="1140" y2="0" stroke="#B9887B" strokeWidth="1" strokeOpacity="0.45" />
          <line x1="816" y1="600" x2="1236" y2="0" stroke="#B9887B" strokeWidth="0.7" strokeOpacity="0.3" />
          <line x1="912" y1="600" x2="1332" y2="0" stroke="#B9887B" strokeWidth="0.5" strokeOpacity="0.2" />
          <rect x="880" y="130" width="140" height="140" transform="rotate(45 950 200)" fill="none" stroke="#B9887B" strokeWidth="0.9" strokeOpacity="0.35" />
        </svg>
      )}

      {variant === 'operations' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hb-ops-hex" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 0 30 L 60 30 M 30 0 L 30 60" stroke="#7C98B6" strokeWidth="0.5" strokeOpacity="0.25" />
              <circle cx="30" cy="30" r="2" fill="#B9887B" fillOpacity="0.4" />
            </pattern>
          </defs>
          <rect x="52%" y="0" width="48%" height="100%" fill="url(#hb-ops-hex)" />
          <circle cx="80%" cy="42%" r="160" fill="none" stroke="#7C98B6" strokeWidth="0.8" strokeOpacity="0.4" />
          <circle cx="88%" cy="58%" r="110" fill="none" stroke="#B9887B" strokeWidth="0.8" strokeOpacity="0.35" />
        </svg>
      )}

      {variant === 'about' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <circle cx="86%" cy="50%" r="240" fill="none" stroke="#C79A3B" strokeWidth="0.8" strokeOpacity="0.35" />
          <circle cx="86%" cy="50%" r="190" fill="none" stroke="#B9887B" strokeWidth="0.6" strokeOpacity="0.3" />
          <circle cx="86%" cy="50%" r="140" fill="none" stroke="#C79A3B" strokeWidth="0.6" strokeOpacity="0.25" strokeDasharray="3 5" />
          <line x1="0" y1="88%" x2="100%" y2="12%" stroke="#B9887B" strokeWidth="0.5" strokeOpacity="0.2" />
        </svg>
      )}

      {variant === 'insights' && (
        <svg className="absolute inset-0 h-full w-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <line x1="64%" y1="0" x2="64%" y2="100%" stroke="#EAB2A2" strokeWidth="0.7" strokeOpacity="0.35" />
          <line x1="76%" y1="0" x2="76%" y2="100%" stroke="#EAB2A2" strokeWidth="0.7" strokeOpacity="0.25" />
          <line x1="88%" y1="0" x2="88%" y2="100%" stroke="#EAB2A2" strokeWidth="0.7" strokeOpacity="0.2" />
          <line x1="56%" y1="34%" x2="100%" y2="34%" stroke="#EAB2A2" strokeWidth="0.6" strokeOpacity="0.25" />
          <line x1="56%" y1="68%" x2="100%" y2="68%" stroke="#EAB2A2" strokeWidth="0.6" strokeOpacity="0.2" />
        </svg>
      )}

      {variant === 'careers' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <path d="M 45% 100% A 380 380 0 0 1 100% 35%" fill="none" stroke="#D4A373" strokeWidth="1" strokeOpacity="0.45" />
          <path d="M 55% 100% A 300 300 0 0 1 100% 48%" fill="none" stroke="#B9887B" strokeWidth="0.8" strokeOpacity="0.35" />
          <path d="M 65% 100% A 220 220 0 0 1 100% 62%" fill="none" stroke="#D4A373" strokeWidth="0.6" strokeOpacity="0.25" />
        </svg>
      )}

      {variant === 'contact' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <path d="M 70% 100% L 70% 42% A 140 140 0 0 1 94% 42% L 94% 100%" fill="none" stroke="#B9887B" strokeWidth="1" strokeOpacity="0.45" />
          <path d="M 74% 100% L 74% 46% A 105 105 0 0 1 90% 46% L 90% 100%" fill="none" stroke="#B9887B" strokeWidth="0.7" strokeOpacity="0.3" />
        </svg>
      )}

      {variant === 'brands' && (
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <line x1="68%" y1="0" x2="86%" y2="100%" stroke="#C79A3B" strokeWidth="0.9" strokeOpacity="0.4" />
          <line x1="74%" y1="0" x2="92%" y2="100%" stroke="#B9887B" strokeWidth="0.9" strokeOpacity="0.35" />
          <line x1="80%" y1="0" x2="98%" y2="100%" stroke="#7C98B6" strokeWidth="0.9" strokeOpacity="0.3" />
          <circle cx="82%" cy="42%" r="150" fill="none" stroke="#C79A3B" strokeWidth="0.7" strokeOpacity="0.3" />
        </svg>
      )}

      {/* Subtle top-bottom vignette for clean edge integration */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25" />
    </div>
  );
}
