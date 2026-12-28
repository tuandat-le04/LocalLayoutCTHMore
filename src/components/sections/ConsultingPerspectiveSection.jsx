import React from 'react';

/**
 * Architectural editorial section for the 3 consulting pages
 * (Investment, Renovation, and Operations/Model).
 * Uses clean hairline typography, warm ivory/linen surfaces (#FFFEFB / #F4EFEA),
 * midnight navy ink (#0F1A41), and muted terracotta accents (#8A5A3D / #B9887B)
 * without heavy card/form stacking or overlaid image badges.
 */
export default function ConsultingPerspectiveSection({
  eyebrow,
  titleLine1,
  titleLine2,
  leadCopy,
  subCopy,
  items = [],
  itemsLayout = 'rows',
  image,
  imageAlt,
  imageCaption,
  metrics = [],
  captionLabel,
  captionNote,
  quoteTitle,
  quoteMeta,
  quoteText,
  quotePoints = [],
}) {
  return (
    <section className="py-10 md:py-16 bg-[#FFFEFB] text-[#0F1A41] border-b border-[#0F1A41]/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Editorial Narrative & Hairline Principles */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.22em] text-[#8A5A3D] font-bold mb-3.5">
              <span className="w-6 h-[1px] bg-[#B9887B]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-[38px] font-normal text-[#0F1A41] leading-[1.18] tracking-tight">
              {titleLine1}
              <br />
              <span className="italic text-[#8A5A3D]">{titleLine2}</span>
            </h2>

            <div className="my-5 h-[1px] w-12 bg-[#B9887B]/75" aria-hidden="true" />

            <div className="space-y-2.5 mb-6">
              <p className="text-sm sm:text-[15px] text-[#0F1A41]/72 leading-[1.65] font-light">
                {leadCopy}
              </p>
              <p className="text-sm sm:text-[15px] text-[#0F1A41]/90 leading-[1.65] font-normal">
                {subCopy}
              </p>
            </div>

            {itemsLayout === 'grid' ? (
              <div className="grid grid-cols-2 border-t border-[#0F1A41]/12">
                {items.map((item, idx) => (
                  <div
                    key={item.num || item.title || idx}
                    className={`py-3.5 sm:py-5 border-b border-[#0F1A41]/12 group ${
                      idx % 2 === 0
                        ? 'pr-3.5 sm:pr-6 border-r border-[#0F1A41]/12'
                        : 'pl-3.5 sm:pl-6'
                    }`}
                  >
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-serif text-xs sm:text-sm font-light text-[#B9887B] tabular-nums">
                        {item.num || String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-serif text-sm sm:text-[17px] font-medium text-[#0F1A41] group-hover:text-[#8A5A3D] transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[11px] sm:text-[13.5px] text-[#0F1A41]/68 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border-t border-b border-[#0F1A41]/12 divide-y divide-[#0F1A41]/12">
                {items.map((item, idx) => (
                  <div
                    key={item.num || item.title || idx}
                    className="py-4 sm:py-5 flex items-baseline gap-5 sm:gap-7 group"
                  >
                    <span className="font-serif text-xl sm:text-2xl font-light text-[#B9887B] shrink-0 w-7 tabular-nums">
                      {item.num || String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-[17px] sm:text-lg font-medium text-[#0F1A41] group-hover:text-[#8A5A3D] transition-colors mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13.5px] text-[#0F1A41]/68 leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Clean Photography + Hairline Metrics + Editorial Pull-Quote */}
          <div className="lg:col-span-6">
            <figure className="m-0">
              <div className="relative rounded-xl overflow-hidden bg-[#E9E1D2] aspect-[16/10] group">
                <img
                  src={image}
                  alt={imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              {imageCaption && (
                <figcaption className="mt-3 flex items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.18em] text-[#0F1A41]/55 font-medium">
                  <span>{imageCaption}</span>
                  <span className="h-[1px] flex-1 bg-[#0F1A41]/10 hidden sm:block" aria-hidden="true" />
                  <span className="text-[#8A5A3D] font-semibold shrink-0">CITYHOUSE MORE</span>
                </figcaption>
              )}
            </figure>

            {metrics.length > 0 ? (
              <div className="grid grid-cols-3 border-t border-b border-[#0F1A41]/12 divide-x divide-[#0F1A41]/12 py-4 sm:py-5 mt-5">
                {metrics.map((m, idx) => (
                  <div key={idx} className="px-3 sm:px-5 first:pl-0 last:pr-0">
                    <div className="font-serif text-2xl sm:text-3xl font-light text-[#0F1A41] leading-none mb-1.5 tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A5A3D] leading-snug">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : captionNote ? (
              <div className="border-t border-b border-[#0F1A41]/12 py-4 mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                {captionLabel && (
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8A5A3D] shrink-0">
                    {captionLabel}
                  </span>
                )}
                <span className="text-xs sm:text-[13px] text-[#0F1A41]/75 font-light">
                  {captionNote}
                </span>
              </div>
            ) : null}

            <div className="mt-6 border-l-2 border-[#B9887B] pl-5 py-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8A5A3D]">
                  {quoteTitle}
                </span>
                {quoteMeta && (
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#0F1A41]/45">
                    {quoteMeta}
                  </span>
                )}
              </div>

              <blockquote className="font-serif text-[14px] sm:text-[15px] italic text-[#0F1A41]/85 leading-[1.65] mb-3">
                {quoteText}
              </blockquote>

              {quotePoints.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[11.5px] text-[#0F1A41]/65 font-normal">
                  {quotePoints.map((pt, idx) => (
                    <span key={idx} className="inline-flex items-center gap-2">
                      <span className="w-3 h-[1px] bg-[#B9887B]" aria-hidden="true" />
                      <span>{pt}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
