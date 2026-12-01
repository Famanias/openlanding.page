'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SEASONS, type SeasonId } from '../lib/solway';
import {
  EDITORIAL_EASE,
  EditorialPhoto,
  HairlineRule,
  ScrubbedCurtain,
  WordReveal,
} from './EditorialPrimitives';

export default function SeasonsStage() {
  const [activeId, setActiveId] = useState<SeasonId>('solstice');
  const activeSeason = SEASONS.find((s) => s.id === activeId) ?? SEASONS[1];

  return (
    <section
      id="seasons"
      className="relative scroll-mt-20 overflow-hidden bg-[#0D0F0D]"
    >
      <HairlineRule />

      {/* Subtle radial olive-moss atmospheric bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5C6350]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 py-24 lg:px-10 lg:py-32">
        {/* Top Center Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#A3A69E] uppercase">
            Provisions &amp; Weather
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.02em] text-[#F4F2EC] sm:text-5xl [text-wrap:balance]">
            <WordReveal text="Every season reshapes the house." step={0.055} />
          </h2>

          {/* Centered 4-Tab Smoked-Glass Season Switcher */}
          <div
            role="tablist"
            aria-label="Select season provisions and daylight profile"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/[0.12] bg-[#141714]/65 p-1.5 backdrop-blur-xl"
          >
            {SEASONS.map((season) => {
              const isActive = season.id === activeSeason.id;
              return (
                <button
                  key={season.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(season.id)}
                  className={`relative whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F2EC]/70 ${
                    isActive
                      ? 'text-[#0D0E0D]'
                      : 'text-[#A3A69E] hover:text-[#F4F2EC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="season-tab"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#F2EFE9]"
                    />
                  )}
                  <span className="relative z-10">{season.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Synchronized 12-Column Editorial Stage */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Columns: Scrubbed Curtain Photo + Crossfading Seasonal Image & Telemetry */}
          <div className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111311] lg:col-span-6 lg:aspect-auto lg:min-h-[460px]">
            <ScrubbedCurtain
              className="h-full w-full"
              radiusPx={16}
              maxInsetPct={10}
              parallaxPct={6}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSeason.id}
                  initial={{ opacity: 0.15, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.15, scale: 0.99 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                  className="relative h-full w-full"
                >
                  <EditorialPhoto
                    src={activeSeason.image}
                    alt={activeSeason.imageAlt}
                    fallbackTitle={activeSeason.tabLabel}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${activeSeason.imageOverlayClass}`}
                  />
                </motion.div>
              </AnimatePresence>
            </ScrubbedCurtain>

            {/* Smoked-Glass Daylight & Weather Telemetry Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`telemetry-${activeSeason.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                data-testid="season-telemetry"
                className="absolute inset-x-4 bottom-4 z-10 rounded-xl border border-white/[0.14] bg-[#141714]/75 p-4 backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:p-5"
              >
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.12em] text-[#A3A69E] uppercase">
                      Daylight
                    </span>
                    <span className="mt-1 block font-mono text-sm font-medium tabular-nums text-[#F4F2EC]">
                      {activeSeason.telemetry.daylight}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.12em] text-[#A3A69E] uppercase">
                      Mean Temp
                    </span>
                    <span className="mt-1 block font-mono text-sm font-medium tabular-nums text-[#F4F2EC]">
                      {activeSeason.telemetry.meanTemp}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.12em] text-[#A3A69E] uppercase">
                      Tide / Wind
                    </span>
                    <span className="mt-1 block font-mono text-sm font-medium text-[#F4F2EC]">
                      {activeSeason.telemetry.tideWind}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.12em] text-[#A3A69E] uppercase">
                      Hearth Ready
                    </span>
                    <span className="mt-1 block font-mono text-sm font-medium text-[#F4F2EC]">
                      {activeSeason.telemetry.hearthReady}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 6 Columns: Seasonal Essay & Sequential Hairline-Divided Provisioning Ledger */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${activeSeason.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#7D856E] uppercase">
                    {activeSeason.tabLabel}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl sm:text-[36px] font-normal leading-[1.18] tracking-[-0.015em] text-[#F4F2EC] [text-wrap:balance]">
                    {activeSeason.headline}
                  </h3>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#A3A69E]">
                    {activeSeason.atmosphere}
                  </p>
                </div>

                <div className="mt-8">
                  <HairlineRule immediate delay={0.05} />
                  {activeSeason.provisions.map((item, idx) => (
                    <div key={item.category}>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.08 + idx * 0.08,
                          ease: EDITORIAL_EASE,
                        }}
                        className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                      >
                        <div className="font-mono text-[11px] tracking-[0.12em] text-[#72766D] uppercase sm:col-span-4 sm:pt-0.5">
                          {item.category}
                        </div>
                        <div className="sm:col-span-8">
                          <h4 className="font-serif text-xl font-normal text-[#F4F2EC]">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-[#A3A69E]">
                            {item.detail}
                          </p>
                        </div>
                      </motion.div>
                      <HairlineRule immediate delay={0.12 + idx * 0.08} />
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <HairlineRule delay={0.1} />
    </section>
  );
}
