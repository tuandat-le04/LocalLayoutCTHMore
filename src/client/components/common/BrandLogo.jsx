import React from 'react';

/**
 * BrandLogo — Official CityHouse wordmark synchronized across Header & Footer.
 */
export default function BrandLogo({ size = 'header', className = '' }) {
  const isFooter = size === 'footer';

  return (
    <span className={`inline-flex flex-col items-center select-none group ${className}`.trim()}>
      <span
        className={`font-sans font-bold text-white uppercase leading-tight group-hover:text-white/95 transition-colors ${
          isFooter
            ? 'tracking-[0.16em] text-xl sm:text-2xl'
            : 'tracking-[0.14em] sm:tracking-[0.16em] text-[15px] sm:text-xl md:text-2xl'
        }`}
      >
        CITYHOUSE
      </span>
      <span
        className={`mt-0.5 border border-white/70 rounded uppercase text-white/90 font-medium whitespace-nowrap leading-none group-hover:border-white transition-colors ${
          isFooter
            ? 'px-2 py-0.5 text-[8.5px] tracking-[0.18em]'
            : 'px-1.5 sm:px-2 py-0.5 text-[7px] sm:text-[8.5px] tracking-[0.14em] sm:tracking-[0.18em]'
        }`}
      >
        APARTMENT - HOTEL - OFFICE
      </span>
    </span>
  );
}
