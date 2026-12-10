'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  DURATION_REVEAL,
  EASE_ARCHITECTURAL,
  REVEAL_VIEWPORT,
  SPRING_SNAP,
  STAGGER,
} from '../../lib/motionTokens';
import { Reveal } from './motion/Reveal';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

interface CraftBentoSectionProps {
  onExploreServices: () => void;
}

const HANDOVER_LEDGER_ITEMS = [
  { label: 'Domain & DNS', status: 'Included' },
  { label: 'Hosting & SSL', status: 'Included' },
  { label: 'Full Codebase', status: 'Transferred' },
] as const;

/**
 * Generates a geometrically exact 16-petal scalloped rosette SVG path centered at (cx, cy).
 */
function buildRosettePath(
  cx: number,
  cy: number,
  petals: number,
  innerR: number,
  ctrlR: number,
): string {
  const parts: string[] = [];
  for (let i = 0; i < petals; i += 1) {
    const a0 = (i * Math.PI * 2) / petals;
    const aMid = ((i + 0.5) * Math.PI * 2) / petals;
    const a1 = ((i + 1) * Math.PI * 2) / petals;

    const x0 = cx + Math.cos(a0) * innerR;
    const y0 = cy + Math.sin(a0) * innerR;
    const xCtrl = cx + Math.cos(aMid) * ctrlR;
    const yCtrl = cy + Math.sin(aMid) * ctrlR;
    const x1 = cx + Math.cos(a1) * innerR;
    const y1 = cy + Math.sin(a1) * innerR;

    if (i === 0) {
      parts.push(`M ${x0.toFixed(2)} ${y0.toFixed(2)}`);
    }
    parts.push(
      `Q ${xCtrl.toFixed(2)} ${yCtrl.toFixed(2)} ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    );
  }
  parts.push('Z');
  return parts.join(' ');
}

const ROSETTE_PATH = buildRosettePath(60, 48, 16, 33.5, 43);

/**
 * Spotlight Visual: "100% Owned" Handover Certificate Window Mockup
 */
function HandoverCertificateMockup() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_10px_30px_-15px_rgba(15,30,54,0.12)]"
    >
      {/* Window Top Bar */}
      <div className="flex h-8 items-center gap-1.5 border-b border-slate-100 bg-slate-50/50 px-3.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" />
      </div>

      {/* Card Body */}
      <div className="grid grid-cols-1 items-center gap-5 p-6 sm:grid-cols-12">
        {/* Left Sub-Area: Golden Amber Ownership Seal / Rosette Ribbon */}
        <div className="flex justify-center sm:col-span-5">
          <div className="relative flex h-[120px] w-[120px] items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {/* Descending Ribbon Tails */}
              <path
                d="M 41 72 L 28 114 L 43 105 L 54 115 L 58 76 Z"
                fill="#C9890A"
              />
              <path
                d="M 79 72 L 92 114 L 77 105 L 66 115 L 62 76 Z"
                fill="#B57808"
              />
              {/* Scalloped Golden Outer Badge */}
              <path d={ROSETTE_PATH} fill="#E5A00D" />
              {/* Lighter Warm-Gold Inner Medallion */}
              <circle cx="60" cy="48" r="28" fill="#F5C754" />
              <circle
                cx="60"
                cy="48"
                r="24.2"
                fill="none"
                stroke="#C9890A"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
            </svg>

            {/* Centered Seal Typography */}
            <div className="pointer-events-none absolute top-[18px] flex h-[60px] w-[60px] flex-col items-center justify-center text-center leading-none">
              <span className="font-display font-mono-tabular text-[17px] font-extrabold tracking-tight text-[#0F1E36]">
                100%
              </span>
              <span className="mt-0.5 font-display text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#5C3D05]">
                OWNED
              </span>
            </div>
          </div>
        </div>

        {/* Right Sub-Area: 3 Clean Handover Ledger Rows */}
        <div className="flex flex-col gap-2.5 sm:col-span-7">
          {HANDOVER_LEDGER_ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2.5 rounded-lg border border-slate-100 bg-slate-50/90 px-3.5 py-2.5 text-xs sm:text-[13px]"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F6EBD4] text-[#8A5D0A]">
                <Check className="h-3 w-3" strokeWidth={2.75} />
              </span>
              <p className="truncate leading-snug">
                <span className="font-semibold text-[#0F1E36]">{item.label}</span>
                <span className="mx-1.5 text-slate-400">·</span>
                <span className="text-slate-500">{item.status}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Pillar 1 Micro-UI: Direct Chat Thread (Founder <-> Developer)
 */
function DirectChatMicroUi() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full max-w-[236px] flex-col gap-2.5 rounded-lg border border-slate-200/80 bg-white p-3 shadow-xs"
    >
      {/* Message Row 1: Founder */}
      <div className="flex items-start gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F1E36]/10 font-display text-[10px] font-bold text-[#0F1E36]">
          F
        </span>
        <div className="min-w-0 flex-1 rounded-lg bg-slate-100 px-2.5 py-1.5">
          <p className="text-[10px] font-semibold leading-tight text-[#0F1E36]">
            Founder
          </p>
          <p className="mt-0.5 truncate text-[11px] leading-snug text-slate-600">
            Ready to preview?
          </p>
        </div>
      </div>

      {/* Message Row 2: Developer */}
      <div className="flex items-start gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F6EBD4] font-display text-[10px] font-bold text-[#8A5D0A]">
          D
        </span>
        <div className="min-w-0 flex-1 rounded-lg border border-[#EFE5CE] bg-[#FAF6EE] px-2.5 py-1.5">
          <p className="text-[10px] font-semibold leading-tight text-[#0F1E36]">
            Developer
          </p>
          <p className="mt-0.5 truncate text-[11px] leading-snug text-slate-600">
            Yep, live link below!
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Pillar 2 Micro-UI: Mini Browser Progress Curve ("Step 02 / 04")
 */
function PreviewCurveMicroUi({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="flex h-[126px] w-full max-w-[244px] flex-col overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-xs"
    >
      {/* Tiny Browser Top Bar */}
      <div className="flex h-5 shrink-0 items-center gap-1 border-b border-slate-100 bg-slate-50/70 px-2.5">
        <span className="h-1 w-1 rounded-full bg-slate-300" />
        <span className="h-1 w-1 rounded-full bg-slate-300" />
        <span className="h-1 w-1 rounded-full bg-slate-300" />
      </div>

      {/* Viewport Body */}
      <div className="relative flex flex-1 items-end px-3 pt-4 pb-2.5">
        {/* Floating Pill Badge Anchored Above Active Node */}
        <span className="font-mono-tabular absolute top-2.5 right-3 z-10 rounded-full bg-[#F6EBD4] px-2 py-0.5 text-[10px] font-semibold leading-none text-[#8A5D0A]">
          Step 02 / 04
        </span>

        <svg
          viewBox="0 0 220 76"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="craft-preview-curve-fill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#D99B16" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#D99B16" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Soft Pale-Amber Area Fill Beneath Curve */}
          <path
            d="M 4 68 C 34 67, 52 46, 86 44 C 118 42, 134 26, 162 22 C 184 19, 200 14, 216 12 L 216 74 L 4 74 Z"
            fill="url(#craft-preview-curve-fill)"
          />

          {/* Subtle Baseline Guide */}
          <line
            x1="4"
            y1="72"
            x2="216"
            y2="72"
            stroke="#E2E8F0"
            strokeWidth="1"
          />

          {/* Smooth Golden Amber Ascending Wave Curve */}
          <motion.path
            d="M 4 68 C 34 67, 52 46, 86 44 C 118 42, 134 26, 162 22 C 184 19, 200 14, 216 12"
            fill="none"
            stroke="#D99B16"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{
              duration: prefersReducedMotion ? 0 : DURATION_REVEAL,
              ease: EASE_ARCHITECTURAL,
            }}
          />

          {/* Active Circular Node Pinned Near Upper-Right Third */}
          <circle
            cx="162"
            cy="22"
            r="5"
            fill="#0F1E36"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
}

/**
 * Pillar 3 Micro-UI: Fixed-Scope Milestone Tracker
 */
function MilestoneTrackerMicroUi() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full max-w-[244px] flex-col gap-2.5 rounded-lg border border-slate-200/80 bg-white p-3.5 shadow-xs"
    >
      {/* Header Line */}
      <p className="border-b border-slate-100 pb-2 text-[11px] font-semibold leading-tight text-[#0F1E36]">
        Milestone 01 · Fixed scope upfront
      </p>

      {/* Row 1: Completed */}
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F6EBD4] text-[#8A5D0A]">
          <Check className="h-2.5 w-2.5" strokeWidth={3} />
        </span>
        <div className="h-2 w-3/4 rounded-full bg-slate-100" />
      </div>

      {/* Row 2: Active Milestone Segmented Progress Track */}
      <div className="flex items-center gap-2.5">
        <span className="flex h-4 w-4 shrink-0 items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-[#D99B16]" />
        </span>
        <div className="flex flex-1 items-center">
          <div className="h-1.5 flex-1 rounded-l-full bg-[#E5A00D]" />
          <span className="z-10 h-3 w-3 shrink-0 rounded-full bg-[#E5A00D] ring-4 ring-[#F6EBD4]" />
          <div className="h-1.5 flex-1 bg-slate-200" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-slate-300" />
          <div className="h-1.5 flex-1 rounded-r-full bg-slate-200" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-slate-300" />
        </div>
      </div>

      {/* Row 3: Completed / Verified */}
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F6EBD4] text-[#8A5D0A]">
          <Check className="h-2.5 w-2.5" strokeWidth={3} />
        </span>
        <div className="h-2 w-2/3 rounded-full bg-slate-100" />
      </div>
    </div>
  );
}

/**
 * Light-Mode Spotlight Banner + Three-Pillar Layout for "Studio craft".
 */
export function CraftBentoSection({ onExploreServices }: CraftBentoSectionProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  const pillars = [
    {
      id: 'direct-builder-access',
      title: 'Direct builder access',
      description:
        'Talk directly with the people designing and coding your site. Zero account managers.',
      visual: <DirectChatMicroUi />,
    },
    {
      id: 'early-live-previews',
      title: 'Early live previews',
      description:
        'Working browser link shared early so you review real pages on phone and desktop.',
      visual: (
        <PreviewCurveMicroUi prefersReducedMotion={prefersReducedMotion} />
      ),
    },
    {
      id: 'transparent-milestones',
      title: 'Transparent milestones',
      description:
        'Every checkpoint agreed before design starts. Zero surprise fees.',
      visual: <MilestoneTrackerMicroUi />,
    },
  ];

  return (
    <section id="craft" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* A. Centered Section Header */}
        <div className="mb-12 text-center lg:mb-14">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl lg:text-5xl">
            Built to launch with confidence
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
            Work straight with the builders—clarity, speed, and ownership come
            standard.
          </p>
        </div>

        {/* B. Full-Width Spotlight Banner */}
        <Reveal
          as="div"
          delay={0}
          className="rounded-2xl border border-[#EBE4D5] bg-[#FAF6EE] p-7 sm:p-8 lg:rounded-3xl lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Narrative & Primary CTA */}
            <div className="lg:col-span-6">
              <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-[#0F1E36] sm:text-3xl">
                We handle the technical setup. You own 100% at handoff.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                Domain, hosting, SSL, and QA handled end-to-end—never touch a
                DNS panel.
              </p>

              <motion.button
                type="button"
                onClick={onExploreServices}
                whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_SNAP}
                className="group mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#0F1E36] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#192D4E]"
              >
                <span>See live examples</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </motion.button>
            </div>

            {/* Right Column: "100% Owned" Handover Certificate Mockup */}
            <div className="lg:col-span-6">
              <HandoverCertificateMockup />
            </div>
          </div>
        </Reveal>

        {/* C. Three Equal-Width Pillar Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {pillars.map((pillar, idx) => (
            <Reveal
              key={pillar.id}
              as="article"
              delay={STAGGER * (idx + 1)}
              className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-200 hover:border-slate-300 hover:shadow-[0_8px_24px_-12px_rgba(15,30,54,0.08)] sm:p-6"
            >
              {/* Uniform Fixed-Height Micro-UI Stage (Strict Baseline Alignment) */}
              <div className="mb-5 flex h-[168px] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/60 bg-[#F8F7F4] p-4">
                {pillar.visual}
              </div>

              <h3 className="font-display text-lg font-bold tracking-tight text-[#0F1E36]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
