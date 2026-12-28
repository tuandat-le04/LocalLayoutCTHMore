import React from 'react';

/**
 * Renders a milestone year label (e.g. "2009" or "2024 - Hiện tại") with
 * lining tabular numerals and a balanced scale for range suffixes so all
 * milestones align evenly across breakpoints.
 */
const NUMERIC_STYLE = {
  fontVariantNumeric: 'lining-nums tabular-nums',
  fontFeatureSettings: '"lnum" 1, "tnum" 1',
};

export default function TimelineYear({
  year,
  className = '',
  suffixClassName = '',
  inline = false,
}) {
  const match = String(year || '').match(/^(\d{4})\s*[-–]\s*(.+)$/);

  if (!match) {
    return (
      <span style={NUMERIC_STYLE} className={`lining-nums tabular-nums ${className}`}>
        {year}
      </span>
    );
  }

  const [, baseYear, suffix] = match;

  if (inline) {
    return (
      <span
        style={NUMERIC_STYLE}
        className={`inline-flex items-baseline justify-center gap-1 whitespace-nowrap leading-none lining-nums tabular-nums ${className}`}
      >
        <span>{baseYear}</span>
        <span className={`text-[0.54em] font-normal tracking-normal leading-none opacity-80 ${suffixClassName}`}>
          – {suffix}
        </span>
      </span>
    );
  }

  return (
    <span
      style={NUMERIC_STYLE}
      className={`inline-flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-0.5 sm:gap-1.5 leading-none lining-nums tabular-nums ${className}`}
    >
      <span>{baseYear}</span>
      <span className={`text-[9px] sm:text-[11px] md:text-[14px] font-normal tracking-normal leading-none opacity-80 whitespace-nowrap ${suffixClassName}`}>
        – {suffix}
      </span>
    </span>
  );
}
