'use client';

import React, { useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { SiteImage } from '../components/SiteImage';
import { CABIN_MODELS, CabinId, formatCurrency } from '../lib/thermal-config';

interface CabinSeriesSectionProps {
  loylyActive: boolean;
  onAddToBag: (cabinId: CabinId) => void;
  onConfigureCabin: (cabinId: CabinId) => void;
}

export function CabinSeriesSection({
  loylyActive,
  onAddToBag,
  onConfigureCabin,
}: CabinSeriesSectionProps) {
  const [expandedSpecs, setExpandedSpecs] = useState<Record<string, boolean>>({});

  const toggleSpec = (id: string) => {
    setExpandedSpecs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--card-mx', `${x}px`);
    e.currentTarget.style.setProperty('--card-my', `${y}px`);
  };

  return (
    <section
      id="cabins"
      aria-labelledby="cabins-heading"
      className="relative bg-[#121110] text-[#F6F2EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <p className="font-mono text-[12px] font-semibold tracking-[0.16em] uppercase text-[#85807A]">
            03 · Panoramic Cabin Series
          </p>
          <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#85807A]">
            Pre-Assembled · Crane-Ready · UL 875 Listed
          </p>
        </div>
        <div
          data-reveal="rule-draw"
          className="h-[1px] w-full bg-[#F6F2EB]/14 mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <h2
              id="cabins-heading"
              data-reveal="mask-rise"
              className="font-display font-light text-[#F6F2EB] tracking-[-0.025em] leading-[1.0] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.3rem, 4.2vw, 4rem)' }}
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--line-i': 0 } as React.CSSProperties}>
                  Three northern footprints,
                </span>
              </span>
              <span className="block overflow-clip">
                <span
                  className="reveal-line italic text-[#F4EFE8]/90"
                  style={{ '--line-i': 1 } as React.CSSProperties}
                >
                  framed for year-round heat.
                </span>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[15px] leading-[1.65] text-[#F6F2EB]/72 max-w-md lg:ml-auto">
              Each cabin arrives wired, glazed, and stone-charged from our Duluth timber hall.
              Inspect full timber &amp; electrical schedules or add directly to your build bag.
            </p>
          </div>
        </div>

        {/* 3-Column Cabin Architectural Grid */}
        <div className="cabin-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {CABIN_MODELS.map((cabin, idx) => {
            const isOpen = Boolean(expandedSpecs[cabin.id]);
            return (
              <article
                key={cabin.id}
                data-reveal="cascade-tilt"
                style={{ '--i': idx } as React.CSSProperties}
                onPointerMove={handleCardPointerMove}
                className={`cabin-card bg-[#1C1A18] border border-[#F6F2EB]/12 flex flex-col ${
                  idx === 1 ? 'lg:mt-8' : ''
                }`}
              >
                {/* 4:5 Aspect-Locked Architectural Photograph */}
                <div
                  data-reveal="photo-wipe"
                  className="relative aspect-[4/5] w-full overflow-hidden bg-[#121110]"
                >
                  <SiteImage
                    src={cabin.image}
                    alt={cabin.imageAlt}
                    fallbackTone="charred"
                    className={`cabin-photo reveal-img h-full w-full object-cover ${cabin.imageFocus}`}
                  />
                  {/* Subtle Löyly warmth veil when active */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                      loylyActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      background:
                        'linear-gradient(to top, rgba(212,91,42,0.18), rgba(244,239,232,0.06) 48%, transparent)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1C1A18] via-[#1C1A18]/45 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase text-[#F6F2EB]/85">
                    <span>{cabin.code}</span>
                    <span className="tabular-nums">{cabin.leadTimeWeeks}-Week Build</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[26px] leading-[1.15] font-normal text-[#F6F2EB]">
                      {cabin.name}
                    </h3>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] tabular-nums">
                    <span className="text-[#F09A75] font-semibold">
                      {formatCurrency(cabin.basePrice)}
                    </span>
                    <span className="text-[#85807A]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#F6F2EB]/78">{cabin.footprint}</span>
                    <span className="text-[#85807A]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#F6F2EB]/78">{cabin.defaultKw}</span>
                  </div>

                  <p className="mt-4 text-[14px] leading-[1.65] text-[#F6F2EB]/72">
                    {cabin.summary}
                  </p>

                  {/* Expandable grid-template-rows: 0fr -> 1fr Spec Drawer */}
                  <div className="mt-6 border-t border-[#F6F2EB]/12 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleSpec(cabin.id)}
                      aria-expanded={isOpen}
                      aria-controls={`specs-${cabin.id}`}
                      className="w-full flex items-center justify-between py-1.5 text-left font-mono text-[12px] tracking-[0.1em] uppercase text-[#F6F2EB]/85 hover:text-[#F6F2EB] transition-colors cursor-pointer"
                    >
                      <span>Timber &amp; Electrical Specs</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#D45B2A] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`specs-${cabin.id}`}
                      data-open={isOpen}
                      className="spec-accordion"
                    >
                      <div>
                        <dl className="pt-3 pb-2 space-y-2.5 border-t border-[#F6F2EB]/10 mt-2">
                          {cabin.specs.map((row) => (
                            <div
                              key={row.label}
                              className="flex items-baseline justify-between gap-4 text-[12px]"
                            >
                              <dt className="text-[#85807A]">{row.label}</dt>
                              <dd className="font-mono tabular-nums text-[#F6F2EB]/90 text-right">
                                {row.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 pt-5 border-t border-[#F6F2EB]/12 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onAddToBag(cabin.id)}
                      aria-label={`Add ${cabin.name} to build bag`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#D45B2A] text-[#F6F2EB] text-[13px] font-medium hover:bg-[#F6F2EB] hover:text-[#121110] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Add to Build Bag</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onConfigureCabin(cabin.id)}
                      aria-label={`Configure ${cabin.name} options`}
                      className="px-4 py-3 border border-[#F6F2EB]/22 text-[13px] font-medium text-[#F6F2EB]/88 hover:border-[#F6F2EB] hover:text-[#F6F2EB] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Configure
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Hairline Divider Closing Section 3 */}
        <div
          data-reveal="rule-draw"
          className="h-[1px] w-full bg-[#F6F2EB]/14 mt-20 sm:mt-24"
        />
      </div>
    </section>
  );
}
