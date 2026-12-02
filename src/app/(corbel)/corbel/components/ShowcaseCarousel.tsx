'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AllocationModel,
  SHOWCASE_SLIDES,
  formatSlideCounter,
} from '../lib/corbel-data';
import { PhotoWithFallback, SectionIndex } from './CorbelMarks';
import { ARCH_EASE, HairlineRule, MaskedLines } from './MotionPrimitives';

interface ShowcaseCarouselProps {
  onSelectModelForAllocation: (model: AllocationModel) => void;
}

export function ShowcaseCarousel({
  onSelectModelForAllocation,
}: ShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      id="systems"
      aria-labelledby="architecture-heading"
      className="bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <SectionIndex index="02" label="ARCHITECTURE" tone="light" />
          <h2
            id="architecture-heading"
            className="mt-5 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.03em] leading-[1.08]"
          >
            <MaskedLines
              stagger={0.07}
              lines={[
                {
                  content: 'compute reimagined, engineered',
                  className: 'text-[#111315]',
                },
                {
                  content: 'for sovereign direct-to-chip scale',
                  className: 'text-[#9CA3AF]',
                },
              ]}
            />
          </h2>
        </div>

        {/* 12-Column Interactive Feature Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left 5 Columns: Vertical Numbered System List with layoutId rail */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <HairlineRule tone="light" />
              <div
                role="tablist"
                aria-label="Core architecture subsystems"
                aria-orientation="vertical"
                className="divide-y divide-[#111315]/10"
              >
                {SHOWCASE_SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  const num = String(index + 1).padStart(2, '0');
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(index)}
                      className={`group relative w-full text-left py-5 pl-5 pr-4 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111315] ${
                        isActive ? 'bg-[#F6F6F7]' : 'hover:bg-[#F6F6F7]/60'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-system-rail"
                          aria-hidden="true"
                          transition={{ duration: 0.38, ease: ARCH_EASE }}
                          className="absolute left-0 inset-y-0 w-[2px] bg-[#111315]"
                        />
                      )}

                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span
                            className={`font-mono text-[12px] tabular-nums shrink-0 ${
                              isActive
                                ? 'text-[#111315] font-medium'
                                : 'text-[#9CA3AF]'
                            }`}
                          >
                            {num}
                          </span>
                          <span
                            className={`text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] transition-colors ${
                              isActive
                                ? 'text-[#111315]'
                                : 'text-[#5A616A] group-hover:text-[#111315]'
                            }`}
                          >
                            {slide.title}
                          </span>
                        </div>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 stroke-[1.75] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? 'text-[#111315] opacity-100'
                              : 'text-[#5A616A] opacity-0 group-hover:opacity-60 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p
                        className={`mt-1.5 pl-7 font-mono text-[11px] tracking-[0.02em] ${
                          isActive ? 'text-[#5A616A]' : 'text-[#9CA3AF]'
                        }`}
                      >
                        {slide.spec}
                      </p>
                    </button>
                  );
                })}
              </div>
              <HairlineRule tone="light" delay={0.12} />
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <p className="text-[13px] leading-[1.55] text-[#5A616A] max-w-xs">
                Built for sustained 120kW rack loads—merging hydro-cooled physics
                with hardware-enforced data residency.
              </p>
              <span
                data-testid="showcase-counter"
                className="font-mono text-[12px] text-[#111315] tabular-nums shrink-0"
              >
                {formatSlideCounter(activeIndex, SHOWCASE_SLIDES.length)}
              </span>
            </div>
          </div>

          {/* Right 7 Columns: Sharp Unrotated Architectural Frame + Crossfading Telemetry */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] w-full rounded-lg overflow-hidden bg-[#0B0D0F] border border-[#111315]/12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{
                    opacity: 0,
                    scale: 1.04,
                    clipPath: 'inset(0% 0% 4% 0%)',
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    clipPath: 'inset(0% 0% 0% 0%)',
                  }}
                  exit={{ opacity: 0, clipPath: 'inset(3% 0% 0% 0%)' }}
                  transition={{ duration: 0.45, ease: ARCH_EASE }}
                  className="absolute inset-0 will-change-transform"
                >
                  <PhotoWithFallback
                    src={currentSlide.image}
                    alt={currentSlide.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 760px"
                    fallbackLabel={currentSlide.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top-left subtle mono index */}
              <div className="absolute top-5 left-5 z-10 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                <span className="tabular-nums">
                  {formatSlideCounter(activeIndex, SHOWCASE_SLIDES.length)}
                </span>
                <span aria-hidden="true" className="inline-block h-px w-6 bg-white/40" />
                <span>SUBSYSTEM TELEMETRY</span>
              </div>

              {/* Bottom Flush Mono Telemetry Overlay */}
              <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-[#0B0D0F]/75 backdrop-blur-md px-5 py-4 sm:px-6 sm:py-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: ARCH_EASE }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <h3
                        data-testid="showcase-title"
                        className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-white"
                      >
                        {currentSlide.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-white/75">
                        {currentSlide.spec}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectModelForAllocation(currentSlide.allocationModel)
                      }
                      aria-label={`Request allocation for ${currentSlide.title}`}
                      className="group inline-flex items-center gap-2 rounded-sm bg-white px-3.5 py-2 text-[12px] font-medium text-[#111315] hover:bg-[#E5E7EB] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Specify System</span>
                      <span
                        aria-hidden="true"
                        className="relative flex h-3.5 w-3.5 items-center justify-center overflow-hidden"
                      >
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 stroke-[1.75] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-4 group-hover:-translate-y-4"
                        />
                        <ArrowUpRight
                          aria-hidden="true"
                          className="absolute h-3.5 w-3.5 stroke-[1.75] -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                        />
                      </span>
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
