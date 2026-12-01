'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
import {
  PRICING_TIERS,
  BillingCycle,
  formatTierPrice,
} from '../lib/workflow-engine';
import {
  MagneticButton,
  EASE_PRECISION,
  SPRING_TACTILE,
} from './MotionPrimitives';
import type { ModalIntent } from './ActionModals';

interface PricingSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export default function PricingSection({ onOpenModal }: PricingSectionProps) {
  const [cycle, setCycle] = useState<BillingCycle>('monthly');

  return (
    <section id="pricing" className="bg-white py-20 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: EASE_PRECISION }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#11131A]">Predictable pricing</span>
            <span className="block text-[#606575]">at any scale.</span>
          </h2>

          <div className="mt-7 inline-flex items-center p-1 rounded-full bg-[#F4F6FB] border border-[#E6E9F2]">
            <button
              type="button"
              onClick={() => setCycle('monthly')}
              aria-pressed={cycle === 'monthly'}
              className={`relative px-5 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                cycle === 'monthly'
                  ? 'text-[#11131A]'
                  : 'text-[#606575] hover:text-[#11131A]'
              }`}
            >
              {cycle === 'monthly' && (
                <motion.span
                  layoutId="pricing-billing-thumb"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white border border-[#E5E8F2] shadow-[0_3px_10px_rgba(17,19,26,0.06)]"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>

            <button
              type="button"
              onClick={() => setCycle('annual')}
              aria-pressed={cycle === 'annual'}
              className={`relative px-5 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                cycle === 'annual'
                  ? 'text-[#11131A]'
                  : 'text-[#606575] hover:text-[#11131A]'
              }`}
            >
              {cycle === 'annual' && (
                <motion.span
                  layoutId="pricing-billing-thumb"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white border border-[#E5E8F2] shadow-[0_3px_10px_rgba(17,19,26,0.06)]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <span>Annual</span>
                <span className="font-mono text-[11px] font-medium text-[#4F46E5]">
                  -20%
                </span>
              </span>
            </button>
          </div>
        </motion.div>

        <div className="mt-10 grid lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const price = formatTierPrice(tier, cycle);
            const isPopular = Boolean(tier.popular);

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.05,
                  ease: EASE_PRECISION,
                  y: SPRING_TACTILE,
                }}
                className={`rounded-2xl flex flex-col overflow-hidden transition-[border-color,box-shadow] ${
                  isPopular
                    ? 'bg-white border border-[#A5B4FC] shadow-[0_18px_48px_-18px_rgba(79,70,229,0.18)]'
                    : 'bg-white border border-[#E5E8F2] hover:border-[#CFD6EC]'
                }`}
              >
                <div
                  className="p-6 sm:p-7 border-b border-[#EAEDF6]"
                  style={
                    isPopular
                      ? {
                          background:
                            'linear-gradient(135deg, rgba(224,231,255,0.6) 0%, rgba(255,255,255,0.92) 55%, rgba(253,236,226,0.7) 100%)',
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#11131A]">
                      {tier.name}
                    </h3>
                    {isPopular && (
                      <span className="rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#3730A3] bg-white/90 border border-[#C7D2FE] whitespace-nowrap">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#606575]">
                    {tier.tagline}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`${tier.id}-${cycle}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: EASE_PRECISION }}
                        className="inline-block text-4xl font-semibold tracking-[-0.035em] text-[#11131A] tabular-nums"
                      >
                        {price.display}
                      </motion.span>
                    </AnimatePresence>
                    <span className="font-mono text-xs text-[#606575]">
                      {price.period}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] text-[#4F46E5] min-h-[16px]">
                    {price.savingsNote ?? '\u00A0'}
                  </p>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <ul className="space-y-3 flex-1">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#3C4152]"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular ? 'text-[#4F46E5]' : 'text-[#606575]'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {isPopular ? (
                    <MagneticButton
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          mode: 'start',
                          planName: tier.name,
                        })
                      }
                      className="mt-7 w-full rounded-full py-3 px-5 text-sm font-medium transition-[filter,box-shadow] whitespace-nowrap cursor-pointer text-white bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
                    >
                      {tier.ctaLabel}
                    </MagneticButton>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          mode: tier.id === 'enterprise' ? 'demo' : 'start',
                          planName: tier.name,
                        })
                      }
                      className="mt-7 w-full rounded-full py-3 px-5 text-sm font-medium transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 text-[#11131A] bg-white border border-[#E5E8F2] hover:bg-[#F9FAFD] hover:border-[#D5DAEB] active:scale-[0.99]"
                    >
                      {tier.ctaLabel}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
