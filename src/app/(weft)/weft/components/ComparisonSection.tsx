'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Minus, Check } from 'lucide-react';
import { EASE_PRECISION } from './MotionPrimitives';

const COMPARISON_ROWS = [
  {
    dimension: 'Retries',
    fragile: 'Unbounded token loops',
    weft: 'Capped backoff + dead-letter queue',
  },
  {
    dimension: 'Tool calls',
    fragile: 'Unvalidated free-text args',
    weft: 'Strict Zod & JSON schemas',
  },
  {
    dimension: 'Debugging',
    fragile: 'Scattered stdout logs',
    weft: 'Step trace & single-node replay',
  },
  {
    dimension: 'Permissions',
    fragile: 'Static admin API keys',
    weft: 'Ephemeral tokens + human gates',
  },
];

export default function ComparisonSection() {
  return (
    <section className="bg-[#F9FAFD] py-20 border-y border-[#E6E9F2]">
      <div className="max-w-[1280px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: EASE_PRECISION }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#11131A]">Why teams outgrow</span>
            <span className="block text-[#606575]">ad-hoc agent scripts.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, delay: 0.05, ease: EASE_PRECISION }}
          className="mt-10 rounded-2xl bg-white border border-[#E6E9F2] overflow-hidden"
        >
          {/* Column Headers (Desktop) */}
          <div className="hidden md:grid md:grid-cols-12 border-b border-[#E6E9F2] bg-[#FAFBFD] text-xs font-mono">
            <div className="md:col-span-3 px-6 py-3.5 text-[#606575]">
              Capability
            </div>
            <div className="md:col-span-4 px-6 py-3.5 text-[#606575]">
              Prompt Chains
            </div>
            <div className="md:col-span-5 px-6 py-3.5 bg-[#F5F7FF] border-l border-[#E0E7FF] text-[#4F46E5] font-medium">
              Weft Runtime
            </div>
          </div>

          <div className="divide-y divide-[#EAEDF6]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.dimension}
                className="grid grid-cols-1 md:grid-cols-12 items-center"
              >
                <div className="md:col-span-3 px-6 pt-4 pb-1 md:py-4 text-xs font-mono font-medium text-[#606575]">
                  {row.dimension}
                </div>
                <div className="md:col-span-4 px-6 py-1.5 md:py-4 flex items-center gap-2.5 text-sm text-[#606575]">
                  <Minus
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#9AA0B4] shrink-0"
                  />
                  <span>{row.fragile}</span>
                </div>
                <div className="md:col-span-5 px-6 pt-1.5 pb-4 md:py-4 md:bg-[#F8F9FF]/70 md:border-l md:border-[#EAEEFE] flex items-center gap-2.5 text-sm font-medium text-[#11131A]">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white shrink-0"
                  >
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span>{row.weft}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
