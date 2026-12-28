import React from 'react';

/**
 * Formats a metric value so trailing units (e.g., "Tỷ", "B VND") scale
 * proportionally next to the numeric figure without breaking 3-column mobile layout.
 */
function renderStatValue(rawValue) {
  const str = String(rawValue || '').trim();
  const unitMatch = str.match(/^([0-9.,+]+)\s+(.+)$/);
  if (unitMatch) {
    return (
      <>
        <span>{unitMatch[1]}</span>
        <span className="text-[0.62em] font-normal ml-1">{unitMatch[2]}</span>
      </>
    );
  }
  const attachedUnitMatch = str.match(/^([0-9.,]+)([A-Za-z]+)(?:\s+(.+))?$/);
  if (attachedUnitMatch) {
    const unit = attachedUnitMatch[3]
      ? `${attachedUnitMatch[2]} ${attachedUnitMatch[3]}`
      : attachedUnitMatch[2];
    return (
      <>
        <span>{attachedUnitMatch[1]}</span>
        <span className="text-[0.62em] font-normal ml-0.5">{unit}</span>
      </>
    );
  }
  return str;
}

/**
 * Minimalist 3-column hero stats strip matching ProjectsPage's quick stats design.
 * Supports "dark" (Midnight Navy PageHero) and "light" (Warm Linen HomePage Hero).
 */
export default function HeroStatsStrip({
  items = [],
  variant = 'dark',
  className = '',
  ariaLabel,
}) {
  const isLight = variant === 'light';
  const lineClass = isLight
    ? 'border-[#0F1A41]/25 divide-[#0F1A41]/25'
    : 'border-white/25 divide-white/25';
  const valueColorClass = isLight ? 'text-[#8A5A3D]' : 'text-[#B9887B]';
  const labelColorClass = isLight ? 'text-[#0F1A41]/70' : 'text-white/70';

  return (
    <div
      aria-label={ariaLabel}
      className={`grid grid-cols-3 border-t divide-x ${lineClass} pt-5 sm:pt-6 font-sans ${className}`.trim()}
    >
      {items.map((item, idx) => (
        <div
          key={item.id || item.label || idx}
          className="min-w-0 px-2.5 sm:px-6 first:pl-0 last:pr-0"
        >
          <div
            className={`font-serif text-[19px] sm:text-3xl lg:text-4xl font-normal ${valueColorClass} tracking-tight leading-none whitespace-nowrap`}
          >
            {renderStatValue(item.value)}
          </div>
          <div
            className={`font-sans text-[9.5px] sm:text-[11px] font-bold ${labelColorClass} mt-1.5 uppercase tracking-[0.06em] sm:tracking-wider leading-snug`}
          >
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
