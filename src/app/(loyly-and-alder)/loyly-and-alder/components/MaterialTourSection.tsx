'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SiteImage } from '../components/SiteImage';
import { MATERIAL_STAGES } from '../lib/thermal-config';

export function MaterialTourSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Scroll-linked stage progression while sticky gallery holds left viewport
  useEffect(() => {
    const nodes = stageRefs.current.filter((n): n is HTMLButtonElement => Boolean(n));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target) {
          const idx = Number(visible[0].target.getAttribute('data-stage-index'));
          if (!Number.isNaN(idx)) {
            setActiveIndex(idx);
          }
        }
      },
      { rootMargin: '-34% 0px -38% 0px', threshold: [0.3, 0.65] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const currentStage = MATERIAL_STAGES[activeIndex] ?? MATERIAL_STAGES[0];

  return (
    <section
      id="materials"
      aria-labelledby="materials-heading"
      className="relative bg-[#E6ECF0] text-[#171615] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Index & Hairline Rule */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <p className="font-mono text-[12px] font-semibold tracking-[0.16em] uppercase text-[#5C666E]">
            04 · Four-Stage Material Macro Tour
          </p>
          <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#5C666E] tabular-nums">
            Stage {currentStage.index} of 04 · {currentStage.title}
          </p>
        </div>
        <div
          data-reveal="rule-draw"
          className="h-[1px] w-full bg-[#171615]/14 mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky 4:5 Material Macro Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div
              data-reveal="photo-wipe"
              data-testid="material-stage-viewer"
              data-active-stage={currentStage.id}
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#171615]"
            >
              {MATERIAL_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={stage.id}
                    aria-hidden={!isActive}
                    className="absolute inset-0 transition-[clip-path,opacity] duration-700"
                    style={{
                      transitionTimingFunction: 'var(--ease-wipe)',
                      clipPath: isActive ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                      opacity: isActive ? 1 : 0,
                      zIndex: isActive ? 2 : 1,
                    }}
                  >
                    <SiteImage
                      src={stage.image}
                      alt={stage.imageAlt}
                      fallbackTone="glacial"
                      className={`h-full w-full object-cover transition-transform duration-1000 ${stage.cropClass}`}
                    />
                  </div>
                );
              })}

              {/* Scrim + Macro Technical Caption */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#121110]/90 via-[#121110]/45 to-transparent p-6 text-[#F6F2EB]">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase text-[#F6F2EB]/75">
                  <span>Material Specimen {currentStage.index}</span>
                  <span className="text-[#7BC4D4]">Macro Study</span>
                </div>
                <p className="mt-2 font-display text-2xl font-light text-[#F6F2EB]">
                  {currentStage.title}
                </p>
                <p className="mt-1 font-mono text-[12px] text-[#F6F2EB]/80 tabular-nums">
                  {currentStage.detailMetric}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Headline + 4 Interactive / Scroll-Tracked Material Stages */}
          <div className="lg:col-span-7">
            <h2
              id="materials-heading"
              data-reveal="mask-rise"
              className="font-display font-normal text-[#171615] tracking-[-0.025em] leading-[1.02] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.6rem)' }}
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--line-i': 0 } as React.CSSProperties}>
                  Built for thirty winters,
                </span>
              </span>
              <span className="block overflow-clip">
                <span
                  className="reveal-line italic font-light text-[#171615]/82"
                  style={{ '--line-i': 1 } as React.CSSProperties}
                >
                  zero veneers or plastic sealers.
                </span>
              </span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.68] text-[#171615]/75 max-w-xl">
              Scroll or select any layer below to inspect the four structural materials separating
              minus-twenty snowdrifts from 92 °C interior timber.
            </p>

            <div className="mt-10 border-t border-[#171615]/14">
              {MATERIAL_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    ref={(el) => {
                      stageRefs.current[idx] = el;
                    }}
                    type="button"
                    data-stage-index={idx}
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group w-full text-left py-8 sm:py-10 border-b border-[#171615]/14 transition-transform duration-300 cursor-pointer ${
                      isActive ? 'translate-x-1.5' : 'hover:translate-x-1.5'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="space-y-2.5 max-w-xl">
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] tracking-[0.12em] uppercase">
                          <span
                            className={`font-semibold tabular-nums ${
                              isActive ? 'text-[#D45B2A]' : 'text-[#5C666E]'
                            }`}
                          >
                            {stage.index} /
                          </span>
                          <span className="text-[#5C666E]">{stage.subtitle}</span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-[30px] leading-[1.15] font-normal text-[#171615]">
                          {stage.title}
                        </h3>

                        <p className="text-[14px] sm:text-[15px] leading-[1.68] text-[#171615]/75">
                          {stage.description}
                        </p>

                        <p className="pt-1 font-mono text-[12px] text-[#2B7A8C] tabular-nums">
                          {stage.specLine}
                        </p>
                      </div>

                      <div className="shrink-0 pt-2 hidden sm:block">
                        <span
                          className={`block h-[2px] transition-all duration-300 ${
                            isActive
                              ? 'w-12 bg-[#D45B2A]'
                              : 'w-6 bg-[#171615]/25 group-hover:w-10 group-hover:bg-[#171615]/55'
                          }`}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
