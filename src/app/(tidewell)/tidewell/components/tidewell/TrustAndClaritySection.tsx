'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CLARITY_CARDS,
  PipelineStage,
  TIDEWELL_SPRINGS,
  clamp,
  computeMergedDuplicatesCount,
  formatNumber,
  interpolateClarityCard,
} from '../../lib/tidewell';
import { EyebrowPill, HalftoneDivider, RevealSection } from './TidewellVisuals';
import {
  KineticText,
  MaskedWordHeading,
  SlidingPillGroup,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

const TRUST_BRANDS = [
  {
    name: 'NORTHWOOD LABS',
    mark: (
      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path d="M10 2L18 16H2L10 2Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 7L14 14H6L10 7Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'KESTREL FREIGHT',
    mark: (
      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path d="M2 14L10 4L18 14" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6 16H14" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    name: 'BRAMBLE HEALTH',
    mark: (
      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="6" height="6" rx="1.5" fill="currentColor" />
        <rect x="11" y="11" width="6" height="6" rx="1.5" fill="currentColor" />
        <rect x="11" y="3" width="6" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'LINDEN PAY',
    mark: (
      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="8" cy="10" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="13" cy="10" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    name: 'ALDER & CO.',
    mark: (
      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path d="M3 16V4H11" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 16V9H17V16" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
];

const STAGES: PipelineStage[] = ['Qualified', 'Proposal', 'Closing'];

export function TrustAndClaritySection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualMode, setManualMode] = useState<'auto' | 'messy' | 'clean'>('auto');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setManualMode('clean');
      }
    };
    const id = window.requestAnimationFrame(sync);
    mq.addEventListener('change', sync);
    return () => {
      window.cancelAnimationFrame(id);
      mq.removeEventListener('change', sync);
    };
  }, []);

  // Scroll-linked progress throttled with requestAnimationFrame
  useEffect(() => {
    if (reducedMotion || manualMode !== 'auto') return;

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 900;
      // Progress moves 0 -> 1 as section travels through middle of viewport
      const start = viewportH * 0.78;
      const end = viewportH * 0.14;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setScrollProgress(clamp(raw, 0, 1));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [manualMode, reducedMotion]);

  const progress =
    manualMode === 'messy' ? 0 : manualMode === 'clean' ? 1 : scrollProgress;
  const mergedCount = computeMergedDuplicatesCount(progress);
  const isClean = progress >= 0.72;

  return (
    <>
      {/* 1. Trust Strip */}
      <RevealSection className="mx-auto max-w-[var(--container)] px-4 py-10 sm:px-6 md:py-12">
        <KineticText y={10}>
          <p className="font-data text-center text-[12px] font-medium uppercase tracking-[0.07em] text-[var(--ink-soft)]">
            TRUSTED BY TEAMS WHO STOPPED FIGHTING THEIR CRM
          </p>
        </KineticText>
        <StaggerGroup
          stagger={0.07}
          delayChildren={0.08}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[var(--ink)]"
        >
          {TRUST_BRANDS.map((brand) => (
            <StaggerItem key={brand.name} y={14}>
              <motion.div
                whileHover={{ y: -3, scale: 1.035 }}
                transition={TIDEWELL_SPRINGS.snappy}
                className="inline-flex items-center gap-2.5 text-[var(--ink-mid)] transition-colors duration-150 hover:text-[var(--ink)] cursor-default"
              >
                {brand.mark}
                <span className="font-data text-[13px] font-medium tracking-[0.08em]">
                  {brand.name}
                </span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </RevealSection>

      <HalftoneDivider />

      {/* 2. Chaos to Clarity (Scroll-Driven Interactive Demo) */}
      <RevealSection
        id="clarity"
        className="mx-auto max-w-[var(--container)] px-4 py-14 sm:px-6 md:py-16"
      >
        <div ref={sectionRef}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[560px]">
              <KineticText y={10}>
                <EyebrowPill>CHAOS TO CLARITY</EyebrowPill>
              </KineticText>
              <MaskedWordHeading
                as="h2"
                text="Watch three years of CRM residue straighten out."
                className="section-heading mt-3.5 text-[var(--ink)]"
              />
              <KineticText delay={0.14} y={12}>
                <p className="mt-2.5 text-[15px] leading-[23px] text-[var(--ink-soft)]">
                  Ghost deals, duplicate VPs, and broken forecasts — cleaned by week two.
                </p>
              </KineticText>
            </div>

            {/* Accessible Sliding-Pill Toggle + Live Duplicates Counter */}
            <KineticText delay={0.18} y={12} className="flex flex-wrap items-center gap-3">
              <SlidingPillGroup
                layoutId="clarity-mode-pill"
                ariaLabel="Workspace state"
                value={progress < 0.5 ? 'messy' : 'clean'}
                onChange={(next) => setManualMode(next)}
                options={[
                  { value: 'messy', label: 'Messy' },
                  { value: 'clean', label: 'Clean' },
                ]}
              />

              <motion.div
                data-testid="duplicates-merged-counter"
                animate={isClean ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className={`font-data inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium transition-colors duration-200 ${
                  isClean
                    ? 'border-[rgba(232,178,122,0.75)] bg-[var(--ink)] text-[var(--paper-hero)]'
                    : 'border-[var(--line)] bg-[var(--surface-tint)] text-[var(--ink)]'
                }`}
              >
                <span>{formatNumber(mergedCount)} duplicates merged</span>
              </motion.div>
            </KineticText>
          </div>

          {/* Desktop Interactive Spatial Board */}
          <motion.div
            data-testid="clarity-board"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ ...TIDEWELL_SPRINGS.expressive, delay: 0.12 }}
            className="halftone-dots relative mt-8 hidden h-[396px] overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--paper-hero)] p-5 transition-colors duration-200 hover:border-[var(--line-strong)] md:block"
          >
            {/* 3 Clean Pipeline Columns underneath (fade in as progress rises) */}
            <div
              className="grid h-full grid-cols-3 gap-4 transition-opacity duration-200"
              style={{ opacity: 0.25 + progress * 0.75 }}
            >
              {STAGES.map((stage) => (
                <div
                  key={stage}
                  className="flex flex-col rounded-[16px] border border-[var(--line)] bg-[var(--surface)]/90 p-3.5"
                >
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
                    <span className="text-[14px] font-semibold text-[var(--ink)]">
                      {stage}
                    </span>
                    <span className="font-data text-[12px] text-[var(--ink-soft)]">
                      3 deals
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interpolated CRM Contact Cards (transform & opacity only) */}
            <div className="pointer-events-none absolute inset-4">
              {CLARITY_CARDS.map((card) => {
                const state = interpolateClarityCard(card, progress);
                const isMergeRecipient =
                  card.id === 'c1' || card.id === 'c3' || card.id === 'c4';

                return (
                  <div
                    key={card.id}
                    className="absolute top-0 left-0 w-[30.2%] will-change-transform"
                    style={{
                      transform: `translate3d(${(state.xPct * 3.24).toFixed(2)}%, ${(state.yPct * 4.35).toFixed(2)}%, 0) rotate(${state.rotateDeg.toFixed(2)}deg) scale(${state.scale.toFixed(3)})`,
                      opacity: state.opacity,
                    }}
                  >
                    <div
                      className={`relative rounded-[12px] border px-3.5 py-3 transition-colors duration-200 ${
                        state.showCleanContent
                          ? 'border-[var(--line)] bg-[var(--paper-hero)]'
                          : card.isDuplicate
                            ? 'border-[rgba(232,178,122,0.85)] bg-[#F7E8D2]'
                            : 'border-[var(--line-strong)] bg-[var(--paper)]'
                      }`}
                    >
                      {/* Peach-gold pulse ring when duplicate merges into primary card */}
                      {isMergeRecipient && isClean && (
                        <span
                          aria-hidden="true"
                          className="merge-pulse-ring pointer-events-none absolute inset-0 rounded-[12px] border-2 border-[var(--accent)]"
                        />
                      )}

                      {!state.showCleanContent ? (
                        <>
                          <div className="flex items-start justify-between gap-2">
                            <span className="truncate text-[13px] font-semibold text-[var(--ink)]">
                              {card.messyTitle}
                            </span>
                            <span className="font-data shrink-0 text-[10px] uppercase tracking-[0.04em] text-[var(--ink-soft)]">
                              {card.messyTag}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-[12px] text-[var(--ink-soft)]">
                            {card.messyNote}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="truncate text-[13px] font-semibold text-[var(--ink)]">
                              {card.cleanTitle}
                            </span>
                            <span className="font-data shrink-0 text-[12px] font-medium text-[var(--ink)]">
                              {card.cleanValue}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center justify-between gap-2 text-[12px] text-[var(--ink-soft)]">
                            <span className="truncate">{card.cleanCompany}</span>
                            <span className="font-data shrink-0 text-[11px]">
                              {card.cleanOwner}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Mobile Responsive Clarity Board (stacks cleanly with zero horizontal overflow) */}
          <div className="halftone-dots mt-6 rounded-[20px] border border-[var(--line)] bg-[var(--paper-hero)] p-4 md:hidden">
            {progress < 0.5 ? (
              <div className="flex flex-col gap-2.5">
                {CLARITY_CARDS.slice(0, 6).map((card, i) => (
                  <div
                    key={card.id}
                    className={`rounded-[12px] border px-3.5 py-2.5 ${
                      card.isDuplicate
                        ? 'border-[rgba(232,178,122,0.85)] bg-[#F7E8D2]'
                        : 'border-[var(--line-strong)] bg-[var(--paper)]'
                    }`}
                    style={{
                      transform: `rotate(${i % 2 === 0 ? -1 : 1}deg)`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-semibold text-[var(--ink)]">
                        {card.messyTitle}
                      </span>
                      <span className="font-data text-[10px] uppercase text-[var(--ink-soft)]">
                        {card.messyTag}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[var(--ink-soft)]">
                      {card.messyNote}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {STAGES.map((stage) => (
                  <div
                    key={stage}
                    className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-3"
                  >
                    <div className="mb-2 flex items-center justify-between border-b border-[var(--line)] pb-1.5">
                      <span className="text-[13px] font-semibold text-[var(--ink)]">
                        {stage}
                      </span>
                      <span className="font-data text-[11px] text-[var(--ink-soft)]">
                        3 deals
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {CLARITY_CARDS.filter(
                        (c) => !c.isDuplicate && c.stage === stage
                      ).map((card) => (
                        <div
                          key={card.id}
                          className="rounded-[10px] border border-[var(--line)] bg-[var(--paper-hero)] px-3 py-2"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[13px] font-semibold text-[var(--ink)]">
                              {card.cleanTitle}
                            </span>
                            <span className="font-data text-[12px] font-medium text-[var(--ink)]">
                              {card.cleanValue}
                            </span>
                          </div>
                          <div className="mt-0.5 flex items-center justify-between text-[12px] text-[var(--ink-soft)]">
                            <span>{card.cleanCompany}</span>
                            <span className="font-data text-[11px]">
                              {card.cleanOwner}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </RevealSection>

      <HalftoneDivider />
    </>
  );
}
