'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Code2,
  Compass,
  Eye,
  Globe,
  KeyRound,
  Server,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  ORBITAL_CAPABILITIES,
  type OrbitalCapability,
} from '../../data/elevateData';
import {
  DURATION_REVEAL,
  EASE_ARCHITECTURAL,
  REVEAL_VIEWPORT,
  SPRING_SNAP,
} from '../../lib/motionTokens';
import { AtmosphericBackdrop } from './AtmosphericBackdrop';
import { ElevateEmblemTile } from './ElevateLogo';
import { ProcessSlideDeck } from './ProcessSlideDeck';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

interface OrbitalProcessSectionProps {
  onStartProject: () => void;
}

const ICON_MAP = {
  Compass,
  Smartphone,
  Eye,
  Code2,
  Globe,
  Server,
  ShieldCheck,
  KeyRound,
} as const;

const CONNECTOR_ROW_Y = [27, 97, 167, 237] as const;
const HUB_CENTER_Y = 132;

/**
 * Two-part Process & Launch Ecosystem band:
 * 1. End-to-end Delivery Hub-and-Spoke Layout (4 left pills -> central Elevate emblem
 *    with concentric rings -> 4 right pills, smooth S-curve SVG connectors, and
 *    horizontal two-column readout card) preserving the sunlit rolling-hill backdrop.
 * 2. Interactive Split-Screen Slide Deck ("How we work") with chapter tabs,
 *    progress bar, keyboard navigation, and 4 bespoke visual proof artifacts.
 */
export function OrbitalProcessSection({
  onStartProject,
}: OrbitalProcessSectionProps) {
  const [activeOrbitalId, setActiveOrbitalId] = useState<string>(
    ORBITAL_CAPABILITIES[2].id,
  );
  const prefersReducedMotion = useSafeReducedMotion();

  const leftCapabilities = ORBITAL_CAPABILITIES.slice(0, 4);
  const rightCapabilities = ORBITAL_CAPABILITIES.slice(4, 8);

  const activeCapability: OrbitalCapability =
    ORBITAL_CAPABILITIES.find((item) => item.id === activeOrbitalId) ??
    ORBITAL_CAPABILITIES[0];

  const connectors = [
    ...leftCapabilities.map((cap, rowIdx) => ({
      id: cap.id,
      d: `M 0 ${CONNECTOR_ROW_Y[rowIdx]} C 76 ${CONNECTOR_ROW_Y[rowIdx]}, 78 ${HUB_CENTER_Y}, 150 ${HUB_CENTER_Y}`,
    })),
    ...rightCapabilities.map((cap, rowIdx) => ({
      id: cap.id,
      d: `M 400 ${CONNECTOR_ROW_Y[rowIdx]} C 324 ${CONNECTOR_ROW_Y[rowIdx]}, 322 ${HUB_CENTER_Y}, 250 ${HUB_CENTER_Y}`,
    })),
  ];

  // Render active connector path last so the amber line sits cleanly on top of convergence
  const orderedConnectors = [
    ...connectors.filter((c) => c.id !== activeCapability.id),
    ...connectors.filter((c) => c.id === activeCapability.id),
  ];

  const renderDesktopPill = (cap: OrbitalCapability, idx: number) => {
    const Icon = ICON_MAP[cap.iconName];
    const isSelected = cap.id === activeCapability.id;

    return (
      <motion.button
        key={cap.id}
        type="button"
        onClick={() => setActiveOrbitalId(cap.id)}
        onMouseEnter={() => setActiveOrbitalId(cap.id)}
        aria-pressed={isSelected}
        initial={{ opacity: 0, y: 10 }}
        animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.45,
          delay: prefersReducedMotion ? 0 : idx * 0.04,
          ease: EASE_ARCHITECTURAL,
        }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        style={{
          boxShadow: isSelected
            ? '0 12px 26px -12px rgba(217, 155, 22, 0.35), 0 2px 8px -2px rgba(17, 31, 60, 0.08)'
            : 'var(--shadow-card)',
        }}
        className={`flex h-[54px] w-full items-center gap-3 rounded-full bg-white/96 px-5 text-left transition-colors cursor-pointer ${
          isSelected
            ? 'border-2 border-[var(--accent)] text-[var(--navy)]'
            : 'border border-white/90 text-[var(--ink-secondary)] hover:border-[var(--navy)]/25 hover:text-[var(--navy)]'
        }`}
      >
        <Icon
          className={`h-[18px] w-[18px] shrink-0 transition-colors ${
            isSelected ? 'text-[var(--navy)]' : 'text-[var(--navy)]/80'
          }`}
          strokeWidth={1.8}
          aria-hidden="true"
        />
        <span
          className={`truncate text-[13.5px] lg:text-sm whitespace-nowrap ${
            isSelected ? 'font-bold text-[var(--navy)]' : 'font-medium text-[var(--navy)]/90'
          }`}
        >
          {cap.label}
        </span>
      </motion.button>
    );
  };

  return (
    <section id="process" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Part A: End-to-End Delivery Hub-and-Spoke Ecosystem Card */}
        <div className="relative overflow-hidden rounded-[32px] border border-[var(--border-hairline)] bg-[var(--surface-frost)] px-5 pt-14 pb-14 sm:px-10 sm:pt-16 sm:pb-16">
          {/* Rolling sunlit hills anchored along the bottom half */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] overflow-hidden">
            <AtmosphericBackdrop
              slotId="orbital-rolling-hills"
              parallaxRange={18}
              fadeTop="strong"
              fadeBottom="none"
              fadeColor="#F7F9FD"
              skyTint="none"
              imageOpacity={0.95}
              objectPosition="50% 88%"
              sizes="(max-width: 1200px) 100vw, 1152px"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.95rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--navy)]">
              Kickoff to launch, handled
            </h2>
            <p className="mx-auto mt-3 max-w-[44ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Explore every step from custom design and previews to DNS, hosting, and ownership.
            </p>

            <div className="mt-6 flex justify-center">
              <motion.button
                type="button"
                onClick={onStartProject}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_SNAP}
                className="group btn-pill-amber inline-flex h-11 items-center gap-2.5 rounded-full pl-5 pr-1.5 text-xs font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start a project</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-transform duration-150 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </motion.button>
            </div>
          </div>

          {/* Desktop 3-Column Hub-and-Spoke Layout (4 Left Pills — Center Hub — 4 Right Pills) */}
          <div className="relative z-10 mx-auto mt-12 hidden max-w-[960px] md:grid md:grid-cols-[204px_1fr_204px] lg:grid-cols-[238px_1fr_238px] items-center">
            {/* Left 4 Capability Pills */}
            <div className="relative z-20 flex flex-col gap-4">
              {leftCapabilities.map((cap, idx) => renderDesktopPill(cap, idx))}
            </div>

            {/* Center Connector Curves + Concentric Rings + Elevate Emblem */}
            <div className="relative flex h-[264px] items-center justify-center">
              {/* Smooth Cubic Bézier Connector Lines */}
              <svg
                viewBox="0 0 400 264"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                {orderedConnectors.map((connector) => {
                  const isActive = connector.id === activeCapability.id;
                  return (
                    <motion.path
                      key={connector.id}
                      d={connector.d}
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                      stroke={isActive ? '#D99B16' : '#111F3C'}
                      strokeOpacity={isActive ? 1 : 0.22}
                      strokeWidth={isActive ? 2.25 : 1.4}
                      strokeLinecap="round"
                      initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{
                        pathLength: {
                          duration: prefersReducedMotion ? 0 : DURATION_REVEAL,
                          ease: EASE_ARCHITECTURAL,
                        },
                        stroke: { duration: 0.2 },
                      }}
                    />
                  );
                })}
              </svg>

              {/* 3 Concentric Circular Halo Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[132px] w-[132px] rounded-full border border-[var(--navy)]/[0.10]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[174px] w-[174px] rounded-full border border-[var(--navy)]/[0.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[216px] w-[216px] rounded-full border border-[var(--navy)]/[0.06]"
              />

              {/* Centerpiece Sculpted Elevate Emblem */}
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                transition={SPRING_SNAP}
                className="relative z-10"
              >
                <ElevateEmblemTile
                  size="lg"
                  className="!h-[88px] !w-[88px] !rounded-[24px]"
                />
              </motion.div>
            </div>

            {/* Right 4 Capability Pills */}
            <div className="relative z-20 flex flex-col gap-4">
              {rightCapabilities.map((cap, idx) =>
                renderDesktopPill(cap, idx + 4),
              )}
            </div>
          </div>

          {/* Mobile / Small Screen Hub + 2-Column Pill Stack */}
          <div className="relative z-10 mt-9 md:hidden">
            <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-24 w-24 rounded-full border border-[var(--navy)]/[0.11]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-32 w-32 rounded-full border border-[var(--navy)]/[0.07]"
              />
              <ElevateEmblemTile size="md" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {ORBITAL_CAPABILITIES.map((cap) => {
                const Icon = ICON_MAP[cap.iconName];
                const isSelected = cap.id === activeCapability.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveOrbitalId(cap.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/96 px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-2 border-[var(--accent)] text-[var(--navy)] shadow-sm'
                        : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-[var(--navy)]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-[11px] leading-tight ${
                        isSelected
                          ? 'font-bold text-[var(--navy)]'
                          : 'font-medium text-[var(--navy)]/90'
                      }`}
                    >
                      {cap.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Split Horizontal Readout Card (Matching Reference Layout) */}
          <div className="relative z-10 mx-auto mt-9 max-w-[600px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCapability.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
                aria-live="polite"
                className="grid grid-cols-1 items-center gap-3 rounded-2xl border border-white/85 bg-white/96 px-6 py-4 text-left sm:grid-cols-[minmax(170px,auto)_1px_1fr] sm:gap-5"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-deep)]">
                    {activeCapability.category}
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-[var(--navy)] whitespace-nowrap">
                    {activeCapability.label}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden h-9 w-px bg-[var(--border-hairline)] sm:block"
                />

                <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {activeCapability.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Part B: Interactive Split-Screen Slide Deck */}
        <ProcessSlideDeck onStartProject={onStartProject} />
      </div>
    </section>
  );
}
