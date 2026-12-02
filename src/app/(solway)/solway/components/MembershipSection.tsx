'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import type { StayFormat } from '../lib/solway';
import {
  EDITORIAL_EASE,
  HairlineRule,
  MagneticButton,
  WordReveal,
} from './EditorialPrimitives';

type MembershipFocus = 'stay' | 'keyholder';

const STAY_FEATURES = [
  'Direct booking across all 8 restored North Atlantic properties',
  'Regional seasonal larder stocked prior to arrival',
  'Wood-fired sauna access and seasoned birch hearth fuel included',
  'Physical Wi-Fi kill-switch and curated analog vinyl library',
  'Optional private highland Land Rover or island ferry transfer',
];

const KEYHOLDER_FEATURES = [
  '14 annual nights split freely across any sanctuary in the collection',
  'First-window booking priority for Winter Solstice and Midsummer',
  'Complimentary 21-day off-season Creative Residency application waiver',
  'Curated private chef dinners and bespoke studio equipment staging',
  'Dedicated concierge route planning and weather-window coordination',
];

export default function MembershipSection({
  onSelectStay,
  onSelectKeyholder,
}: {
  onSelectStay: (format: StayFormat) => void;
  onSelectKeyholder: () => void;
}) {
  const [focusMode, setFocusMode] = useState<MembershipFocus>('keyholder');

  return (
    <section
      id="membership"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#0D0F0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#72766D] uppercase">
            Access &amp; Fellowship
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.02em] text-[#F4F2EC] sm:text-5xl [text-wrap:balance]">
            <WordReveal text="Two ways to inhabit Solway." step={0.055} />
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A3A69E]">
            Book a single off-grid retreat or join our annual Keyholder
            fellowship for extended seasonal access.
          </p>

          {/* Interactive Stay vs. Keyholder Mode Switcher */}
          <div
            role="tablist"
            aria-label="Compare Stay and Keyholder Fellowship options"
            className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-[#141714]/65 p-1.5 backdrop-blur-xl"
          >
            {(
              [
                { id: 'stay', label: 'Private Stay' },
                { id: 'keyholder', label: 'Keyholder Fellowship' },
              ] as const
            ).map((option) => {
              const isSelected = focusMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFocusMode(option.id)}
                  className={`relative whitespace-nowrap shrink-0 rounded-full px-5 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F2EC]/70 ${
                    isSelected
                      ? 'text-[#0D0E0D]'
                      : 'text-[#A3A69E] hover:text-[#F4F2EC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="membership-mode"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#F2EFE9]"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-3.5 font-mono text-[11px] text-[#72766D]">
            {focusMode === 'stay'
              ? 'Open seasonal reservations · 3-night minimum · No membership required'
              : '60 annual fellows · Equivalent to £300/night across 14 annual nights'}
          </p>
        </div>

        {/* 2-Column Membership Ledger */}
        <div className="mx-auto mt-14 grid max-w-[980px] grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Private Sanctuary Stay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className={`flex flex-col justify-between rounded-2xl border p-8 transition-colors duration-300 ${
              focusMode === 'stay'
                ? 'border-[#7D856E]/45 bg-[#121512]'
                : 'border-white/[0.09] bg-[#111311]'
            }`}
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#A3A69E] uppercase">
                Open Booking
              </span>

              <h3 className="mt-4 font-serif text-3xl font-normal text-[#F4F2EC]">
                Private Sanctuary Stay
              </h3>

              <div className="mt-4 flex items-baseline gap-2.5 pb-6">
                <span className="font-mono text-2xl font-medium tabular-nums text-[#F4F2EC]">
                  From £620
                </span>
                <span className="font-mono text-xs text-[#72766D]">
                  / night · 3-night minimum
                </span>
              </div>
              <HairlineRule delay={0.12} />

              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#C6C9C1]">
                {STAY_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#7D856E]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 pt-2">
              <MagneticButton
                type="button"
                maxOffset={6}
                onClick={() => onSelectStay('Private Stay')}
                className={`w-full rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  focusMode === 'stay'
                    ? 'bg-[#F2EFE9] text-[#0D0E0D] hover:bg-white'
                    : 'border border-white/[0.12] bg-white/[0.06] text-[#E6E3DC] hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                Browse Available Dates
              </MagneticButton>
            </div>
          </motion.div>

          {/* Card 2: Solway Keyholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
            className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-8 transition-colors duration-300 ${
              focusMode === 'keyholder'
                ? 'border-[#7D856E]/45 bg-[#121512]'
                : 'border-[#7D856E]/25 bg-[#111311]'
            }`}
          >
            {/* Subtle olive-moss radial atmospheric bloom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#5C6350]/25 blur-3xl"
            />

            <div className="relative z-10">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#C6C9C1] uppercase">
                Annual Fellowship · Limited to 60
              </span>

              <h3 className="mt-4 font-serif text-3xl font-normal text-[#F4F2EC]">
                Solway Keyholder
              </h3>

              <div className="mt-4 flex items-baseline gap-2.5 pb-6">
                <span className="font-mono text-2xl font-medium tabular-nums text-[#F4F2EC]">
                  £4,200
                </span>
                <span className="font-mono text-xs text-[#72766D]">
                  / year · 14 nights included
                </span>
              </div>
              <HairlineRule tone="moss" delay={0.18} />

              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#C6C9C1]">
                {KEYHOLDER_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#7D856E]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-10 pt-2">
              <MagneticButton
                type="button"
                maxOffset={6}
                onClick={onSelectKeyholder}
                className="w-full rounded-full bg-[#F2EFE9] px-6 py-3 text-sm font-medium text-[#0D0E0D] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F2EC]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121512] cursor-pointer"
              >
                Apply for Keyholder
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
