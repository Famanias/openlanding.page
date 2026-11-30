'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Crosshair } from 'lucide-react';
import { MASONRY_STAGES } from '../lib/data';

export function MasonryTourSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const manualLockRef = useRef<boolean>(false);
  const lockTimerRef = useRef<number>(0);

  // Scroll-linked stage selection when user scrolls through the 4 stages
  useEffect(() => {
    const els = stageRefs.current.filter(Boolean) as HTMLButtonElement[];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (manualLockRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: '-38% 0px -46% 0px', threshold: 0.05 }
    );

    els.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      window.clearTimeout(lockTimerRef.current);
    };
  }, []);

  const handleSelectStage = (idx: number) => {
    manualLockRef.current = true;
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      manualLockRef.current = false;
    }, 1200);
    setActiveIndex(idx);
  };

  const currentStage = MASONRY_STAGES[activeIndex];

  return (
    <section
      id="masonry"
      aria-labelledby="masonry-heading"
      className="relative z-20 bg-[#E6E4DC] text-[#131714] border-t border-[#131714]/14"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#626961]">
            04 · Pinned Masonry &amp; Subgrade Macro Tour
          </span>
          <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#626961] tabular-nums">
            Stage {currentStage.index} of 04 · {currentStage.metric}
          </span>
        </div>
        <div data-reveal="rule-draw" className="mt-3 h-px w-full bg-[#131714]/16" />

        <div className="mt-10 max-w-3xl">
          <h2
            id="masonry-heading"
            data-reveal="mask-rise"
            className="font-serif text-[clamp(2rem,3.8vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.024em] text-[#131714] [text-wrap:balance]"
          >
            <span className="block overflow-clip">
              <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                Four layers below the terrace,
              </span>
            </span>
            <span className="block overflow-clip">
              <span className="reveal-line italic font-semibold text-[#B8532A]" style={{ '--i': 1 } as React.CSSProperties}>
                verified before stone sets.
              </span>
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left 4:5 Macro Photograph Frame with Cross-Clip Wipe */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              data-testid="masonry-macro-frame"
              data-active-stage={currentStage.id}
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#131714] border border-[#131714]/16"
            >
              {MASONRY_STAGES.map((stage, idx) => (
                <div
                  key={stage.id}
                  data-active={idx === activeIndex ? 'true' : 'false'}
                  className="macro-stage-frame absolute inset-0"
                >
                  <img
                    src={stage.imageSrc}
                    alt={stage.imageAlt}
                    data-prompt={stage.imagePrompt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  {/* Grade Laser Datum Overlay */}
                  <div
                    aria-hidden="true"
                    className="grade-laser-overlay absolute inset-0 flex flex-col justify-between p-4"
                  >
                    <div className="absolute inset-0 bg-[#131714]/25" />
                    <div
                      className="absolute left-0 right-0 top-[46%] h-[1.5px] bg-[#B8532A] shadow-[0_0_8px_rgba(184,83,42,0.85)]"
                      style={{ transform: 'rotate(2.4deg)' }}
                    />
                    <span className="relative inline-flex w-fit items-center gap-1.5 border border-[#B8532A] bg-[#131714]/90 px-2.5 py-1 font-mono text-[10px] text-[#F5F3EE] tabular-nums">
                      <Crosshair className="h-3 w-3 text-[#B8532A]" />
                      {stage.laserDatumLabel}
                    </span>
                    <span className="relative ml-auto border border-[#F5F3EE]/30 bg-[#131714]/88 px-2.5 py-1 font-mono text-[10px] text-[#E6E4DC] tabular-nums">
                      {stage.laserDepthLabel}
                    </span>
                  </div>
                </div>
              ))}

              {/* Bottom caption plate */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#131714]/92 via-[#131714]/65 to-transparent p-5 pt-12 text-[#F5F3EE]">
                <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#B8532A] tabular-nums">
                  {currentStage.index} / {currentStage.metric}
                </p>
                <p className="mt-1 font-serif text-[20px] font-semibold leading-snug">
                  {currentStage.title}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Interactive Masonry Stages */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#131714]/16">
            {MASONRY_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  type="button"
                  data-stage-index={idx}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => handleSelectStage(idx)}
                  className={`group relative flex w-full flex-col gap-3 border-b border-[#131714]/16 py-8 sm:py-10 text-left transition-transform duration-300 cursor-pointer ${
                    isActive ? 'translate-x-1.5' : 'hover:translate-x-1.5'
                  }`}
                >
                  {/* Expanding terracotta datum rule */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-[2px] bg-[#B8532A] transition-transform duration-300 origin-left w-full ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] tracking-[0.08em] uppercase tabular-nums">
                    <span className={isActive ? 'text-[#B8532A] font-semibold' : 'text-[#626961]'}>
                      {stage.index} / Stage Spec
                    </span>
                    <span className="text-[#131714]/75 font-medium">{stage.metric}</span>
                  </div>

                  <h3
                    className={`font-serif text-[26px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.02em] transition-colors ${
                      isActive ? 'text-[#131714]' : 'text-[#131714]/70 group-hover:text-[#131714]'
                    }`}
                  >
                    {stage.title}
                  </h3>

                  <p className="max-w-[58ch] text-[15px] leading-[1.64] text-[#131714]/82">
                    {stage.description}
                  </p>

                  <p className="font-mono text-[11px] tracking-[0.04em] text-[#626961]">
                    {stage.technicalNote}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
