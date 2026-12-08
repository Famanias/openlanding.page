'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, STUDIO_LOCKUP } from '../../data/elevateData';
import { HEADER_OFFSET_PX, SPRING_SNAP } from '../../lib/motionTokens';
import {
  getActiveSectionId,
  type SectionBound,
} from '../../lib/scrollLogic';
import { useSmoothScroll } from './motion/SmoothScrollProvider';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';
import { ElevateLogo } from './ElevateLogo';

interface SiteHeaderProps {
  mobileMenuOpen: boolean;
  onOpenMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onNavigateSection: (href: string) => void;
}

/**
 * Floating white capsule top bar with:
 * - Active-section spring indicator (`layoutId`) driven by cached section bounds
 * - 2px amber reading progress line (`scaleX` mapped directly from page `scrollYProgress`)
 * - Lenis pause/resume (`stopScroll`/`startScroll`) and `data-lenis-prevent` on mobile drawer
 */
export function SiteHeader({
  mobileMenuOpen,
  onOpenMobileMenu,
  onCloseMobileMenu,
  onNavigateSection,
}: SiteHeaderProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const boundsRef = useRef<SectionBound[]>([]);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const { stopScroll, startScroll } = useSmoothScroll();
  const { scrollY, scrollYProgress } = useScroll();

  const measureSectionBounds = useCallback(() => {
    if (typeof window === 'undefined') return;
    const nextBounds: SectionBound[] = [];
    for (const item of NAV_LINKS) {
      const id = item.href.replace(/^#/, '');
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      nextBounds.push({
        id,
        top,
        bottom: top + rect.height,
      });
    }
    boundsRef.current = nextBounds;
    setActiveSectionId(
      getActiveSectionId(window.scrollY, nextBounds, HEADER_OFFSET_PX + 24),
    );
  }, []);

  useEffect(() => {
    let rafId = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measureSectionBounds);
    };

    scheduleMeasure();
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(document.body);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', scheduleMeasure);
      resizeObserver?.disconnect();
    };
  }, [measureSectionBounds]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextId = getActiveSectionId(
      latest,
      boundsRef.current,
      HEADER_OFFSET_PX + 24,
    );
    setActiveSectionId((prev) => (prev === nextId ? prev : nextId));
  });

  // Pause Lenis background scroll while mobile menu drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      startScroll();
      return;
    }

    stopScroll();
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobileMenu();
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      startScroll();
    };
  }, [mobileMenuOpen, onCloseMobileMenu, stopScroll, startScroll]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    if (mobileMenuOpen) {
      onCloseMobileMenu();
      startScroll();
    }
    onNavigateSection(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4 pointer-events-none">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div
            className="relative pointer-events-auto flex h-14 w-full items-center justify-between gap-6 rounded-full border border-[rgba(17,31,60,0.08)] bg-white/92 px-3 pl-5 backdrop-blur-md"
            style={{ boxShadow: 'var(--shadow-nav)' }}
          >
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="inline-flex items-center gap-2.5 text-[var(--navy)] no-underline whitespace-nowrap shrink-0"
          >
            <ElevateLogo height={20} tone="dark-ink" />
            <span className="font-display text-[15px] font-bold tracking-[-0.02em] leading-none">
              {STUDIO_LOCKUP}
            </span>
          </a>

          {/* Zone 2: 4 Clean Single-Line Text Navigation Links with Spring Active Indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1.5"
          >
            {NAV_LINKS.map((item) => {
              const id = item.href.replace(/^#/, '');
              const isActive = activeSectionId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[var(--navy)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--navy)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="site-header-active-nav"
                      transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAP}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action Pill (Desktop) / Compact Menu Button (Mobile) */}
          <div className="flex items-center shrink-0">
            <motion.a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={SPRING_SNAP}
              className="group btn-pill-navy hidden md:inline-flex h-10 items-center gap-2.5 rounded-full pl-4 pr-1.5 text-[13px] font-semibold leading-none whitespace-nowrap shrink-0"
            >
              <span>Start a project</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[var(--navy)] transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </motion.a>

            <button
              ref={triggerRef}
              type="button"
              onClick={onOpenMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="md:hidden inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--border-control)] bg-white px-3.5 text-sm font-medium text-[var(--navy)] whitespace-nowrap shrink-0"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
              <span>Menu</span>
            </button>
          </div>

          {/* 2px Amber Reading Progress Line (direct scrollYProgress -> scaleX, compositor-only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-7 bottom-0 h-[2px] overflow-hidden rounded-full"
          >
            <motion.div
              data-testid="scroll-progress-bar"
              style={{
                scaleX: prefersReducedMotion ? 0 : scrollYProgress,
                transformOrigin: '0% 50%',
              }}
              className="h-full w-full bg-[var(--accent)]"
            />
          </div>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-[rgba(11,20,38,0.48)] p-4 pt-5 backdrop-blur-xs md:hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                onCloseMobileMenu();
                triggerRef.current?.focus();
              }
            }}
          >
            <motion.div
              data-lenis-prevent
              initial={prefersReducedMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
              transition={SPRING_SNAP}
              className="max-h-[calc(100dvh-2.5rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-[var(--border-hairline)] bg-white p-5"
              style={{ boxShadow: 'var(--shadow-floating)' }}
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <span className="inline-flex items-center gap-2.5 text-[var(--navy)]">
                  <ElevateLogo height={20} tone="dark-ink" />
                  <span className="font-display text-base font-bold tracking-[-0.02em]">
                    {STUDIO_LOCKUP}
                  </span>
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => {
                    onCloseMobileMenu();
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-control)] text-[var(--navy)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <nav aria-label="Mobile links" className="mt-4 flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const id = item.href.replace(/^#/, '');
                  const isActive = activeSectionId === id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-2xl px-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--surface-subtle)] text-[var(--navy)]'
                          : 'text-[var(--navy)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} />
                    </a>
                  );
                })}
              </nav>

              <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="btn-pill-navy flex h-12 w-full items-center justify-center gap-2.5 rounded-full text-sm font-semibold"
                >
                  <span>Start a project</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
