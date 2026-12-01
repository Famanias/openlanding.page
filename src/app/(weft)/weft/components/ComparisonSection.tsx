'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Minus, Check } from 'lucide-react';
import { EASE_PRECISION, SPRING_TACTILE } from './MotionPrimitives';

const FRAGILE_ITEMS = [
  {
    title: 'Unbounded retry loops burning tokens',
    detail:
      'While-loops call frontier models repeatedly on transient API timeouts with no cost ceiling or circuit breaker.',
  },
  {
    title: 'Unvalidated free-text tool arguments',
    detail:
      'Models pass malformed JSON or guessed IDs directly into production webhooks and database mutations.',
  },
  {
    title: 'Zero visibility when a 3 AM job fails',
    detail:
      'Scattered stdout logs make it impossible to see which prompt, tool payload, or branch caused a partial write.',
  },
  {
    title: 'Hardcoded API keys with full write access',
    detail:
      'Every step inherits a static admin secret with no per-tool scoping or human sign-off before external actions.',
  },
];

const WEFT_ITEMS = [
  {
    title: 'Exponential backoff + dead-letter queues',
    detail:
      'Deterministic retry policies isolate failing nodes automatically and cap step budgets before spend drifts.',
  },
  {
    title: 'Strict typed JSON contracts on every tool',
    detail:
      'Runtime schema validation verifies arguments and outputs at every boundary before any connector fires.',
  },
  {
    title: 'Full step-by-step replay & latency traces',
    detail:
      'Inspect exact prompts, model versions, and millisecond timings, then replay from the failed step only.',
  },
  {
    title: 'Per-tool scoped permissions + human gates',
    detail:
      'Issue ephemeral least-privilege tokens per step and pause stateful runs for Slack or web approval.',
  },
];

export default function ComparisonSection() {
  return (
    <section className="bg-[#F9FAFD] py-24 border-y border-[#E6E9F2]">
      <div className="max-w-[1280px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_PRECISION }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono font-medium text-[#4F46E5] tracking-[0.02em]">
            Architecture Comparison
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#11131A]">Why teams outgrow</span>
            <span className="block text-[#606575]">ad-hoc agent scripts.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Card: Muted Neutral Slate */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_PRECISION }}
            className="bg-white/70 border border-[#E6E9F2] rounded-2xl p-8 flex flex-col"
          >
            <div className="pb-5 border-b border-[#EAEDF6]">
              <span className="font-mono text-xs text-[#606575]">
                Ad-hoc Scripts
              </span>
              <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#4C5266]">
                Fragile Prompt Chains
              </h3>
            </div>

            <ul className="mt-6 space-y-5 flex-1">
              {FRAGILE_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.045,
                    ease: EASE_PRECISION,
                  }}
                  className="flex items-start gap-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#F1F3F9] border border-[#E2E6F2] text-[#606575] shrink-0"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#3C4152]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#606575] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Card: Elevated Iris-Accented Frosted Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: EASE_PRECISION,
              y: SPRING_TACTILE,
            }}
            className="bg-white border border-[#C7D2FE] rounded-2xl p-8 shadow-[0_12px_36px_-12px_rgba(79,70,229,0.12)] hover:shadow-[0_20px_48px_-14px_rgba(79,70,229,0.18)] transition-shadow flex flex-col"
          >
            <div className="pb-5 border-b border-[#EAEFFF]">
              <span className="font-mono text-xs text-[#4F46E5]">
                Production Runtime
              </span>
              <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#11131A]">
                Weft State-Machine Agents
              </h3>
            </div>

            <ul className="mt-6 space-y-5 flex-1">
              {WEFT_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.06 + idx * 0.05,
                    ease: EASE_PRECISION,
                  }}
                  className="flex items-start gap-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex items-center justify-center h-6 w-6 rounded-full bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_4px_10px_-2px_rgba(79,70,229,0.45)] shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#11131A]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#606575] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
