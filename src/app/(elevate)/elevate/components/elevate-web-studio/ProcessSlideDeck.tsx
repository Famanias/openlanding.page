'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileCheck2,
  Globe,
  KeyRound,
  Lock,
  Monitor,
  Server,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { PROCESS_STAGES } from '../../data/elevateData';
import { cycleIndex } from '../../lib/elevateLogic';
import { EASE_ARCHITECTURAL, SPRING_SNAP } from '../../lib/motionTokens';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

interface ProcessSlideDeckProps {
  onStartProject: () => void;
}

/**
 * Slide 01 Visual Artifact — Project Scope & Milestone Sheet
 */
function ScopeSheetArtifact() {
  const milestones = [
    { step: '01', title: 'Sitemap & Copy Direction', target: 'Day 2' },
    { step: '02', title: 'Live Staging Preview', target: 'Day 6' },
    { step: '03', title: 'Launch & Full Handover', target: 'Day 14' },
  ];

  return (
    <div className="w-full max-w-[490px] rounded-2xl border border-white/15 bg-white p-5 sm:p-6 text-[var(--navy)] shadow-[0_24px_48px_-18px_rgba(4,10,22,0.55)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--surface-frost)] text-[var(--navy)] border border-[var(--border-hairline)]">
            <FileCheck2 className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <div>
            <p className="font-display text-sm font-bold leading-tight text-[var(--navy)]">
              Project Scope — Fixed Plan
            </p>
            <p className="text-[11px] text-[var(--ink-muted)]">
              Direct builder sign-off
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-amber-soft)] border border-[var(--accent)]/40 px-2.5 py-1 text-[11px] font-semibold text-[#7A5200]">
          <Check className="h-3 w-3" strokeWidth={2.5} />
          Approved
        </span>
      </div>

      {/* Milestone Rows */}
      <div className="mt-4 space-y-2.5">
        {milestones.map((item) => (
          <div
            key={item.step}
            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-frost)] px-3.5 py-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#0F766E]"
                strokeWidth={2}
              />
              <span className="truncate text-xs sm:text-[13px] font-semibold text-[var(--navy)]">
                <span className="font-mono-tabular text-[var(--ink-muted)] mr-1.5">
                  {item.step}.
                </span>
                {item.title}
              </span>
            </div>
            <span className="font-mono-tabular shrink-0 rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-[var(--navy)] border border-[var(--border-hairline)]">
              {item.target}
            </span>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3.5 text-[11px] font-medium text-[var(--ink-muted)]">
        <span>No surprise scope creep · Fixed timeline</span>
        <span className="font-mono-tabular text-[var(--navy)]">3 / 3 locked</span>
      </div>
    </div>
  );
}

/**
 * Slide 02 Visual Artifact — Live Browser & Mobile Staging Preview
 */
function LiveStagingArtifact() {
  return (
    <div className="relative w-full max-w-[500px] pb-6 pr-3 sm:pb-7 sm:pr-6">
      {/* Desktop Browser Frame */}
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-white text-[var(--navy)] shadow-[0_24px_48px_-18px_rgba(4,10,22,0.55)]">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--surface-frost)] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-center">
            <div className="flex max-w-full items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-3 py-1 text-[11px] font-mono-tabular text-[var(--navy)]">
              <Lock className="h-3 w-3 shrink-0 text-[var(--ink-muted)]" />
              <span className="truncate">preview.elevatewebstudio.design</span>
            </div>
          </div>

          <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#10B981]/30 px-2.5 py-0.5 text-[10px] font-semibold text-[#065F46]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            Live Preview
          </span>
        </div>

        {/* Viewport Interior */}
        <div className="p-4 sm:p-5">
          {/* Mini Nav */}
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-hairline)]">
            <div className="flex items-center gap-2">
              <span className="h-4 w-4 rounded bg-[var(--navy)]" />
              <span className="h-2 w-16 rounded-full bg-[var(--navy)]/80" />
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-8 rounded-full bg-[var(--border-control)]" />
              <span className="h-2 w-8 rounded-full bg-[var(--border-control)]" />
              <span className="h-5 w-14 rounded-full bg-[var(--navy)]" />
            </div>
          </div>

          {/* Styled Hero Wireframe Block */}
          <div className="mt-4 rounded-xl bg-gradient-to-br from-[#EAF3FC] via-[#F7FAFE] to-[#FDF6E4] p-4 border border-[var(--border-hairline)]">
            <span className="inline-block h-2 w-16 rounded-full bg-[var(--accent)]" />
            <div className="mt-2.5 space-y-1.5">
              <div className="h-3.5 w-4/5 rounded-full bg-[var(--navy)]" />
              <div className="h-3.5 w-3/5 rounded-full bg-[var(--navy)]/85" />
            </div>
            <div className="mt-2.5 space-y-1">
              <div className="h-2 w-3/4 rounded-full bg-[var(--navy)]/25" />
              <div className="h-2 w-1/2 rounded-full bg-[var(--navy)]/20" />
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex h-6 w-24 items-center justify-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-[var(--navy)]">
                Start project
              </span>
              <span className="h-6 w-16 rounded-full border border-[var(--border-control)] bg-white" />
            </div>
          </div>

          {/* Lower Content Grid */}
          <div className="mt-3 grid grid-cols-3 gap-2 pr-16 sm:pr-24">
            {[0, 1, 2].map((col) => (
              <div
                key={col}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-frost)] p-2.5"
              >
                <div className="h-2 w-8 rounded-full bg-[var(--navy)]/70" />
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-[var(--navy)]/20" />
                <div className="mt-1 h-1.5 w-2/3 rounded-full bg-[var(--navy)]/15" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping Miniature Mobile Viewport Frame */}
      <div className="absolute right-0 bottom-0 w-[112px] sm:w-[132px] overflow-hidden rounded-[20px] border-2 border-[var(--navy)] bg-white shadow-[0_18px_36px_-10px_rgba(4,10,22,0.55)]">
        <div className="flex items-center justify-between bg-[var(--navy)] px-2.5 py-1.5 text-[9px] font-medium text-white/85">
          <span className="inline-flex items-center gap-1">
            <Smartphone className="h-2.5 w-2.5 text-[var(--accent-bright)]" />
            Mobile
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        </div>
        <div className="p-2.5 space-y-2">
          <div className="rounded-lg bg-gradient-to-b from-[#EAF3FC] to-[#FDF6E4] p-2">
            <div className="h-1.5 w-8 rounded-full bg-[var(--accent)]" />
            <div className="mt-1.5 h-2 w-full rounded-full bg-[var(--navy)]" />
            <div className="mt-1 h-2 w-3/4 rounded-full bg-[var(--navy)]/80" />
            <div className="mt-2 h-4 w-full rounded-full bg-[var(--accent)]" />
          </div>
          <div className="space-y-1.5">
            <div className="h-5 rounded-md bg-[var(--surface-frost)] border border-[var(--border-hairline)]" />
            <div className="h-5 rounded-md bg-[var(--surface-frost)] border border-[var(--border-hairline)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Slide 03 Visual Artifact — Pre-Launch QA & Speed Telemetry Card
 */
function QaTelemetryArtifact() {
  const scores = [
    { label: 'Performance', value: 99 },
    { label: 'Accessibility', value: 100 },
    { label: 'SEO', value: 100 },
  ];

  const checks = [
    { label: 'Mobile & Tablet Verified', detail: '375px – 1440px' },
    { label: 'Core Web Vitals Passed', detail: 'LCP · CLS · INP' },
    { label: 'Semantic SEO & Metadata', detail: 'Schema & OpenGraph' },
  ];

  const radius = 28;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="w-full max-w-[490px] rounded-2xl border border-white/15 bg-white p-5 sm:p-6 text-[var(--navy)] shadow-[0_24px_48px_-18px_rgba(4,10,22,0.55)]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3.5">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-[var(--navy)]" strokeWidth={1.8} />
          <p className="font-display text-sm font-bold text-[var(--navy)]">
            Pre-Launch QA & Speed Audit
          </p>
        </div>
        <span className="font-mono-tabular rounded-full bg-[#ECFDF5] border border-[#10B981]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#065F46]">
          All checks passed
        </span>
      </div>

      {/* 3 Circular Score Rings */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {scores.map((metric) => {
          const offset = ((100 - metric.value) / 100) * circumference;
          return (
            <div
              key={metric.label}
              className="flex flex-col items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-frost)] px-2 py-3.5 text-center"
            >
              <div className="relative flex h-16 w-16 items-center justify-center">
                <svg
                  viewBox="0 0 72 72"
                  className="h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="36"
                    cy="36"
                    r={radius}
                    fill="none"
                    stroke="#DCE7F3"
                    strokeWidth="6"
                  />
                  <circle
                    cx="36"
                    cy="36"
                    r={radius}
                    fill="none"
                    stroke="#0F766E"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                  />
                </svg>
                <span className="font-mono-tabular absolute text-base font-bold text-[var(--navy)]">
                  {metric.value}
                </span>
              </div>
              <p className="mt-2 text-[11px] sm:text-xs font-semibold text-[var(--navy)]">
                {metric.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Verification Checklist */}
      <div className="mt-4 space-y-2">
        {checks.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-frost)]/75 px-3.5 py-2.5"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--navy)]">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#059669]"
                strokeWidth={2.1}
              />
              {item.label}
            </span>
            <span className="hidden sm:inline font-mono-tabular text-[11px] text-[var(--ink-muted)]">
              {item.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Slide 04 Visual Artifact — Ownership Handover Receipt
 */
function OwnershipReceiptArtifact() {
  const ledgerRows = [
    { icon: Globe, label: 'Custom Domain DNS', status: 'Transferred' },
    { icon: Server, label: 'Production Hosting', status: '100% Client-Owned' },
    { icon: ShieldCheck, label: 'SSL Security Certificate', status: 'Transferred' },
    { icon: KeyRound, label: 'Full Source Codebase', status: '100% Client-Owned' },
  ];

  return (
    <div className="w-full max-w-[490px] rounded-2xl border border-white/15 bg-white p-5 sm:p-6 text-[var(--navy)] shadow-[0_24px_48px_-18px_rgba(4,10,22,0.55)]">
      {/* Header with Golden Amber LIVE Payoff Badge */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="font-display text-sm font-bold text-[var(--navy)]">
            Ownership Handover Receipt
          </p>
          <p className="text-[11px] text-[var(--ink-muted)]">
            All credentials & assets in your accounts
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 font-mono-tabular text-[11px] font-bold tracking-wider text-[var(--navy)] shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--navy)]" />
          LIVE
        </span>
      </div>

      {/* 4 Clean Ledger Rows */}
      <div className="mt-4 divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-frost)]">
        {ledgerRows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 px-3.5 py-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white border border-[var(--border-hairline)] text-[var(--navy)]">
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                </span>
                <span className="truncate text-xs sm:text-[13px] font-semibold text-[var(--navy)]">
                  {row.label}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#065F46]">
                <Check className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2.4} />
                {row.status}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between text-[11px] font-medium text-[var(--ink-muted)]">
        <span>Zero lock-in · Zero agency retainers</span>
        <span className="font-semibold text-[var(--navy)]">100% Yours</span>
      </div>
    </div>
  );
}

/**
 * Interactive Split-Screen Slide Deck for "How we work" (Four steps from kickoff to launch).
 */
export function ProcessSlideDeck({ onStartProject }: ProcessSlideDeckProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useSafeReducedMotion();

  const stageCount = PROCESS_STAGES.length;
  const activeStage = PROCESS_STAGES[activeIdx];
  const nextStage = PROCESS_STAGES[cycleIndex(activeIdx, 1, stageCount)];
  const isLastSlide = activeIdx === stageCount - 1;
  const progressFraction = (activeIdx + 1) / stageCount;

  const goToSlide = (nextIndex: number) => {
    const normalized = ((nextIndex % stageCount) + stageCount) % stageCount;
    if (normalized === activeIdx) return;
    setDirection(normalized > activeIdx ? 1 : -1);
    setActiveIdx(normalized);
  };

  const stepSlide = (delta: 1 | -1) => {
    setDirection(delta);
    setActiveIdx((prev) => cycleIndex(prev, delta, stageCount));
  };

  const handleDeckKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = cycleIndex(activeIdx, 1, stageCount);
      setDirection(1);
      setActiveIdx(next);
      if (document.activeElement?.getAttribute('role') === 'tab') {
        tabRefs.current[next]?.focus();
      }
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = cycleIndex(activeIdx, -1, stageCount);
      setDirection(-1);
      setActiveIdx(prev);
      if (document.activeElement?.getAttribute('role') === 'tab') {
        tabRefs.current[prev]?.focus();
      }
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
      if (document.activeElement?.getAttribute('role') === 'tab') {
        tabRefs.current[0]?.focus();
      }
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(stageCount - 1);
      if (document.activeElement?.getAttribute('role') === 'tab') {
        tabRefs.current[stageCount - 1]?.focus();
      }
    }
  };

  const renderArtifact = (index: number) => {
    switch (index) {
      case 0:
        return <ScopeSheetArtifact />;
      case 1:
        return <LiveStagingArtifact />;
      case 2:
        return <QaTelemetryArtifact />;
      default:
        return <OwnershipReceiptArtifact />;
    }
  };

  return (
    <div
      className="mt-20 sm:mt-24"
      onKeyDown={handleDeckKeyDown}
    >
      {/* A. Section Header & Slide Controls */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <h3 className="font-display text-[clamp(1.65rem,2.8vw,2.45rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--navy)]">
            Four steps from kickoff to launch
          </h3>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-end">
          <p
            aria-live="polite"
            className="font-mono-tabular text-xs font-medium text-[var(--ink-muted)] mr-1"
          >
            Step{' '}
            <span className="font-bold text-[var(--navy)]">
              {activeStage.index}
            </span>{' '}
            of 0{stageCount}
          </p>

          <button
            type="button"
            onClick={() => stepSlide(-1)}
            aria-label="Previous step"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-control)] bg-white text-[var(--navy)] transition-colors hover:border-[var(--navy)]/40 hover:bg-[var(--surface-frost)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.85} />
          </button>

          <button
            type="button"
            onClick={() => stepSlide(1)}
            aria-label="Next step"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-colors hover:bg-[var(--navy-elevated)] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
          </button>
        </div>
      </div>

      {/* B. Chapter Navigation Rail (4-Tab Bar) + Animated Progress Bar */}
      <div className="mt-7">
        <div
          role="tablist"
          aria-label="Process steps"
          className="grid grid-cols-4 gap-2 sm:gap-3"
        >
          {PROCESS_STAGES.map((stage, idx) => {
            const isActive = idx === activeIdx;
            const isCompleted = idx < activeIdx;
            const tabId = `process-slide-tab-${stage.index}`;
            const panelId = `process-slide-panel-${stage.index}`;

            return (
              <button
                key={stage.index}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => goToSlide(idx)}
                className={`relative flex min-h-[48px] items-center justify-center sm:justify-start gap-2 rounded-2xl border px-2.5 py-2.5 sm:px-4 sm:py-3 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--navy)] bg-[var(--surface-frost)] text-[var(--navy)]'
                    : isCompleted
                      ? 'border-[var(--accent)]/40 bg-[var(--surface-amber-soft)]/50 text-[var(--navy)] hover:border-[var(--accent)]'
                      : 'border-[var(--border-hairline)] bg-white text-[var(--ink-muted)] hover:border-[var(--border-control)] hover:text-[var(--navy)]'
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono-tabular text-[11px] font-bold transition-colors ${
                    isActive
                      ? 'bg-[var(--navy)] text-[var(--accent-bright)]'
                      : isCompleted
                        ? 'bg-[var(--accent)] text-[var(--navy)]'
                        : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  ) : (
                    stage.index
                  )}
                </span>

                <span className="hidden md:block truncate text-xs lg:text-sm font-semibold">
                  {stage.shortTitle}
                </span>
                <span className="sr-only md:hidden">
                  {stage.title}
                </span>

                {isActive && (
                  <motion.span
                    layoutId="process-slide-active-underline"
                    transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAP}
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-[2px] h-[2.5px] rounded-full bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile active step title helper below compact 01-04 tabs */}
        <p className="mt-2.5 text-xs font-semibold text-[var(--navy)] md:hidden">
          {activeStage.index} · {activeStage.title}
        </p>

        {/* Smooth Progress Bar directly beneath chapter tabs */}
        <div
          aria-hidden="true"
          className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]"
        >
          <motion.div
            data-testid="process-slide-progress"
            initial={false}
            animate={{ scaleX: progressFraction }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.35, ease: EASE_ARCHITECTURAL }
            }
            style={{ transformOrigin: '0% 50%' }}
            className="h-full w-full rounded-full bg-gradient-to-r from-[var(--navy)] via-[var(--accent-deep)] to-[var(--accent-bright)]"
          />
        </div>
      </div>

      {/* C. Split-Screen Presentation Stage (Locked desktop height for zero layout shift) */}
      <div
        role="tabpanel"
        id={`process-slide-panel-${activeStage.index}`}
        aria-labelledby={`process-slide-tab-${activeStage.index}`}
        className="dark-surface relative mt-5 overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.08)] bg-[var(--navy-deep)] text-white"
        style={{
          boxShadow: '0 28px 60px -24px rgba(11, 20, 38, 0.52)',
        }}
      >
        {/* Subtle ambient architectural radial lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #E8A71A 0%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #254074 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 lg:min-h-[504px]">
          {/* Left Pane — The Pitch (5 cols) */}
          <div className="flex flex-col justify-between border-b border-white/10 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`pitch-${activeStage.index}`}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: direction * 18 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, x: direction * -14 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.24,
                  ease: EASE_ARCHITECTURAL,
                }}
              >
                {/* Top Metadata Row: Oversized step index + compact pacing badge */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-tabular text-4xl sm:text-5xl font-bold leading-none tracking-[-0.04em] text-[var(--accent-bright)]">
                    {activeStage.index}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/15 px-3 py-1 font-mono-tabular text-xs font-semibold text-[var(--accent-bright)]">
                    {activeStage.pacing}
                  </span>
                </div>

                {/* Step Headline */}
                <h4 className="mt-6 font-display text-2xl sm:text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-white">
                  {activeStage.title}
                </h4>

                {/* Step Body Copy */}
                <p className="mt-3.5 text-sm sm:text-[15px] leading-[1.68] text-white/80 max-w-[38ch]">
                  {activeStage.description}
                </p>

                {/* Divider + Deliverable Callout */}
                <div className="mt-7 border-t border-white/12 pt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/55">
                    Deliverable
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-semibold text-[var(--accent-bright)]">
                    {activeStage.deliverable}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Inline Slide Controls */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => stepSlide(-1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-xs font-semibold text-white/90 transition-colors hover:border-white/40 hover:bg-white/10 cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Prev</span>
              </button>

              {isLastSlide ? (
                <button
                  type="button"
                  onClick={onStartProject}
                  className="group btn-pill-amber inline-flex min-h-[44px] items-center gap-2 rounded-full pl-4 pr-2 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <span>Start your project</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-transform duration-150 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-[var(--navy)] transition-colors hover:bg-[var(--surface-amber-soft)] cursor-pointer whitespace-nowrap"
                >
                  <span>Next: {nextStage.shortTitle}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </button>
              )}
            </div>
          </div>

          {/* Right Pane — The Visual Proof (7 cols) */}
          <div className="flex items-center justify-center bg-[rgba(255,255,255,0.03)] p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`artifact-${activeStage.index}`}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: direction * 22, scale: 0.985 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, x: direction * -18, scale: 0.985 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.26,
                  ease: EASE_ARCHITECTURAL,
                }}
                className="flex w-full items-center justify-center"
              >
                {renderArtifact(activeIdx)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
