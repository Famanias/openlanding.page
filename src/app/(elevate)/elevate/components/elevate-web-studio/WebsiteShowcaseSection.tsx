'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  Maximize2,
  X,
} from 'lucide-react';
import {
  SHOWCASE_PROJECTS,
  type InquiryScopeValue,
} from '../../data/elevateData';
import { cycleIndex } from '../../lib/elevateLogic';
import {
  EASE_ARCHITECTURAL,
  SPRING_SNAP,
} from '../../lib/motionTokens';
import { useSmoothScroll } from './motion/SmoothScrollProvider';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';
import { Reveal } from './motion/Reveal';

interface WebsiteShowcaseSectionProps {
  onScopeProject: (scope: InquiryScopeValue, sourceLabel: string) => void;
}

/**
 * Spotlight Website Showcase section ("Selected work"):
 * - Large browser-framed spotlight viewer paired with a 4-project interactive switcher rail
 * - Real desktop captures of ROOTED, Tolvar Earthworks, RADIUS, and Understudy
 * - Full-page scrollable lightbox preview modal with Lenis scroll locking and direct live site links
 */
export function WebsiteShowcaseSection({
  onScopeProject,
}: WebsiteShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [heroErrorMap, setHeroErrorMap] = useState<Record<string, boolean>>({});
  const [fullErrorMap, setFullErrorMap] = useState<Record<string, boolean>>({});

  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeModalButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const prefersReducedMotion = useSafeReducedMotion();
  const { stopScroll, startScroll } = useSmoothScroll();

  const total = SHOWCASE_PROJECTS.length;
  const activeProject = SHOWCASE_PROJECTS[activeIndex] ?? SHOWCASE_PROJECTS[0];

  const selectProject = useCallback(
    (nextIndex: number) => {
      if (nextIndex === activeIndex) return;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(nextIndex);
    },
    [activeIndex],
  );

  const stepProject = useCallback(
    (delta: 1 | -1) => {
      setDirection(delta);
      setActiveIndex((prev) => cycleIndex(prev, delta, total));
    },
    [total],
  );

  const handleOpenModal = useCallback((trigger?: HTMLButtonElement | null) => {
    if (trigger) {
      triggerButtonRef.current = trigger;
    }
    setModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    startScroll();
    requestAnimationFrame(() => {
      triggerButtonRef.current?.focus();
    });
  }, [startScroll]);

  // Reset modal scroll container to top whenever switching projects inside the modal
  useEffect(() => {
    if (modalOpen && modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0;
    }
  }, [activeIndex, modalOpen]);

  // Pause Lenis background scroll and wire keyboard controls while preview modal is open
  useEffect(() => {
    if (!modalOpen) {
      return;
    }

    stopScroll();
    const focusTimer = window.setTimeout(() => {
      closeModalButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleCloseModal();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepProject(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepProject(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      startScroll();
    };
  }, [modalOpen, stopScroll, startScroll, handleCloseModal, stepProject]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let targetIdx: number | null = null;
    if (event.key === 'ArrowRight') {
      targetIdx = cycleIndex(idx, 1, total);
    } else if (event.key === 'ArrowLeft') {
      targetIdx = cycleIndex(idx, -1, total);
    } else if (event.key === 'Home') {
      targetIdx = 0;
    } else if (event.key === 'End') {
      targetIdx = total - 1;
    }

    if (targetIdx !== null) {
      event.preventDefault();
      selectProject(targetIdx);
      tabRefs.current[targetIdx]?.focus();
    }
  };

  return (
    <section
      id="work"
      className="border-t border-[var(--border-hairline)] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* A. Section Header & Slide Controls */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.95rem,3.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--navy)] text-balance">
              Live websites we have built
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Inspect real desktop builds across consumer apps, local trades, mobility, and career studios.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span
              aria-live="polite"
              className="font-mono-tabular text-xs font-semibold text-[var(--ink-muted)] whitespace-nowrap"
            >
              {activeProject.index} / 0{total}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepProject(-1)}
                aria-label="Previous showcased website"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-control)] bg-white text-[var(--navy)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                aria-label="Next showcased website"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-colors duration-150 hover:bg-[var(--navy-elevated)] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>

        {/* B. 4-Project Interactive Switcher Rail */}
        <div
          role="tablist"
          aria-label="Featured website showcase"
          className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
        >
          {SHOWCASE_PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`showcase-tab-${project.id}`}
                aria-selected={isActive}
                aria-controls={`showcase-panel-${project.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectProject(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`group relative flex flex-col items-start rounded-2xl border px-4 py-3.5 text-left transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'border-[var(--navy)]/25 bg-[var(--surface-frost)]'
                    : 'border-[var(--border-hairline)] bg-white hover:border-[var(--navy)]/20 hover:bg-[var(--surface-frost)]/60'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono-tabular text-[11px] font-semibold ${
                      isActive
                        ? 'text-[var(--accent-deep)]'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {project.index}
                  </span>
                  <span className="truncate text-[11px] text-[var(--ink-muted)]">
                    {project.sector}
                  </span>
                </div>
                <span
                  className={`mt-1.5 w-full truncate font-display text-sm font-bold tracking-[-0.015em] sm:text-[15px] ${
                    isActive
                      ? 'text-[var(--navy)]'
                      : 'text-[var(--ink-secondary)] group-hover:text-[var(--navy)]'
                  }`}
                >
                  {project.name}
                </span>

                {isActive && (
                  <motion.span
                    layoutId="showcase-active-tab-line"
                    transition={
                      prefersReducedMotion ? { duration: 0 } : SPRING_SNAP
                    }
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-0 h-[2.5px] rounded-full bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* C. Main Spotlight Viewer Stage (True 16:9 Widescreen Preview + Horizontal Dossier) */}
        <Reveal
          as="div"
          delay={0.05}
          className="mt-5 overflow-hidden rounded-[28px] border border-[var(--border-hairline)] bg-[var(--surface-frost)] p-4 sm:p-6 lg:p-7"
        >
          <div
            role="tabpanel"
            id={`showcase-panel-${activeProject.id}`}
            aria-labelledby={`showcase-tab-${activeProject.id}`}
            className="flex flex-col gap-5 sm:gap-6"
          >
            {/* Top: Full-Width Browser-Framed 16:9 Desktop Capture */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white shadow-[0_14px_34px_-18px_rgba(17,31,60,0.16)]">
              {/* Crisp Browser Chrome Bar */}
              <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[#F9FAFC] px-3.5 sm:px-4">
                <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-center sm:max-w-lg">
                  <div className="flex w-full items-center justify-center gap-1.5 truncate rounded-lg border border-[var(--border-hairline)] bg-white px-3 py-1 text-[11px] text-[var(--ink-secondary)]">
                    <Globe
                      className="h-3 w-3 shrink-0 text-[var(--ink-muted)]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="font-mono-tabular truncate">
                      {activeProject.displayDomain}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(e.currentTarget)}
                    aria-label={`Open full preview of ${activeProject.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-colors hover:bg-slate-200/70 hover:text-[var(--navy)] cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.9} />
                  </button>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${activeProject.name} live site in a new tab`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-colors hover:bg-slate-200/70 hover:text-[var(--navy)]"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                  </a>
                </div>
              </div>

              {/* Interactive Exact 16:9 Real Screenshot Canvas (all 4 captures eagerly cached for instant transitions) */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#EEF2F7]">
                <button
                  type="button"
                  onClick={(e) => handleOpenModal(e.currentTarget)}
                  aria-label={`Inspect full-page preview of ${activeProject.name}`}
                  className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                >
                  {SHOWCASE_PROJECTS.map((project, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <motion.div
                        key={project.id}
                        aria-hidden={!isCurrent}
                        initial={false}
                        animate={{
                          opacity: isCurrent ? 1 : 0,
                          x: isCurrent || prefersReducedMotion ? 0 : direction * -10,
                          scale: isCurrent ? 1 : 1.01,
                        }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.28,
                          ease: EASE_ARCHITECTURAL,
                        }}
                        className={`absolute inset-0 ${
                          isCurrent ? 'z-10' : 'pointer-events-none z-0'
                        }`}
                      >
                        {heroErrorMap[project.id] ? (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FB] to-[#E6EDF7] p-8 text-center">
                            <Globe
                              className="h-8 w-8 text-[var(--navy)]/45"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <p className="mt-3 font-display text-lg font-bold text-[var(--navy)]">
                              {project.name}
                            </p>
                            <p className="mt-1 font-mono-tabular text-xs text-[var(--ink-muted)]">
                              {project.displayDomain}
                            </p>
                          </div>
                        ) : (
                          <Image
                            src={project.heroPreviewSrc}
                            alt={project.imageAlt}
                            fill
                            loading="eager"
                            sizes="(max-width: 1200px) 100vw, 1088px"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setHeroErrorMap((prev) => ({
                                ...prev,
                                [project.id]: true,
                              }))
                            }
                            className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                          />
                        )}
                      </motion.div>
                    );
                  })}

                  {/* Subtle bottom scrim & hover inspection affordance */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#0F1E36]/45 via-[#0F1E36]/12 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <span className="pointer-events-none absolute right-4 bottom-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[var(--navy)]/92 px-3.5 py-2 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-200 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5 text-[var(--accent-bright)]" strokeWidth={2} />
                    <span>Inspect full page</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom: Balanced Horizontal Project Dossier Bar */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-6 lg:min-h-[164px] lg:grid-cols-12 lg:items-center lg:gap-7">
                {/* Narrative Summary (5 cols) */}
                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeProject.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -6 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.22,
                        ease: EASE_ARCHITECTURAL,
                      }}
                    >
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
                        <span className="font-mono-tabular font-semibold text-[var(--accent-deep)]">
                          {activeProject.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeProject.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeProject.projectType}</span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--navy)] sm:text-2xl">
                          {activeProject.name}
                        </h3>
                        <p className="text-xs font-medium text-[var(--navy)]/70 sm:text-sm">
                          {activeProject.tagline}
                        </p>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {activeProject.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Build Highlights (4 cols) */}
                <div className="border-t border-[var(--border-hairline)] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                  <p className="text-xs font-semibold text-[var(--navy)]">
                    Build highlights
                  </p>
                  <ul className="mt-3 space-y-2">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-deep)]"
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Stack (3 cols) */}
                <div className="flex flex-col gap-2.5 border-t border-[var(--border-hairline)] pt-5 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group btn-pill-navy flex h-11 w-full items-center justify-between rounded-full pl-5 pr-1.5 text-sm font-semibold leading-none whitespace-nowrap"
                  >
                    <span>Visit live site</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--navy)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.1} />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(e.currentTarget)}
                    className="btn-pill-light flex h-10 w-full items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold leading-none whitespace-nowrap cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Full preview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onScopeProject(activeProject.scopeMap, activeProject.name)
                    }
                    className="inline-flex min-h-[32px] items-center justify-center gap-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--navy)] cursor-pointer"
                  >
                    <span>Build something like this</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* D. Accessible Full-Page Scrollable Preview Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.name} full website preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                handleCloseModal();
              }
            }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[rgba(11,20,38,0.68)] p-3 sm:p-6 backdrop-blur-xs"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 16, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 12, scale: 0.985 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.24,
                ease: EASE_ARCHITECTURAL,
              }}
              className="flex h-[min(90dvh,880px)] w-full max-w-6xl flex-col overflow-hidden rounded-[24px] border border-white/20 bg-white shadow-2xl"
            >
              {/* Modal Top Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-frost)] px-4 py-3 sm:px-6">
                <div className="min-w-0 flex items-center gap-2.5">
                  <span className="font-mono-tabular text-xs font-semibold text-[var(--accent-deep)]">
                    {activeProject.index}
                  </span>
                  <h3 className="truncate font-display text-sm font-bold text-[var(--navy)] sm:text-base">
                    {activeProject.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="hidden md:inline text-xs text-[var(--ink-muted)]"
                  >
                    ·
                  </span>
                  <span className="hidden md:inline font-mono-tabular truncate text-xs text-[var(--ink-muted)]">
                    {activeProject.displayDomain}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Modal Prev / Next Switcher */}
                  <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => stepProject(-1)}
                      aria-label="Previous project preview"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--navy)] transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                    <span className="font-mono-tabular px-1.5 text-[11px] font-semibold text-[var(--ink-muted)]">
                      {activeProject.index} / 0{total}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepProject(1)}
                      aria-label="Next project preview"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--navy)] transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>

                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-navy inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold leading-none whitespace-nowrap"
                  >
                    <span>Visit live site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>

                  <button
                    ref={closeModalButtonRef}
                    type="button"
                    onClick={handleCloseModal}
                    aria-label="Close preview modal"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-control)] bg-white text-[var(--navy)] transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>
              </div>

              {/* Scrollable Full-Page Website Capture Viewport */}
              <div
                ref={modalScrollRef}
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain bg-[#EEF2F7]"
              >
                <div className="mx-auto max-w-[1180px] bg-white shadow-sm">
                  {fullErrorMap[activeProject.id] ? (
                    <div className="flex min-h-[420px] flex-col items-center justify-center p-10 text-center">
                      <Globe
                        className="h-10 w-10 text-[var(--navy)]/40"
                        strokeWidth={1.5}
                      />
                      <p className="mt-4 font-display text-lg font-bold text-[var(--navy)]">
                        Preview unavailable for {activeProject.name}
                      </p>
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill-navy mt-5 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
                      >
                        <span>Open live site</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  ) : (
                    <Image
                      key={activeProject.fullPreviewSrc}
                      src={activeProject.fullPreviewSrc}
                      alt={`Full-page desktop preview of ${activeProject.name}`}
                      width={activeProject.fullWidth}
                      height={activeProject.fullHeight}
                      priority
                      sizes="(max-width: 1280px) 94vw, 1180px"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFullErrorMap((prev) => ({
                          ...prev,
                          [activeProject.id]: true,
                        }))
                      }
                      className="block h-auto w-full"
                    />
                  )}
                </div>

                {/* Modal End-of-Page Footer Action */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] bg-white px-5 py-4 sm:px-6">
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Want to explore animations and live interactions on{' '}
                    <span className="font-semibold text-[var(--navy)]">
                      {activeProject.name}
                    </span>
                    ?
                  </p>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        handleCloseModal();
                        onScopeProject(
                          activeProject.scopeMap,
                          activeProject.name,
                        );
                      }}
                      className="btn-pill-light inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold cursor-pointer"
                    >
                      <span>Build something similar</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill-amber inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
                    >
                      <span>Open live site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
