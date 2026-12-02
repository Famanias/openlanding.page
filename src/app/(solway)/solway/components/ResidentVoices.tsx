'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  RESIDENT_VOICES,
  formatIndexNumber,
  getNextResidentIndex,
} from '../lib/solway';
import { EDITORIAL_EASE, HairlineRule } from './EditorialPrimitives';

export default function ResidentVoices() {
  const [state, setState] = useState<{ index: number; direction: number }>({
    index: 0,
    direction: 1,
  });
  const total = RESIDENT_VOICES.length;
  const activeVoice = RESIDENT_VOICES[state.index] ?? RESIDENT_VOICES[0];

  const handleStep = (delta: number) => {
    setState((prev) => ({
      index: getNextResidentIndex(prev.index, delta, total),
      direction: delta >= 0 ? 1 : -1,
    }));
  };

  return (
    <section
      id="residents"
      aria-label="Resident voices"
      className="scroll-mt-20 bg-[#0A0B0A] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        {/* Top Meta Row */}
        <div className="flex items-center justify-between gap-4 pb-6">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#72766D] uppercase">
            Resident Archive
          </span>

          <div className="flex items-center gap-4">
            <span
              data-testid="resident-counter"
              aria-live="polite"
              className="font-mono text-xs tabular-nums tracking-[0.12em] text-[#A3A69E]"
            >
              {formatIndexNumber(state.index)} / {formatIndexNumber(total - 1)}
            </span>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => handleStep(-1)}
                aria-label="Previous resident quote"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#E6E3DC] transition-colors duration-200 hover:border-white/[0.24] hover:bg-white/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F2EC]/70 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => handleStep(1)}
                aria-label="Next resident quote"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#E6E3DC] transition-colors duration-200 hover:border-white/[0.24] hover:bg-white/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F2EC]/70 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>
          </div>
        </div>
        <HairlineRule />

        {/* Main Directional Pull-Quote Stage */}
        <div className="mt-12 min-h-[260px] sm:min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={activeVoice.id}
              initial={{ opacity: 0, x: state.direction * 22 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: state.direction * -18 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            >
              <blockquote className="font-serif text-3xl font-normal leading-[1.22] tracking-[-0.015em] text-[#F4F2EC] sm:text-4xl lg:text-[42px] [text-wrap:balance]">
                “{activeVoice.quote}”
              </blockquote>

              <div className="mt-10">
                <HairlineRule immediate delay={0.12} />
                <figcaption className="flex flex-wrap items-center justify-between gap-4 pt-6">
                  <div className="flex flex-wrap items-center gap-2.5 text-sm">
                    <span className="font-medium text-[#F4F2EC]">
                      {activeVoice.name}
                    </span>
                    <span aria-hidden="true" className="text-[#72766D]">
                      ·
                    </span>
                    <span className="text-[#A3A69E]">{activeVoice.discipline}</span>
                  </div>
                  <div className="font-mono text-xs tracking-[0.06em] text-[#72766D]">
                    {activeVoice.sanctuary}, {activeVoice.season}
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
