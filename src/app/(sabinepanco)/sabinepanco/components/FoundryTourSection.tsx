'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FOUNDRY_STAGES } from '../lib/catalog-data';

export default function FoundryTourSection() {
  const [activeStage, setActiveStage] = useState(0);
  const stageRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-idx'));
            if (!Number.isNaN(idx)) {
              setActiveStage(idx);
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.1,
      }
    );

    stageRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = FOUNDRY_STAGES[activeStage] ?? FOUNDRY_STAGES[0];

  return (
    <section
      id="gilmer-shop"
      aria-labelledby="foundry-heading"
      className="bg-[#121113] text-[#F5F1E9] py-20 sm:py-24 border-t border-[#F5F1E9]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Left 4:5 Workshop Photo Frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              data-reveal="forge-wipe"
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#211D1B] border border-[#F5F1E9]/14"
            >
              {FOUNDRY_STAGES.map((stage, idx) => {
                const isCurrent = idx === activeStage;
                return (
                  <div
                    key={stage.index}
                    aria-hidden={!isCurrent}
                    style={{
                      clipPath: isCurrent
                        ? 'inset(0% 0% 0% 0%)'
                        : idx < activeStage
                        ? 'inset(0% 0% 100% 0%)'
                        : 'inset(100% 0% 0% 0%)',
                      transition:
                        'clip-path 620ms var(--ease-wipe), opacity 420ms var(--ease-temper)',
                      opacity: isCurrent ? 1 : 0.2,
                    }}
                    className="absolute inset-0"
                  >
                    <img
                      src={stage.image}
                      alt={stage.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${stage.imagePosition}`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#121113]/85 via-transparent to-[#121113]/20"
                    />
                  </div>
                );
              })}

              <div className="absolute bottom-5 left-5 right-5 z-10">
                <span className="font-foundry-mono text-xs text-[#C88A1E]">
                  {current.index} / 04 <span aria-hidden="true">·</span>{' '}
                  {current.metric}
                </span>
                <p className="font-serif-display text-xl sm:text-2xl font-semibold text-[#F5F1E9] mt-1">
                  {current.title}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Concise Heading + 4 Interactive Bench Steps */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <p className="font-foundry-mono text-xs tracking-[0.12em] text-[#C88A1E]">
                02 · Gilmer Foundry
              </p>
              <h2
                id="foundry-heading"
                data-reveal="mask-rise"
                className="font-serif-display font-semibold text-3xl sm:text-5xl leading-[1.03] tracking-[-0.02em] text-[#F5F1E9] text-balance"
              >
                <span className="reveal-line">
                  Pressed, riveted, and baked{' '}
                  <em className="italic font-semibold text-[#C88A1E]">
                    in Gilmer.
                  </em>
                </span>
              </h2>
            </div>

            <div className="divide-y divide-[#F5F1E9]/14 border-y border-[#F5F1E9]/14">
              {FOUNDRY_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.index}
                    ref={(el) => {
                      stageRefs.current[idx] = el;
                    }}
                    type="button"
                    data-stage-idx={idx}
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => setActiveStage(idx)}
                    className={`group w-full text-left py-6 sm:py-7 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A1E] ${
                      isActive ? 'opacity-100' : 'opacity-60 hover:opacity-95'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                      <div className="flex items-baseline gap-3.5 transition-transform duration-200 group-hover:translate-x-1">
                        <span className="font-foundry-mono text-sm font-bold text-[#C88A1E]">
                          {stage.index}.
                        </span>
                        <h3 className="font-serif-display text-2xl font-semibold text-[#F5F1E9]">
                          {stage.title}
                        </h3>
                      </div>
                      <span className="font-foundry-mono text-xs text-[#B8AFA5] shrink-0">
                        {stage.metric}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[#E9E2D4]/80 leading-relaxed pl-0 sm:pl-8 max-w-xl">
                      {stage.description}
                    </p>

                    <div className="mt-4 pl-0 sm:pl-8">
                      <div className="h-[2px] w-full bg-[#F5F1E9]/10 overflow-hidden">
                        <div
                          className="h-full bg-[#C88A1E] origin-left transition-transform duration-500"
                          style={{
                            transform: isActive ? 'scaleX(1)' : 'scaleX(0.1)',
                          }}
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
