'use client';

import React, { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { COURSE_HOLES } from '../lib/larkmoor-data';
import { useMediaQuery } from '../hooks/use-media-query';
import { AssetFrame } from './AssetFrame';
import { ContourRule, Reveal } from './Reveal';

interface CourseSectionProps {
  images: Record<string, string>;
  flyoverVideoSrc?: string;
}

export function CourseSection({ images, flyoverVideoSrc }: CourseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playFlyover, setPlayFlyover] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeHole = COURSE_HOLES[activeIndex];
  const canPlayFlyover = Boolean(
    activeHole.hasFlyoverVideo && flyoverVideoSrc && !reducedMotion
  );

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setPlayFlyover(false);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowRight') {
      next = (idx + 1) % COURSE_HOLES.length;
    } else if (e.key === 'ArrowLeft') {
      next = (idx - 1 + COURSE_HOLES.length) % COURSE_HOLES.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = COURSE_HOLES.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="course"
      aria-labelledby="course-heading"
      className="bg-[#0E241C] text-[#F4F1E8] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 lg:pr-24">
        <ContourRule tone="dark" className="mb-10 sm:mb-12" />

        <div className="mb-10 flex flex-col gap-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-xl">
            <p className="font-mono-telemetry mb-3 text-[11px] sm:text-[12px] text-[#C99A3B]">
              THE COURSE · 7,180 YARDS
            </p>
            <h2 id="course-heading" className="larkmoor-h2 text-[#F4F1E8]">
              Eighteen holes on Gorse Bluff.
            </h2>
          </Reveal>

          {/* Accessible role="tablist" with sliding brass active pill */}
          <Reveal delayMs={70}>
            <div
              role="tablist"
              aria-label="Signature holes"
              className="relative grid grid-cols-3 border border-[#244839] bg-[#163529] p-1 w-full sm:w-[410px]"
            >
              {/* Sliding brass active indicator */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] bg-[#C99A3B] transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
                }}
              />

              {COURSE_HOLES.map((hole, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={hole.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`tab-${hole.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`panel-${hole.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectTab(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative z-10 whitespace-nowrap px-3 py-2.5 text-center font-mono-telemetry text-[11px] sm:text-[12px] transition-colors duration-200 cursor-pointer ${
                      selected
                        ? 'text-[#0E241C] font-medium'
                        : 'text-[#A9BDB2] hover:text-[#F4F1E8]'
                    }`}
                  >
                    {hole.tabLabel}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Framed 16:9 Hole Plate with Crossfade + Parallax + Guaranteed Dark Bottom Scrim */}
        <Reveal delayMs={140}>
          <div
            id={`panel-${activeHole.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeHole.id}`}
            className="relative overflow-hidden border border-[#244839] bg-[#163529]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <div
                data-parallax="course"
                className="h-[112%] w-full -mt-[4%] will-change-transform"
              >
                <div key={activeHole.id} className="animate-hole-crossfade h-full w-full">
                  <AssetFrame
                    filename={activeHole.asset}
                    src={images[activeHole.asset]}
                    alt={activeHole.alt}
                    aspect="fill"
                    tone="dark"
                    plateLabel={`HOLE ${activeHole.number} · ${activeHole.name.toUpperCase()}`}
                    filenamePlacement="top"
                    sizes="(max-width: 1024px) 100vw, 1200px"
                    className="h-full w-full"
                  />
                </div>
              </div>

              {/* Optional Hole 18 Flyover Video Layer (only when file is present) */}
              {canPlayFlyover && playFlyover && flyoverVideoSrc && (
                <video
                  src={flyoverVideoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 z-10 h-full w-full object-cover"
                />
              )}

              {/* Guaranteed Dark Bottom Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[58%]"
                style={{
                  background:
                    'linear-gradient(to top, rgba(14,36,28,0.88) 0%, rgba(14,36,28,0.42) 55%, transparent 100%)',
                }}
              />

              {/* Bottom Telemetry & 1-line Caption */}
              <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                <div>
                  <p className="font-mono-telemetry text-[11px] sm:text-[12px] text-[#C99A3B]">
                    HOLE {activeHole.number} · {activeHole.telemetry}
                  </p>
                  <p className="mt-1.5 font-display text-[24px] sm:text-[32px] leading-snug text-[#F4F1E8]">
                    {activeHole.caption}
                  </p>
                </div>

                {canPlayFlyover && (
                  <button
                    type="button"
                    onClick={() => setPlayFlyover((prev) => !prev)}
                    className="larkmoor-tactile inline-flex items-center gap-2 self-start sm:self-end border border-[#C99A3B]/60 bg-[#0E241C]/80 px-4 py-2 font-mono-telemetry text-[11px] text-[#F4F1E8] hover:border-[#C99A3B] cursor-pointer"
                  >
                    {playFlyover ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#C99A3B]" aria-hidden="true" />
                        <span>Pause Flyover</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#C99A3B]" aria-hidden="true" />
                        <span>Hole 18 Flyover</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
