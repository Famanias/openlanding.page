'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ENTRIES } from '../../data/elevateData';
import { EASE_ARCHITECTURAL } from '../../lib/motionTokens';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

/**
 * Calm daylight centered FAQ band with architectural disclosure transitions
 * and full keyboard/screen-reader accessibility.
 */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ENTRIES[0].id);
  const prefersReducedMotion = useSafeReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top-Center Intro */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--navy)]">
            Straight answers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Timelines, previews, launch setup, and ownership.
          </p>
        </div>

        {/* Centered Accordion */}
        <div className="mx-auto mt-10 max-w-3xl sm:mt-12">
          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {FAQ_ENTRIES.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                return (
                  <div key={item.id} className="py-1">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left cursor-pointer group"
                    >
                      <span className="font-display text-base font-semibold leading-snug text-[var(--navy)] transition-colors group-hover:text-[var(--accent-deep)] sm:text-[17px]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                            : 'border-[var(--border-control)] bg-white text-[var(--navy)]'
                        }`}
                      >
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.22,
                            ease: EASE_ARCHITECTURAL,
                          }}
                          className="inline-flex"
                        >
                          <Plus className="h-4 w-4" strokeWidth={2} />
                        </motion.span>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.26,
                            ease: EASE_ARCHITECTURAL,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-10 text-sm leading-[1.68] text-[var(--ink-secondary)] max-w-[64ch]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}
