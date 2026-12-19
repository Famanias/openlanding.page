'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteImage } from '../components/SiteImage';
import { CountUpMetric } from '../components/CountUpMetric';
import { SITE_INSTALLATIONS, SiteInstallation } from '../lib/thermal-config';

interface InstallationsSectionProps {
  onOpenDossier: (site: SiteInstallation) => void;
}

export function InstallationsSection({ onOpenDossier }: InstallationsSectionProps) {
  return (
    <section
      id="installations"
      aria-labelledby="installations-heading"
      className="relative bg-[#1C1A18] text-[#F6F2EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <p className="font-mono text-[12px] font-semibold tracking-[0.16em] uppercase text-[#85807A]">
            05 · Commissioned Yard &amp; Lakeside Builds
          </p>
          <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#85807A] tabular-nums">
            Helical Piers · Armored 240V · Single-Morning Crane Set
          </p>
        </div>
        <div
          data-reveal="rule-draw"
          className="h-[1px] w-full bg-[#F6F2EB]/14 mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <h2
              id="installations-heading"
              data-reveal="mask-rise"
              className="font-display font-light text-[#F6F2EB] tracking-[-0.025em] leading-[1.0] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.3rem, 4.2vw, 3.9rem)' }}
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--line-i': 0 } as React.CSSProperties}>
                  Anchored to bedrock,
                </span>
              </span>
              <span className="block overflow-clip">
                <span
                  className="reveal-line italic text-[#F4EFE8]/90"
                  style={{ '--line-i': 1 } as React.CSSProperties}
                >
                  commissioned in one morning.
                </span>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t border-[#F6F2EB]/14 pt-5 lg:border-t-0 lg:pt-0">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                Avg Crane Set
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#F6F2EB] tabular-nums">
                <CountUpMetric value={4.5} decimals={1} suffix=" hr" />
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                Helical Shaft
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#F6F2EB] tabular-nums">
                <CountUpMetric value={14} suffix=" cm" />
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                Min Rated
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#7BC4D4] tabular-nums">
                <CountUpMetric value={-29} suffix=" °C" />
              </p>
            </div>
          </div>
        </div>

        {/* 3 Real-World Commissioned Build Rows */}
        <div className="border-t border-[#F6F2EB]/14">
          {SITE_INSTALLATIONS.map((site, idx) => (
            <article
              key={site.id}
              data-reveal="cascade-tilt"
              style={{ '--i': idx } as React.CSSProperties}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-10 sm:py-12 border-b border-[#F6F2EB]/14 items-center transition-colors hover:bg-[#F6F2EB]/[0.025] px-2 -mx-2"
            >
              {/* 16:10 Landscape Site Photo with horizontal photo-wipe */}
              <div
                data-reveal="photo-wipe-x"
                className="lg:col-span-5 aspect-[16/10] w-full overflow-hidden bg-[#121110]"
              >
                <SiteImage
                  src={site.image}
                  alt={site.imageAlt}
                  fallbackTone="charred"
                  className={`reveal-img h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${site.imageFocus}`}
                />
              </div>

              {/* Site Engineering Specifications */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase text-[#85807A]">
                  <span className="text-[#D45B2A] font-semibold">Build {site.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{site.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{site.coordinates}</span>
                </div>

                <h3 className="font-display text-3xl sm:text-[34px] font-light leading-[1.1] text-[#F6F2EB]">
                  {site.title}
                </h3>

                <p className="text-[14px] sm:text-[15px] leading-[1.68] text-[#F6F2EB]/74">
                  {site.architectNote}
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2 font-mono text-[12px]">
                  <div>
                    <dt className="text-[#85807A] inline">Foundation: </dt>
                    <dd className="text-[#F6F2EB]/88 inline">{site.pierDepthCm} cm piers / plinth</dd>
                  </div>
                  <div>
                    <dt className="text-[#85807A] inline">Rigging: </dt>
                    <dd className="text-[#F6F2EB]/88 inline tabular-nums">
                      {site.craneDurationHours}-hour crane set
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[#85807A] inline">Power: </dt>
                    <dd className="text-[#F6F2EB]/88 inline">{site.electrical}</dd>
                  </div>
                </dl>
              </div>

              {/* Dossier Slide-Over Trigger */}
              <div className="lg:col-span-2 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onOpenDossier(site)}
                  aria-label={`Open Site Dossier for ${site.title}`}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 border border-[#F6F2EB]/22 text-[13px] font-medium text-[#F6F2EB] hover:border-[#D45B2A] hover:bg-[#D45B2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Open Site Dossier</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:hidden shrink-0"
                    aria-hidden="true"
                  />
                  <ArrowUpRight
                    className="w-4 h-4 hidden group-hover:inline-block shrink-0"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
