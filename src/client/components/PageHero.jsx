import React from 'react';
import HeroBackground from './HeroBackground.jsx';

/**
 * PageHero — Shared hero section used across CityHouse More inner/navbar pages.
 * Unifies Midnight Navy base, full-bleed photography, directional overlay,
 * balanced typography, and rose-gold (#B9887B) accent system.
 */
export default function PageHero({
  variant = 'solutions',
  image,
  focus,
  scale,
  eyebrow,
  title,
  description,
  actions,
  children,
  className = '',
  showGrain = true,
}) {
  return (
    <section
      className={`page-hero font-sans ${className}`.trim()}
      style={focus ? { '--hero-focus': focus } : undefined}
    >
      <HeroBackground variant={variant} image={image} focus={focus} scale={scale} showGrain={showGrain} />
      <div className="page-hero__inner">
        {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
        {title && <h1 className="page-hero__title">{title}</h1>}
        {description && <p className="page-hero__desc">{description}</p>}
        {actions && <div className="page-hero__actions">{actions}</div>}
        {children}
      </div>
    </section>
  );
}
