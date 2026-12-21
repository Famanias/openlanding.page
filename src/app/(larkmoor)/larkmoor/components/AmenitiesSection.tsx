'use client';

import React from 'react';
import { AMENITIES } from '../lib/larkmoor-data';
import { AssetFrame } from './AssetFrame';
import { ContourRule, Reveal } from './Reveal';

interface AmenitiesSectionProps {
  images: Record<string, string>;
}

export function AmenitiesSection({ images }: AmenitiesSectionProps) {
  const [clubhouse, caddie, range, terrace] = AMENITIES;

  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="bg-[#F5F2EA] text-[#12231B] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 lg:pr-24">
        <ContourRule tone="light" className="mb-10 sm:mb-12" />

        <Reveal className="mb-12 sm:mb-16 max-w-xl">
          <p className="font-mono-telemetry mb-3 text-[11px] sm:text-[12px] text-[#7C5A14]">
            ON THE GROUNDS
          </p>
          <h2 id="amenities-heading" className="larkmoor-h2 text-[#12231B]">
            Built for long days.
          </h2>
        </Reveal>

        {/* Row 1: 7fr / 5fr desktop asymmetric bento */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[7fr_5fr] lg:gap-10">
          {[clubhouse, caddie].map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="larkmoor-card flex flex-col">
                <div className="overflow-hidden border border-[#D7D2C4]">
                  <AssetFrame
                    filename={item.asset}
                    src={images[item.asset]}
                    alt={item.alt}
                    aspect={item.aspectRatio}
                    tone="light"
                    plateLabel={`GROUNDS 0${idx + 1}`}
                    sizes={idx === 0 ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 42vw'}
                    imgClassName="card-media-zoom"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-[26px] leading-tight font-medium text-[#12231B]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-[#475A50]">{item.subline}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Row 2: 5fr / 7fr desktop asymmetric bento */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[5fr_7fr] lg:gap-10">
          {[range, terrace].map((item, idx) => (
            <Reveal key={item.id} delayMs={140 + idx * 70}>
              <article className="larkmoor-card flex flex-col">
                <div className="overflow-hidden border border-[#D7D2C4]">
                  <AssetFrame
                    filename={item.asset}
                    src={images[item.asset]}
                    alt={item.alt}
                    aspect={item.aspectRatio}
                    tone="light"
                    plateLabel={`GROUNDS 0${idx + 3}`}
                    sizes={idx === 0 ? '(max-width: 1024px) 100vw, 42vw' : '(max-width: 1024px) 100vw, 58vw'}
                    imgClassName="card-media-zoom"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-[26px] leading-tight font-medium text-[#12231B]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-[#475A50]">{item.subline}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
