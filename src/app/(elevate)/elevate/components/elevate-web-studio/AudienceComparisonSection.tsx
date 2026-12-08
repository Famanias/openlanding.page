'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
} from 'lucide-react';
import {
  AUDIENCE_PROFILES,
  COMPARISON_ROWS,
  STUDIO_ADVANTAGE_CARDS,
  type InquiryScopeValue,
} from '../../data/elevateData';
import {
  STUDIO_IMAGES,
  USE_LOCAL_STUDIO_ASSETS,
  buildStudioImagePrompt,
} from '../../data/studioImages';
import { cycleIndex, resolveStudioImageSrc } from '../../lib/elevateLogic';
import { SPRING_SNAP, STAGGER } from '../../lib/motionTokens';
import { AtmosphericBackdrop } from './AtmosphericBackdrop';
import { useStudioImageOverrides } from './StudioImageProvider';
import { CurtainImageReveal } from './motion/CurtainImageReveal';
import { Reveal } from './motion/Reveal';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

interface AudienceComparisonSectionProps {
  onScopeProject: (scope: InquiryScopeValue, label: string) => void;
  onStartProject: () => void;
}

/**
 * Audience & Direct Studio Advantage band:
 * - Editorial portraits use one-shot `CurtainImageReveal` (`clip-path` + scale settle)
 * - Audience cards and Studio Advantage cards use shared one-shot `Reveal`
 * - Card `backdrop-blur-md` removed to avoid per-frame repaints during reveals
 */
export function AudienceComparisonSection({
  onScopeProject,
  onStartProject,
}: AudienceComparisonSectionProps) {
  const [focusedIdx, setFocusedIdx] = useState(0);
  const [portraitFallback, setPortraitFallback] = useState<
    Record<string, 'primary' | 'stock' | 'gradient'>
  >({});
  const prefersReducedMotion = useSafeReducedMotion();
  const localOverrides = useStudioImageOverrides();

  const handleStep = (delta: number) => {
    setFocusedIdx((prev) => cycleIndex(prev, delta, AUDIENCE_PROFILES.length));
  };

  return (
    <section className="bg-white">
      {/* Part A: Who We Build For — Alternating Editorial Portrait & Daylight Narrative Strip */}
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--navy)]">
              Built for teams that care
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous audience focus"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-control)] bg-white text-[var(--navy)] transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next audience focus"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-control)] bg-white text-[var(--navy)] transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Alternating Portrait + Translucent Daylight Narrative Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {AUDIENCE_PROFILES.map((profile, idx) => {
            const portraitAsset = STUDIO_IMAGES[profile.portraitSlotId];
            const primarySrc = resolveStudioImageSrc(
              portraitAsset,
              USE_LOCAL_STUDIO_ASSETS,
              localOverrides,
            );
            const stage = portraitFallback[profile.id] ?? 'primary';
            const portraitSrc =
              stage === 'stock' ? portraitAsset.stockUrl : primarySrc;
            const isFocused = idx === focusedIdx;

            const glassBackground =
              profile.tint === 'amber'
                ? 'linear-gradient(180deg, #FBF6EA 0%, #F4E6C5 100%)'
                : profile.tint === 'slate'
                  ? 'linear-gradient(180deg, #F1F5FB 0%, #DFE8F6 100%)'
                  : 'linear-gradient(180deg, #EAF4FC 0%, #D4E8F9 100%)';

            return (
              <Reveal
                key={profile.id}
                as="article"
                delay={idx * STAGGER}
                onMouseEnter={() => setFocusedIdx(idx)}
                className={`group flex flex-col overflow-hidden rounded-[26px] border transition-shadow ${
                  isFocused
                    ? 'border-[var(--navy)]/25'
                    : 'border-[var(--border-hairline)]'
                }`}
                style={{
                  boxShadow: isFocused
                    ? 'var(--shadow-floating)'
                    : 'var(--shadow-card)',
                }}
              >
                {/* Top Editorial Portrait Window with One-Shot CurtainImageReveal */}
                <CurtainImageReveal
                  delay={idx * STAGGER}
                  data-image-slot={portraitAsset.id}
                  data-asset-filename={portraitAsset.filename}
                  data-image-prompt={buildStudioImagePrompt(portraitAsset)}
                  className="atmosphere-fallback-portrait relative aspect-[4/3] w-full overflow-hidden"
                >
                  {stage !== 'gradient' && (
                    <Image
                      src={portraitSrc}
                      alt={portraitAsset.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setPortraitFallback((prev) => ({
                          ...prev,
                          [profile.id]:
                            (prev[profile.id] ?? 'primary') === 'primary' &&
                            primarySrc !== portraitAsset.stockUrl
                              ? 'stock'
                              : 'gradient',
                        }))
                      }
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-103"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[rgba(11,20,38,0.6)] to-transparent"
                  />
                  <p className="absolute bottom-3.5 left-4 right-4 text-xs font-medium text-white">
                    {profile.kicker}
                  </p>
                </CurtainImageReveal>

                {/* Bottom Daylight Sky/Amber Narrative Card */}
                <div
                  className="flex flex-1 flex-col justify-between p-6"
                  style={{ background: glassBackground }}
                >
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--navy)]">
                      {profile.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {profile.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[rgba(17,31,60,0.1)] pt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-bold text-[var(--navy)]">
                        {profile.highlightTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        {profile.highlightDetail}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onScopeProject(profile.scopeMap, profile.title)
                      }
                      aria-label={`Scope project for ${profile.title}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-transform duration-150 hover:translate-x-0.5 cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Part B: Direct Studio Advantage Over Sunlit Wildflower Meadow */}
      <div className="relative overflow-hidden py-20 sm:py-28">
        <AtmosphericBackdrop
          slotId="comparison-sunlit-meadow"
          parallaxRange={22}
          fadeTop="strong"
          fadeBottom="strong"
          skyTint="daylight"
          imageOpacity={0.94}
          objectPosition="50% 76%"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--navy)]">
                Clear craft without agency overhead
              </h2>
            </div>

            <motion.button
              type="button"
              onClick={onStartProject}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={SPRING_SNAP}
              className="group btn-pill-navy inline-flex h-11 w-fit items-center gap-2.5 rounded-full pl-5 pr-1.5 text-xs font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start a project</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[var(--navy)] transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </motion.button>
          </div>

          {/* 3 Floating Crisp White Studio Pillar Cards over Meadow Horizon */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STUDIO_ADVANTAGE_CARDS.map((card, idx) => (
              <Reveal
                key={card.id}
                as="article"
                delay={idx * STAGGER}
                hoverY={-4}
                className="flex flex-col justify-between rounded-[24px] border border-white/85 bg-white/96 p-6"
                style={{ boxShadow: 'var(--shadow-floating)' }}
              >
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--navy)]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {card.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Grounded Direct-Studio Comparison Table */}
          <div
            className="mt-8 overflow-hidden rounded-[26px] border border-white/85 bg-white/96"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <div className="border-b border-[var(--border-hairline)] px-6 py-4">
              <h3 className="font-display text-base font-bold text-[var(--navy)]">
                Side by side
              </h3>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-frost)] text-xs font-semibold text-[var(--ink-muted)]">
                    <th scope="col" className="px-6 py-3.5 w-[24%]">
                      Criteria
                    </th>
                    <th scope="col" className="px-6 py-3.5 w-[36%]">
                      DIY & agencies
                    </th>
                    <th scope="col" className="px-6 py-3.5 w-[40%] text-[var(--navy)]">
                      Elevate Web Studio
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criteria}>
                      <td className="px-6 py-4 font-semibold text-[var(--navy)]">
                        {row.criteria}
                      </td>
                      <td className="px-6 py-4 text-[var(--ink-muted)]">
                        <span className="inline-flex items-start gap-2">
                          <Minus className="mt-1 h-3.5 w-3.5 shrink-0 opacity-60" />
                          <span>{row.alternatives}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-[var(--navy)]">
                        <span className="inline-flex items-start gap-2">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                            strokeWidth={2.2}
                          />
                          <span>{row.elevate}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Comparison List */}
            <dl className="divide-y divide-[var(--border-hairline)] md:hidden">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.criteria} className="p-5">
                  <dt className="font-display text-sm font-bold text-[var(--navy)]">
                    {row.criteria}
                  </dt>
                  <dd className="mt-2 text-xs text-[var(--ink-muted)]">
                    Typical alternative: {row.alternatives}
                  </dd>
                  <dd className="mt-1.5 flex items-start gap-2 text-sm font-medium text-[var(--navy)]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                      strokeWidth={2.2}
                    />
                    <span>{row.elevate}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
