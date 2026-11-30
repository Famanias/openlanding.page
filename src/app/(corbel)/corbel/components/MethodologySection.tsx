'use client';

import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { METHODOLOGY_ITEMS } from '../lib/corbel-data';
import { PhotoWithFallback, SectionIndex } from './CorbelMarks';
import { ARCH_EASE, HairlineRule, MaskedLines } from './MotionPrimitives';

export function MethodologySection() {
  const [activeId, setActiveId] = useState<string>(METHODOLOGY_ITEMS[0].id);
  const activeItem =
    METHODOLOGY_ITEMS.find((item) => item.id === activeId) ??
    METHODOLOGY_ITEMS[0];

  return (
    <section
      id="cooling"
      aria-labelledby="methodology-heading"
      className="bg-[#F6F6F7] py-24 lg:py-32 border-t border-[#111315]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <SectionIndex index="05" label="METHODOLOGY" tone="light" />
          <h2
            id="methodology-heading"
            className="mt-5 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.03em] leading-[1.08]"
          >
            <MaskedLines
              stagger={0.07}
              lines={[
                {
                  content: 'We are committed to operating',
                  className: 'text-[#111315]',
                },
                {
                  content: 'transparent, and physics-first compute.',
                  className: 'text-[#9CA3AF]',
                },
              ]}
            />
          </h2>
        </div>

        {/* 2-Column Asymmetric Split: 5 cols visual / 7 cols accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 cols: Synchronized Tall Twilight Visual */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full rounded-md overflow-hidden bg-[#0B0D0F] border border-[#111315]/12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: ARCH_EASE }}
                  className="absolute inset-0 will-change-transform"
                >
                  <PhotoWithFallback
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 540px"
                    fallbackLabel={activeItem.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Flush Bottom Mono Telemetry Strip */}
              <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-[#0B0D0F]/75 backdrop-blur-md px-5 py-3.5">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: ARCH_EASE }}
                    data-testid="methodology-badge"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-white/90 tabular-nums"
                  >
                    {activeItem.indexLabel} · {activeItem.shortTag}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Intro Note + 4-Item Smooth-Height Hairline Accordion */}
          <div className="lg:col-span-7 flex flex-col">
            <p className="text-[15px] leading-[1.65] text-[#5A616A] max-w-xl pb-8">
              Every corbel cluster is engineered from substation switchgear to
              silicon cold plate as a unified sovereign thermal system—built for
              deterministic throughput under strict regulatory mandates.
            </p>
            <HairlineRule tone="light" />

            <div className="divide-y divide-[#111315]/10">
              {METHODOLOGY_ITEMS.map((item, idx) => {
                const isOpen = item.id === activeId;
                const panelId = `methodology-panel-${item.id}`;

                return (
                  <div key={item.id} className="py-6">
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111315] rounded-sm"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-mono text-[12px] text-[#5A616A] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`text-xl sm:text-[24px] font-medium tracking-[-0.025em] transition-colors duration-200 ${
                            isOpen
                              ? 'text-[#111315]'
                              : 'text-[#111315]/65 group-hover:text-[#111315]'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors duration-200 ${
                          isOpen
                            ? 'border-[#111315] bg-[#111315] text-white'
                            : 'border-[#111315]/20 text-[#111315] group-hover:border-[#111315]/50'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 stroke-[1.75]" />
                        ) : (
                          <Plus className="h-4 w-4 stroke-[1.75]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: ARCH_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pl-9 pr-12 pt-4">
                            <p className="text-[15px] leading-[1.65] text-[#5A616A] max-w-2xl">
                              {item.description}
                            </p>
                            <p className="mt-4 font-mono text-[12px] text-[#111315] tabular-nums">
                              {item.metricNote}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
            <HairlineRule tone="light" delay={0.1} />
          </div>
        </div>
      </div>
    </section>
  );
}
