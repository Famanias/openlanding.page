'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Layers,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  HERO_TRUST_PILLARS,
  STUDIO_FOCUS_PILLARS,
} from '../../data/elevateData';
import {
  IMAGE_SCALE_FROM,
  SPRING_SNAP,
} from '../../lib/motionTokens';
import { AtmosphericBackdrop } from './AtmosphericBackdrop';
import { ElevateEmblemTile } from './ElevateLogo';
import { MaskedTextReveal } from './motion/MaskedTextReveal';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

interface DaylightHeroProps {
  onStartProject: () => void;
  onExploreCraft: () => void;
}

/**
 * Full-bleed daylight sky & meadow hero:
 * - LCP-safe masked headline rise at t=0 (`<= 0.6s`, accessible full-sentence `aria-label`)
 * - Meadow horizon parallax + scale settle via direct `useTransform`
 * - Clean editorial statement, tactile CTA pair, and unboxed trust strip
 */
export function DaylightHero({
  onStartProject,
  onExploreCraft,
}: DaylightHeroProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white"
    >
      {/* Full-bleed sunlit sky & wildflower meadow horizon */}
      <div className="relative pt-32 pb-24 sm:pt-36 sm:pb-32 lg:pt-44 lg:pb-40">
        <AtmosphericBackdrop
          slotId="hero-daylight-meadow"
          priority
          parallaxRange={30}
          scaleRange={[IMAGE_SCALE_FROM, 1]}
          fadeTop="none"
          fadeBottom="soft"
          skyTint="daylight"
          imageOpacity={0.94}
          objectPosition="50% 62%"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          {/* Centered Editorial Hero Statement */}
          <div className="mx-auto max-w-3xl text-center">
            <MaskedTextReveal
              as="h1"
              immediate
              ariaLabel="Websites Built Direct"
              className="font-display text-[clamp(2.35rem,5.4vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--navy)]"
              lines={[
                <React.Fragment key="hero-headline-line">
                  Websites{' '}
                  <motion.span
                    className="inline-block mx-1 sm:mx-2 align-middle"
                    whileHover={
                      prefersReducedMotion ? undefined : { rotate: 0, scale: 1.06 }
                    }
                    transition={SPRING_SNAP}
                  >
                    <ElevateEmblemTile size="md" tilted />
                  </motion.span>{' '}
                  Built Direct
                </React.Fragment>,
              ]}
            />

            <p className="mx-auto mt-5 max-w-[46ch] text-base leading-[1.6] text-[var(--ink-secondary)] sm:text-lg">
              Marketing sites, redesigns, and landing pages designed, coded, and launched directly with you.
            </p>

            {/* Tactile CTA Pair */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <motion.button
                type="button"
                onClick={onStartProject}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_SNAP}
                className="group btn-pill-amber inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-sm font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start a project</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-transform duration-150 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </motion.button>

              <motion.button
                type="button"
                onClick={onExploreCraft}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_SNAP}
                className="btn-pill-light inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer"
              >
                See how we build
              </motion.button>
            </div>

            {/* Quiet Unboxed Trust Strip (Zero pill clutter) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-[var(--navy)]/85">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-deep)]" strokeWidth={1.75} />
                {HERO_TRUST_PILLARS[0]}
              </span>
              <span aria-hidden="true" className="hidden sm:inline h-3.5 w-px bg-[var(--navy)]/20" />
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Lock className="h-4 w-4 text-[var(--navy)]" strokeWidth={1.75} />
                {HERO_TRUST_PILLARS[1]}
              </span>
              <span aria-hidden="true" className="hidden sm:inline h-3.5 w-px bg-[var(--navy)]/20" />
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Layers className="h-4 w-4 text-[var(--accent-deep)]" strokeWidth={1.75} />
                {HERO_TRUST_PILLARS[2]}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Studio Focus Strip on Crisp White Canvas */}
      <div className="border-b border-[var(--border-hairline)] bg-white py-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 text-center">
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            For service businesses, local practices, and early-stage founders
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-display font-semibold tracking-[-0.015em] text-[var(--navy)]/65">
            {STUDIO_FOCUS_PILLARS.map((pillar, index) => (
              <React.Fragment key={pillar}>
                <span className="whitespace-nowrap">{pillar}</span>
                {index < STUDIO_FOCUS_PILLARS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline h-3.5 w-px bg-[var(--border-hairline)]"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
