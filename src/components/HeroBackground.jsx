import React from 'react';

const HERO_VARIANTS = {
  solutions: {
    image: '/images/hero/solutions.jpg',
    focus: '75% center',
  },
  portfolio: {
    image: '/images/hero/portfolio.jpg',
    focus: 'center',
  },
  advisory: {
    image: '/images/hero/advisory.jpg',
    focus: '70% center',
  },
  investment: {
    image: '/images/hero/investment.jpg',
    focus: '70% center',
  },
  renovation: {
    image: '/images/hero/renovation.jpg',
    focus: '70% center',
  },
  operations: {
    image: '/images/hero/operations.jpg',
    focus: '70% center',
  },
  about: {
    image: '/images/hero/about.jpg',
    focus: '65% center',
  },
  insights: {
    image: '/images/hero/insights.jpg',
    focus: '80% center',
  },
  careers: {
    image: '/images/hero/careers.jpg',
    focus: 'center',
  },
  contact: {
    image: '/images/hero/contact.jpg',
    focus: '70% center',
  },
  brands: {
    image: '/images/hero/brands.jpg',
    focus: '70% center',
  },
};

/**
 * HeroBackground — Unified Midnight Navy (#0F1A41) full-bleed hero backdrop
 * with directional gradient scrim, bottom navy blend, and subtle grain texture.
 */
export default function HeroBackground({ variant = 'solutions', image, focus, showGrain = true }) {
  const config = HERO_VARIANTS[variant] || HERO_VARIANTS.solutions;
  const src = image || config.image;
  const objectPosition = focus || config.focus;

  return (
    <>
      <div className="page-hero__media" aria-hidden="true">
        <img
          src={src}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition }}
        />
      </div>
      <div className="page-hero__overlay" aria-hidden="true" />
      {showGrain && <div className="page-hero__grain" aria-hidden="true" />}
    </>
  );
}

export { HERO_VARIANTS };
