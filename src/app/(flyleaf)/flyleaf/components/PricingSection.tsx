'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { PRICING_TIERS } from '../lib/flyleaf-data';
import {
  calculatePricing,
  type BillingCycle,
  type PricingTierId,
} from '../lib/flyleaf-logic';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  EditorialTiltCard,
  SectionCurtain,
} from './EditorialMotion';

interface PricingSectionProps {
  onSelectPlan: (tier: PricingTierId, billing: BillingCycle) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('annual');

  return (
    <section id="pricing" className="bg-[#FBFBF8] py-18 sm:py-22 scroll-mt-20">
      <SectionCurtain className="max-w-[1100px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="text-center max-w-xl mx-auto"
        >
          <p className="font-mono text-[11px] tracking-[0.12em] text-[#5F736B] uppercase">
            04 · Transparent Pricing
          </p>
          <h2 className="mt-3 font-serif text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] font-normal text-[#15362B] text-balance">
            Simple pricing by{' '}
            <em className="italic font-normal text-[#5F736B]">
              active contacts.
            </em>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.55] text-[#43554D]">
            Never pay for dormant contacts. Every plan includes a 14-day free trial.
          </p>

          {/* Monthly / Annual Billing Toggle */}
          <div className="mt-7 inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE4DF] p-1">
            {(
              [
                { id: 'monthly', label: 'Monthly' },
                { id: 'annual', label: 'Annual (Save 20%)' },
              ] as const
            ).map((option) => {
              const isSelected = billing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setBilling(option.id)}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40 ${
                    isSelected
                      ? 'text-[#FBFBF8]'
                      : 'text-[#4C6158] hover:text-[#15362B]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="billing-thumb"
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#15362B]"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3-Column Pricing Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const calc = calculatePricing(tier.id, billing);
            const isFeatured = Boolean(tier.featured);

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="h-full"
              >
                <EditorialTiltCard
                  maxTilt={2}
                  sheen={isFeatured ? 'dark' : 'light'}
                  className={`h-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-shadow ${
                    isFeatured
                      ? 'bg-[#15362B] text-[#FBFBF8] border border-[#15362B] shadow-[0_24px_48px_-16px_rgba(21,54,43,0.34)]'
                      : 'bg-white text-[#15362B] border border-[#DCE4DF] hover:shadow-[0_16px_36px_-18px_rgba(21,54,43,0.14)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-[26px] font-normal tracking-[-0.02em]">
                        {tier.name}
                      </h3>
                      {isFeatured && (
                        <span className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-[#C7DBD1]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2 text-[13.5px] leading-[1.55] ${
                        isFeatured ? 'text-[#C7DBD1]' : 'text-[#5F736B]'
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="font-serif text-[46px] leading-none tracking-[-0.03em]">
                        <AnimatedCounter value={`$${calc.monthlyPrice}`} />
                      </span>
                      <span
                        className={`text-[13.5px] ${
                          isFeatured ? 'text-[#B5CEC2]' : 'text-[#5F736B]'
                        }`}
                      >
                        /mo
                      </span>
                    </div>

                    <p
                      className={`mt-2 font-mono text-[11.5px] tabular-nums ${
                        isFeatured ? 'text-[#B5CEC2]' : 'text-[#5F736B]'
                      }`}
                    >
                      {billing === 'annual' ? (
                        <AnimatedCounter
                          value={`Billed annually · Save $${calc.annualSavings}/yr`}
                        />
                      ) : (
                        'Billed monthly · Cancel anytime'
                      )}
                    </p>

                  <div
                    className={`my-6 h-px ${
                      isFeatured ? 'bg-[#285042]' : 'bg-[#EAEFEA]'
                    }`}
                  />

                  <p
                    className={`text-[13px] font-medium ${
                      isFeatured ? 'text-[#E6EFEA]' : 'text-[#15362B]'
                    }`}
                  >
                    {tier.contactsLimit}
                  </p>

                  <ul className="mt-4 space-y-3">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13.5px] leading-snug"
                      >
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isFeatured ? 'text-[#9CC0AF]' : 'text-[#15362B]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isFeatured ? 'text-[#E6EFEA]' : 'text-[#3B4E46]'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.id, billing)}
                  className={`mt-8 w-full rounded-full py-3 px-5 text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                    isFeatured
                      ? 'bg-[#FBFBF8] hover:bg-[#E6EFEA] text-[#15362B] focus-visible:ring-[#FBFBF8] focus-visible:ring-offset-[#15362B]'
                      : 'bg-[#15362B] hover:bg-[#1E4A3B] text-[#FBFBF8] focus-visible:ring-[#15362B]'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
                </EditorialTiltCard>
              </motion.div>
            );
          })}
        </div>
      </SectionCurtain>
    </section>
  );
}
