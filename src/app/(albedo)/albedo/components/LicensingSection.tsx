'use client';

import { useMemo, useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import AsciiTerrainField from './AsciiTerrainField';
import {
  LicensingMode,
  PRICING_TIERS,
  calculateComputeEstimate,
} from '../lib/simulation';

interface LicensingSectionProps {
  onSelectTier: (tierName: string) => void;
  onOpenSandbox: () => void;
}

const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

const NODE_STEPS = [1, 2, 4, 8, 16] as const;

export default function LicensingSection({
  onSelectTier,
  onOpenSandbox,
}: LicensingSectionProps) {
  const [mode, setMode] = useState<LicensingMode>('cloud');
  const [gpuNodes, setGpuNodes] = useState<number>(1);

  const estimate = useMemo(
    () => calculateComputeEstimate(mode, gpuNodes),
    [mode, gpuNodes]
  );

  return (
    <section
      id="licensing"
      className="bg-white pt-20 lg:pt-28 pb-16 border-t border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Centered Header & Cloud/On-Premise Toggle */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#3B6FE8]">
            Compute Licensing
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#17191C]">Scale rollouts</span>
            <span className="block text-[#6B7280]">without GPU bottlenecks.</span>
          </h2>

          {/* Deployment Mode Toggle */}
          <div className="mt-7 inline-flex items-center gap-1 p-1.5 rounded-full bg-[#F4F6F9] border border-black/[0.06]">
            {(
              [
                { id: 'cloud', label: 'Cloud Cluster' },
                { id: 'onprem', label: 'On-Premise License' },
              ] as const
            ).map((opt) => {
              const selected = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setMode(opt.id)}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                    selected
                      ? 'text-white'
                      : 'text-[#555B65] hover:text-[#17191C]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="licensing-mode-thumb"
                      transition={{ duration: 0.26, ease: EASE_CRISP }}
                      className="absolute inset-0 rounded-full bg-[#1C1F24] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Interactive Compute Scale Estimator */}
        <div className="mt-8 max-w-[780px] mx-auto rounded-2xl bg-[#F4F6F9] border border-black/[0.06] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold text-[#17191C]">
              Fleet Pro Compute Estimator
            </p>
            <p className="font-mono text-[12px] text-[#555B65] tabular-nums mt-0.5">
              {estimate.parallelEnvs.toLocaleString('en-US')} parallel envs ·{' '}
              {estimate.throughputLabel}
            </p>
          </div>

          <div
            role="group"
            aria-label="GPU nodes scale selector"
            className="flex flex-wrap items-center gap-1.5"
          >
            {NODE_STEPS.map((nodes) => {
              const active = gpuNodes === nodes;
              return (
                <button
                  key={nodes}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGpuNodes(nodes)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[12px] font-medium tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                    active
                      ? 'bg-[#3B6FE8] text-white shadow-xs'
                      : 'bg-white text-[#555B65] hover:text-[#17191C] border border-black/[0.06]'
                  }`}
                >
                  {nodes}× H100
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Horizontal-Aligned Licensing Tiers */}
        <div className="mt-10 grid lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isFeatured = Boolean(tier.featured);

            let priceMain = '$0';
            let priceSub = '/ 50k frames/mo';
            let quotaBadge = 'Single workstation';

            if (tier.id === 'research') {
              priceMain = mode === 'cloud' ? '$0' : '$0';
              priceSub =
                mode === 'cloud'
                  ? '/ 50k frames/mo'
                  : '/ local academic seat';
              quotaBadge = 'Non-commercial & eval';
            } else if (tier.id === 'fleet-pro') {
              priceMain = estimate.monthlyPriceLabel;
              priceSub = estimate.priceSubtext;
              quotaBadge = `${estimate.framesPerMonthLabel} · ${gpuNodes}× H100`;
            } else {
              priceMain = 'Custom';
              priceSub =
                mode === 'cloud'
                  ? '· Dedicated Cluster'
                  : '· Sovereign Air-Gapped';
              quotaBadge = 'Unlimited nodes & source escrow';
            }

            return (
              <div
                key={tier.id}
                data-testid={`tier-card-${tier.id}`}
                className={`relative rounded-2xl flex flex-col justify-between overflow-hidden transition-shadow ${
                  isFeatured
                    ? 'bg-white border border-[#3B6FE8]/40 shadow-[0_18px_42px_-20px_rgba(59,111,232,0.28)]'
                    : 'bg-[#F4F6F9]/75 border border-black/[0.07]'
                }`}
              >
                {/* Top Dot-Matrix Accent Bar on Featured Fleet Pro */}
                {isFeatured && (
                  <div className="relative h-7 overflow-hidden border-b border-[#3B6FE8]/20">
                    <AsciiTerrainField
                      seed="#F42-881B"
                      cols={48}
                      rows={3}
                      profile="grid"
                      tone="soft"
                      animate={false}
                    />
                    <div className="relative z-10 h-full px-6 flex items-center justify-between font-mono text-[10.5px] font-medium text-white">
                      <span>Recommended for Production Fleets</span>
                      <span>120 Hz Multi-GPU</span>
                    </div>
                  </div>
                )}

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#17191C]">
                        {tier.name}
                      </h3>
                      <span className="font-mono text-[11px] text-[#6B7280] tabular-nums">
                        {quotaBadge}
                      </span>
                    </div>

                    <p className="mt-2 text-[14px] text-[#555B65] leading-relaxed">
                      {tier.tagline}
                    </p>

                    <div className="mt-6 pb-6 border-b border-black/[0.06] flex items-baseline gap-1.5 flex-wrap">
                      <span
                        data-testid={`tier-price-${tier.id}`}
                        className="font-mono text-[32px] font-medium tracking-[-0.03em] text-[#17191C] tabular-nums"
                      >
                        {priceMain}
                      </span>
                      <span className="text-[13px] text-[#6B7280] font-mono">
                        {priceSub}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[14px] text-[#374151]"
                        >
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isFeatured ? 'text-[#3B6FE8]' : 'text-[#555B65]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onSelectTier(tier.name)}
                      className={`w-full inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full text-[14px] font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                        isFeatured
                          ? 'bg-[#22252A] hover:bg-[#17191C] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                          : 'bg-white hover:bg-black/[0.04] text-[#17191C] border border-black/[0.1]'
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ChevronRight className="w-4 h-4 opacity-75" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pre-Footer Bright Periwinkle ASCII/Dot-Matrix Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_CRISP }}
          className="mt-20 relative rounded-3xl overflow-hidden border border-[#3B6FE8]/25 p-8 sm:p-14 lg:p-16 text-center shadow-[0_20px_50px_-24px_rgba(59,111,232,0.35)]"
        >
          <AsciiTerrainField
            seed="#9E1-304C"
            cols={80}
            rows={18}
            profile="ridge"
            tone="banner"
          />

          <div className="relative z-20 max-w-xl mx-auto bg-white/88 backdrop-blur-md rounded-2xl border border-white/85 px-6 py-8 sm:px-10 sm:py-10 shadow-lg">
            <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#3B6FE8]">
              Deterministic Sandbox Access
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#17191C] leading-tight text-balance">
              Validate your next autonomy release before touching real asphalt.
            </h2>
            <p className="mt-3 text-[15px] text-[#555B65] leading-relaxed">
              Spin up a 120 Hz physics workspace with pre-calibrated sensors and
              deterministic replay seeds in under two minutes.
            </p>
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={onOpenSandbox}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-full bg-[#22252A] hover:bg-[#17191C] text-white text-[14px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_6px_rgba(0,0,0,0.12)] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] focus-visible:ring-offset-2"
              >
                <span>Launch Sandbox</span>
                <ChevronRight className="w-4 h-4 text-white/75" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
