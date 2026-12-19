'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BOOKING_FORMATS, BookingFormatId } from '../lib/larkmoor-data';
import { AssetFrame } from './AssetFrame';
import { ContourRule, Reveal } from './Reveal';

interface FormatsSectionProps {
  images: Record<string, string>;
  selectedFormat: BookingFormatId;
  onSelectFormat: (formatId: BookingFormatId) => void;
}

export function FormatsSection({
  images,
  selectedFormat,
  onSelectFormat,
}: FormatsSectionProps) {
  return (
    <section
      id="formats"
      aria-labelledby="formats-heading"
      className="bg-[#F5F2EA] text-[#12231B] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 lg:pr-24">
        <ContourRule tone="light" className="mb-10 sm:mb-12" />

        <Reveal className="mb-12 sm:mb-16 max-w-2xl">
          <p className="font-mono-telemetry mb-3 text-[11px] sm:text-[12px] text-[#7C5A14]">
            THREE FORMATS
          </p>
          <h2 id="formats-heading" className="larkmoor-h2 text-[#12231B]">
            One tee time, or the whole estate.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {BOOKING_FORMATS.map((item, idx) => {
            const isSelected = selectedFormat === item.id;
            return (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article
                  data-reticle="select"
                  className="larkmoor-card group relative flex flex-col"
                >
                  {/* Top brass hairline reveal */}
                  <div
                    aria-hidden="true"
                    className={`card-top-rule mb-3 h-[1.5px] w-full bg-[#C99A3B] ${
                      isSelected ? '!opacity-100 !scale-x-100' : ''
                    }`}
                  />

                  {/* Locked 3:4 Photo Container */}
                  <div className="overflow-hidden border border-[#D7D2C4]">
                    <AssetFrame
                      filename={item.asset}
                      src={images[item.asset]}
                      alt={item.alt}
                      aspect="3/4"
                      tone="light"
                      plateLabel={`FORMAT 0${idx + 1}`}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      imgClassName="card-media-zoom"
                    />
                  </div>

                  {/* Caption directly on solid #F5F2EA for max contrast */}
                  <div className="flex flex-1 flex-col pt-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[28px] leading-tight font-medium text-[#12231B]">
                        {item.title}
                      </h3>
                      <span className="font-mono-telemetry text-[11px] text-[#7C5A14] whitespace-nowrap shrink-0">
                        {item.rateLabel}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#475A50]">
                      {item.summary}
                    </p>

                    {/* Single clickable control whose ::after stretches over the relative card */}
                    <div className="mt-5 pt-3 border-t border-[#D7D2C4]/80">
                      <button
                        type="button"
                        onClick={() => onSelectFormat(item.id)}
                        aria-label={`Select ${item.title} and jump to inquiry form`}
                        className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1F5C3F] group-hover:text-[#12231B] transition-colors cursor-pointer after:content-[''] after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-[#C99A3B]"
                      >
                        <span>Select</span>
                        <ArrowRight
                          className="card-arrow h-4 w-4 text-[#7C5A14]"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
