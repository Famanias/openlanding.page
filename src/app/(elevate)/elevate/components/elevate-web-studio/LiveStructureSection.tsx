'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  MoveHorizontal,
} from 'lucide-react';
import {
  SERVICE_SCOPES,
  SPLIT_PRESETS,
  type InquiryScopeValue,
  type ServiceId,
} from '../../data/elevateData';
import {
  clampSplitPct,
  getStructuralCriteria,
  mapServiceToScope,
} from '../../lib/elevateLogic';
import {
  EASE_ARCHITECTURAL,
  SPRING_SNAP,
  STAGGER,
  TILT_FROM_DEG,
} from '../../lib/motionTokens';
import { AtmosphericBackdrop } from './AtmosphericBackdrop';
import { ElevateLogo } from './ElevateLogo';
import { PerspectiveScrollStage } from './motion/PerspectiveScrollStage';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

interface LiveStructureSectionProps {
  selectedServiceId: ServiceId;
  onSelectService: (id: ServiceId) => void;
  onScopeProject: (scope: InquiryScopeValue, label: string) => void;
}

/**
 * Atmospheric horizon Services & Structure preview:
 * - Unfolds smoothly via `PerspectiveScrollStage` (transform-only, no nested spring)
 * - Scope tabs keep the `layoutId` spring pill, while the preview swaps with a one-shot
 *   horizontal clip wipe and structural criteria cards stagger in with `SPRING_SNAP`.
 */
export function LiveStructureSection({
  selectedServiceId,
  onSelectService,
  onScopeProject,
}: LiveStructureSectionProps) {
  const [splitPct, setSplitPct] = useState(66);
  const frameRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const prefersReducedMotion = useSafeReducedMotion();

  const activeService =
    SERVICE_SCOPES.find((s) => s.id === selectedServiceId) ?? SERVICE_SCOPES[0];
  const criteria = getStructuralCriteria(splitPct);

  const updateFromClientX = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(clampSplitPct(rawPct));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleRangeKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Home') {
      event.preventDefault();
      setSplitPct(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSplitPct(100);
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <AtmosphericBackdrop
        slotId="structure-mountain-horizon"
        parallaxRange={26}
        fadeTop="strong"
        fadeBottom="strong"
        skyTint="horizon"
        imageOpacity={0.92}
        objectPosition="50% 72%"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(1.95rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--navy)]">
            See how structure changes everything
          </h2>
          <p className="mx-auto mt-3.5 max-w-[48ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Pick a service and drag to compare a cluttered template against an Elevate build.
          </p>

          {/* Animated Scope Selector Tabs (layoutId sliding highlight) */}
          <div className="mt-7 flex justify-center">
            <div
              role="tablist"
              aria-label="Choose a service scope"
              className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--border-hairline)] bg-white/95 p-1.5"
              style={{ boxShadow: 'var(--shadow-nav)' }}
            >
              {SERVICE_SCOPES.map((scope) => {
                const selected = scope.id === activeService.id;
                return (
                  <button
                    key={scope.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onSelectService(scope.id)}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'text-white'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--navy)]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="live-structure-scope-pill"
                        transition={
                          prefersReducedMotion ? { duration: 0 } : SPRING_SNAP
                        }
                        className="absolute inset-0 rounded-full bg-[var(--navy)]"
                      />
                    )}
                    <span className="relative z-10">{scope.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Floating Elevated Showcase Frame unfolding via PerspectiveScrollStage */}
        <PerspectiveScrollStage
          tiltFromDeg={TILT_FROM_DEG}
          liftFromPx={22}
          offset={['start 92%', 'start 30%']}
          className="mt-10"
        >
          <div
            className="overflow-hidden rounded-[28px] border border-white/85 bg-white/96"
            style={{ boxShadow: 'var(--shadow-floating)' }}
          >
            {/* Top Control Bar: Presets + Live Monospace Split Percentage */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-frost)]/90 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <ElevateLogo height={18} tone="dark-ink" />
                <span className="font-display text-sm font-bold text-[var(--navy)] whitespace-nowrap">
                  {activeService.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-white p-0.5">
                  {SPLIT_PRESETS.map((preset) => {
                    const isActive = Math.abs(splitPct - preset.value) <= 6;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setSplitPct(preset.value)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-[var(--navy)] text-white'
                            : 'text-[var(--ink-secondary)] hover:text-[var(--navy)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
                <span
                  aria-live="polite"
                  className="font-mono-tabular min-w-[42px] text-right text-xs font-medium text-[var(--navy)]"
                >
                  {splitPct}%
                </span>
              </div>
            </div>

            {/* Interactive Before / After Live Miniature Website Canvas */}
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative min-h-[380px] sm:min-h-[400px] select-none touch-pan-y overflow-hidden bg-[var(--surface-subtle)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeService.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.7 }
                  }
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className="absolute inset-0"
                >
                  {/* LAYER 1 (Right / Underlay): Cluttered Legacy DIY Template */}
                  <div className="absolute inset-0 bg-[#EAEEF5] p-5 sm:p-8">
                    <div className="mx-auto max-w-4xl">
                      <div className="flex items-center justify-between border-b border-[rgba(17,31,60,0.12)] pb-3 text-[11px] text-[var(--ink-muted)]">
                        <span className="font-semibold">OLD-SITE-TEMPLATE</span>
                        <div className="flex items-center gap-3">
                          <span>Home</span>
                          <span>About Us</span>
                          <span>Blog</span>
                          <span>More ▾</span>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
                        <div className="md:col-span-7 rounded-xl border border-dashed border-[rgba(17,31,60,0.2)] bg-white/75 p-4">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--error)]">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            {activeService.mock.beforeBadge}
                          </span>
                          <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#46536C]">
                            {activeService.mock.beforeHeadline}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#647189]">
                            {activeService.mock.beforeSub}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="rounded border border-[#B2BCCF] px-2.5 py-1 text-[11px] text-[#5B677E]">
                              Learn More
                            </span>
                            <span className="rounded border border-[#B2BCCF] px-2.5 py-1 text-[11px] text-[#5B677E]">
                              Read PDF
                            </span>
                            <span className="rounded border border-[#B2BCCF] px-2.5 py-1 text-[11px] text-[#5B677E]">
                              Archives
                            </span>
                          </div>
                        </div>

                        <div className="md:col-span-5 space-y-2.5">
                          {activeService.mock.beforeClutter.map((issue) => (
                            <div
                              key={issue}
                              className="rounded-xl border border-[rgba(17,31,60,0.12)] bg-white/65 px-3.5 py-3 text-xs text-[#556178]"
                            >
                              {issue}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* LAYER 2 (Left / Clipped Overlay): Crisp Elevate Studio Build */}
                  <div
                    className="absolute inset-0 bg-white p-5 sm:p-8"
                    style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                  >
                    <div className="mx-auto max-w-4xl">
                      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                        <div className="inline-flex items-center gap-2">
                          <ElevateLogo height={16} tone="dark-ink" />
                          <span className="font-display text-xs font-bold text-[var(--navy)]">
                            Elevate Structure
                          </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-5 text-xs font-medium text-[var(--ink-secondary)]">
                          {activeService.mock.afterNav.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                          <span className="rounded-full bg-[var(--navy)] px-3 py-1 text-[11px] font-semibold text-white">
                            {activeService.mock.afterCta}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
                        <div className="md:col-span-7">
                          <p className="text-xs font-semibold text-[var(--accent-deep)]">
                            Elevate Web Studio build
                          </p>
                          <h3 className="mt-1.5 font-display text-xl font-bold leading-tight tracking-[-0.025em] text-[var(--navy)] sm:text-2xl">
                            {activeService.mock.afterHeadline}
                          </h3>
                          <p className="mt-2.5 max-w-[44ch] text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {activeService.mock.afterSub}
                          </p>
                          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--navy)]">
                            <span>{activeService.mock.afterCta}</span>
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                          </div>
                        </div>

                        <div className="md:col-span-5 space-y-3">
                          {activeService.mock.afterCards.map((card) => (
                            <div
                              key={card.title}
                              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-frost)] p-4"
                            >
                              <p className="font-display text-xs font-bold text-[var(--navy)]">
                                {card.title}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                                {card.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Golden-Amber Vertical Divider & Accessible Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[var(--accent)]"
                style={{ left: `${splitPct}%` }}
              >
                <div
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[var(--navy)] text-[var(--accent-bright)]"
                  style={{ boxShadow: 'var(--shadow-pill-navy)' }}
                >
                  <MoveHorizontal className="h-4 w-4" strokeWidth={2} />
                </div>
              </div>

              {/* Accessible Native Range Input */}
              <input
                type="range"
                min={0}
                max={100}
                value={splitPct}
                onChange={(e) => setSplitPct(clampSplitPct(Number(e.target.value)))}
                onKeyDown={handleRangeKeyDown}
                aria-label="Compare Elevate structured layout against cluttered legacy template"
                className="scrubber-range absolute inset-0 z-30 h-full w-full opacity-0"
              />
            </div>

            {/* Bottom Structural Criteria Readout + Deliverables & Primary Scope Action */}
            <div className="border-t border-[var(--border-hairline)] bg-white p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-3 border-b border-[var(--border-hairline)] pb-6 sm:grid-cols-4">
                {criteria.map((item, idx) => (
                  <motion.div
                    key={`${activeService.id}-${item.label}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { ...SPRING_SNAP, delay: idx * (STAGGER * 0.6) }
                    }
                    className="rounded-2xl bg-[var(--surface-frost)] px-4 py-3 border border-[var(--border-hairline)]"
                  >
                    <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-[var(--navy)]">
                      {item.status}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeService.summary}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeService.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--navy)]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-deep)]"
                          strokeWidth={2.2}
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col items-start gap-2.5 lg:col-span-4 lg:items-end">
                  <motion.button
                    type="button"
                    onClick={() =>
                      onScopeProject(
                        mapServiceToScope(activeService),
                        activeService.title,
                      )
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={SPRING_SNAP}
                    className="group btn-pill-amber inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-sm font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Scope this project</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-transform duration-150 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </PerspectiveScrollStage>
      </div>
    </section>
  );
}
