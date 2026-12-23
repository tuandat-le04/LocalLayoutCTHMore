import React from 'react';

const HERO_VARIANTS = {
  solutions: {
    image: '/images/hero/solutions-atelier.jpg',
    focus: 'right 40%',
  },
  portfolio: {
    image: '/images/hero/portfolio.jpg',
    focus: '70% 45%',
  },
  advisory: {
    image: '/images/hero/advisory.jpg',
    focus: '75% 40%',
  },
  investment: {
    image: '/images/hero/investment.jpg',
    focus: '70% 40%',
  },
  renovation: {
    image: '/images/hero/renovation.jpg',
    focus: '60% 40%',
  },
  operations: {
    image: '/images/hero/operations.jpg',
    focus: '75% 30%',
  },
  about: {
    image: '/images/hero/about.jpg',
    focus: '65% 45%',
  },
  insights: {
    image: '/images/hero/insights.jpg',
    focus: 'center 45%',
  },
  careers: {
    image: '/images/hero/careers.jpg',
    focus: 'center 50%',
  },
  contact: {
    image: '/images/hero/contact.jpg',
    focus: '65% 55%',
  },
  brands: {
    image: '/images/hero/brands.jpg',
    focus: '65% 35%',
  },
};

/**
 * HeroBackground — Unified Midnight Navy (#0F1A41) full-bleed hero backdrop
 * with directional gradient scrim, bottom navy blend, and subtle grain texture.
 * Background scale is synchronized globally via `--hero-bg-scale` in `src/styles/base.css`.
 */
export default function HeroBackground({ variant = 'solutions', image, focus, scale, showGrain = true }) {
  const config = HERO_VARIANTS[variant] || HERO_VARIANTS.solutions;
  const src = image || config.image;
  const objectPosition = focus || config.focus;
  const resolvedScale = scale ?? (config.scale ? `calc(var(--hero-bg-scale, 1) * ${config.scale})` : undefined);

  return (
    <>
      <div className="page-hero__media" aria-hidden="true">
        <img
          src={src}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{
            objectPosition,
            ...(config.scale || scale !== undefined ? { '--hero-origin': objectPosition } : {}),
            ...(resolvedScale !== undefined ? { '--hero-bg-scale': resolvedScale } : {}),
          }}
        />
      </div>
      <div className="page-hero__overlay" aria-hidden="true" />
      {showGrain && <div className="page-hero__grain" aria-hidden="true" />}
    </>
  );
}

export { HERO_VARIANTS };
