import React from 'react';

const HERO_VARIANTS = {
  solutions: {
    image: '/images/hero/solutions-atelier.jpg',
    focus: 'center 38%',
  },
  portfolio: {
    image: '/images/hero/portfolio.jpg',
    focus: 'center 45%',
  },
  advisory: {
    image: '/images/hero/advisory.jpg',
    focus: '65% 40%',
  },
  investment: {
    image: '/images/hero/investment.jpg',
    focus: '65% 40%',
  },
  renovation: {
    image: '/images/hero/renovation.jpg',
    focus: 'center 35%',
  },
  operations: {
    image: '/images/hero/operations.jpg',
    focus: '65% 30%',
  },
  about: {
    image: '/images/hero/about.jpg',
    focus: 'center 45%',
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
    focus: 'center 55%',
  },
  brands: {
    image: '/images/hero/brands.jpg',
    focus: 'center 35%',
  },
};

/**
 * HeroBackground — Unified Midnight Navy (#0F1A41) hero backdrop
 * with consistent right-anchored media stage, directional gradient scrim,
 * bottom navy blend, and subtle grain texture.
 * Background scale is synchronized globally via `--hero-bg-scale` and `--hero-media-width` in `src/styles/base.css`.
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
            '--hero-focus': objectPosition,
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
