'use client';

import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PRICING_TIERS,
  getTierPriceDisplay,
  type BillingMode,
  type TierId,
} from '../lib/talus-data';
import { SpecularCard } from './SpecularCard';

interface PricingSectionProps {
  onSelectTier: (tierId: TierId) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  const [billingMode, setBillingMode] = useState<BillingMode>('lease');
  const prefersReduced = Boolean(useReducedMotion());
  const isOutright = billingMode === 'buy';

  return (
    <section id="pricing" className="max-w-[1180px] mx-auto px-6 py-24">
      {/* Centered Section Header */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="font-mono text-xs text-[#93C5FD] tracking-wide">
          Pricing
        </p>
        <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-white leading-[1.12] text-balance">
          Choose the node that fits your perimeter.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-400">
          Flat appliance pricing. Zero per-token metering.
        </p>

        {/* Interactive Lease Monthly / Buy Outright Toggle */}
        <div className="mt-8 inline-flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setBillingMode('lease')}
            className={`text-sm font-medium transition-colors cursor-pointer ${
              !isOutright ? 'text-white' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Lease Monthly
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isOutright}
            aria-label="Toggle between Lease Monthly and Buy Outright pricing"
            onClick={() =>
              setBillingMode((prev) => (prev === 'lease' ? 'buy' : 'lease'))
            }
            className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full border p-1 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
              isOutright
                ? 'justify-end bg-[#2563EB]/85 border-[#60A5FA]/60'
                : 'justify-start bg-white/[0.08] border-white/[0.16]'
            }`}
          >
            <motion.span
              layout
              layoutId="pricing-toggle-thumb"
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 420, damping: 32 }
              }
              className="inline-block h-5 w-5 rounded-full bg-white shadow-sm"
            />
          </button>

          <button
            type="button"
            onClick={() => setBillingMode('buy')}
            className={`inline-flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer ${
              isOutright ? 'text-white' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <span>Buy Outright</span>
            <span className="px-2 py-0.5 rounded-md bg-[#1E3A8A]/45 border border-[#60A5FA]/35 text-[11px] font-mono text-[#BFDBFE]">
              Save 20%
            </span>
          </button>
        </div>
      </motion.div>

      {/* 3-Column Appliance Tier Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-12 items-stretch">
        {PRICING_TIERS.map((tier, idx) => {
          const price = getTierPriceDisplay(tier, billingMode);
          const isFeatured = Boolean(tier.featured);
          const isStaticPrice = tier.leaseMonthlyPrice === null;

          return (
            <SpecularCard
              key={tier.id}
              testId={`pricing-card-${tier.id}`}
              featured={isFeatured}
              delay={idx * 0.07}
              className="p-7 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 min-h-[28px]">
                  <h3 className="text-[17px] font-medium tracking-[-0.02em] text-white whitespace-nowrap">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span className="px-2.5 py-0.5 rounded-md bg-[#2563EB]/20 border border-[#60A5FA]/45 text-[11px] font-mono text-[#DBEAFE] whitespace-nowrap shrink-0">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed min-h-[44px]">
                  {tier.tagline}
                </p>

                {/* Price Block with smooth vertical digit swap */}
                <div className="mt-6 pb-6 border-b border-white/[0.08]">
                  <div className="relative overflow-hidden min-h-[44px] flex items-baseline">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.div
                        key={isStaticPrice ? `${tier.id}-static` : `${tier.id}-${billingMode}`}
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-baseline gap-1"
                      >
                        <span className="font-mono tabular-nums text-4xl font-medium tracking-[-0.03em] text-white">
                          {price.primary}
                        </span>
                        {price.cadence && (
                          <span className="text-sm text-slate-400">
                            {price.cadence}
                          </span>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    {price.subnote}
                  </p>
                </div>

                {/* Spec List */}
                <ul className="mt-6 space-y-3">
                  {tier.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check
                        className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectTier(tier.id)}
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
                  isFeatured
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#60A5FA] hover:from-[#1D4ED8] hover:to-[#93C5FD] text-white shadow-[0_0_24px_rgba(59,130,246,0.45)]'
                    : 'bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.14] text-white'
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </SpecularCard>
          );
        })}
      </div>
    </section>
  );
}
