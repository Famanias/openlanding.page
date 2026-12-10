'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  PointerVector,
  TIDEWELL_SPRINGS,
  formatCurrency,
  normalizePointerPosition,
} from '../../lib/tidewell';
import { TidewellMark } from './TidewellVisuals';
import { StudioWindowsillScene } from './StudioWindowsillScene';
import {
  AnimatedNavLink,
  KineticText,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

const TICKER_EVENTS = [
  'Lead scored 92 → routed to Maya',
  'Workflow deployed for a SaaS client',
  '412 contacts enriched in HubSpot',
  'Duplicate company merged · Kestrel',
  'Quarterly forecast reconciled',
  'Renewal reminder armed · Alder & Co.',
];

export function FooterAndStatusBar() {
  const [clockText, setClockText] = useState('--:--:--');
  const [year, setYear] = useState(2026);
  const [managedPipeline, setManagedPipeline] = useState(4821400);
  const [lampOn, setLampOn] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pointer, setPointer] = useState<PointerVector>({ x: 0, y: 0 });
  const footerRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setYear(now.getFullYear());
      setClockText(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    updateClock();
    const clockTimer = window.setInterval(updateClock, 1000);

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPref = () => setReducedMotion(mediaQuery.matches);
    const motionRaf = window.requestAnimationFrame(syncMotionPref);
    mediaQuery.addEventListener('change', syncMotionPref);

    let counterTimer: number | undefined;

    if (!mediaQuery.matches) {
      const increments = [1200, 3400, 1850, 2600, 950];
      let idx = 0;
      counterTimer = window.setInterval(() => {
        const bump = increments[idx % increments.length];
        idx += 1;
        setManagedPipeline((prev) => prev + bump);
      }, 4200);
    }

    return () => {
      window.clearInterval(clockTimer);
      window.cancelAnimationFrame(motionRaf);
      mediaQuery.removeEventListener('change', syncMotionPref);
      if (counterTimer) window.clearInterval(counterTimer);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (reducedMotion) return;
      const el = footerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const next = normalizePointerPosition(e.clientX, e.clientY, rect);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = window.requestAnimationFrame(() => {
        setPointer(next);
        rafRef.current = null;
      });
    },
    [reducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setPointer({ x: 0, y: 0 });
  }, []);

  return (
    <>
      {/* Full Editorial Live Footer with 100% Hardcoded 2.5D Studio Windowsill */}
      <footer
        ref={footerRef}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="relative overflow-hidden bg-[var(--paper)] pt-6"
      >
        {/* Multi-layer 2.5D Hardcoded SVG Studio Windowsill Diorama */}
        <StudioWindowsillScene
          pointer={pointer}
          lampOn={lampOn}
          onToggleLamp={() => setLampOn((prev) => !prev)}
          reducedMotion={reducedMotion}
        />

        {/* Foreground Editorial Content (kept cleanly in the open cream plaster wall above the sill) */}
        <div className="pointer-events-none relative z-10 pb-[245px] sm:pb-[305px] lg:pb-[328px]">
          {/* Halftone wave divider */}
          <div
            aria-hidden="true"
            className="mx-auto max-w-[var(--container)] px-4 sm:px-6"
          >
            <svg
              viewBox="0 0 1440 28"
              preserveAspectRatio="none"
              className="h-6 w-full text-[var(--ink)] opacity-25"
            >
              <motion.path
                d="M0 14 Q 90 2, 180 14 T 360 14 T 540 14 T 720 14 T 900 14 T 1080 14 T 1260 14 T 1440 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              />
            </svg>
          </div>

          <div className="pointer-events-auto mx-auto mt-10 max-w-[var(--container)] px-4 sm:px-6">
            <StaggerGroup
              stagger={0.07}
              className="grid grid-cols-2 gap-8 border-b border-[var(--line)] pb-10 md:grid-cols-12"
            >
              {/* Brand column */}
              <StaggerItem y={16} className="col-span-2 md:col-span-5">
                <motion.a
                  href="#"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={TIDEWELL_SPRINGS.snappy}
                  className="inline-flex items-center gap-2.5 text-[var(--ink)]"
                >
                  <TidewellMark className="h-[18px] w-[26px]" />
                  <span className="font-editorial text-[22px] font-medium tracking-[-0.025em]">
                    Tidewell.
                  </span>
                </motion.a>
                <p className="mt-3 max-w-[300px] text-[14px] leading-[22px] text-[var(--ink-soft)]">
                  Done-for-you CRM ops by human strategists and quiet AI agents.
                </p>
              </StaggerItem>

              {/* Services */}
              <StaggerItem y={16} className="md:col-span-2">
                <h3 className="font-data text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                  Services
                </h3>
                <ul className="mt-3.5 flex flex-col gap-2.5 text-[14px] text-[var(--ink)]">
                  <li>
                    <AnimatedNavLink href="#services">
                      Setup &amp; Schema
                    </AnimatedNavLink>
                  </li>
                  <li>
                    <AnimatedNavLink href="#services">
                      Migrations
                    </AnimatedNavLink>
                  </li>
                  <li>
                    <AnimatedNavLink href="#services">
                      Automation
                    </AnimatedNavLink>
                  </li>
                  <li>
                    <AnimatedNavLink href="#services">
                      Data Hygiene
                    </AnimatedNavLink>
                  </li>
                </ul>
              </StaggerItem>

              {/* Company */}
              <StaggerItem y={16} className="md:col-span-2">
                <h3 className="font-data text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                  Company
                </h3>
                <ul className="mt-3.5 flex flex-col gap-2.5 text-[14px] text-[var(--ink)]">
                  <li>
                    <AnimatedNavLink href="#process">
                      Process
                    </AnimatedNavLink>
                  </li>
                  <li>
                    <AnimatedNavLink href="#how-it-works">
                      Humans + AI
                    </AnimatedNavLink>
                  </li>
                  <li>
                    <AnimatedNavLink href="#work">
                      Field Notes
                    </AnimatedNavLink>
                  </li>
                  <li>
                    <AnimatedNavLink href="#pricing">
                      Pricing
                    </AnimatedNavLink>
                  </li>
                </ul>
              </StaggerItem>

              {/* Resources */}
              <StaggerItem y={16} className="col-span-2 md:col-span-3">
                <h3 className="font-data text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                  Resources
                </h3>
                <ul className="mt-3.5 flex flex-col gap-2.5 text-[14px] text-[var(--ink)]">
                  <li className="flex items-center gap-2">
                    <AnimatedNavLink href="#pricing">
                      CRM Leak Calculator
                    </AnimatedNavLink>
                    <span className="font-data rounded-full bg-[var(--ink)] px-2 py-0.5 text-[10px] font-medium text-[var(--paper-hero)]">
                      New
                    </span>
                  </li>
                  <li>
                    <AnimatedNavLink href="#clarity">
                      Chaos to Clarity Demo
                    </AnimatedNavLink>
                  </li>
                  <li>
                    <AnimatedNavLink href="#book">
                      Book a 20-min Audit
                    </AnimatedNavLink>
                  </li>
                </ul>
              </StaggerItem>
            </StaggerGroup>

            {/* Colophon Row */}
            <KineticText
              delay={0.14}
              y={10}
              className="font-data mt-6 flex flex-col items-start justify-between gap-3 text-[12px] text-[var(--ink-soft)] sm:flex-row sm:items-center"
            >
              <span>© {year} Tidewell Operations LLC.</span>
              <span>Printed digitally in Portland &amp; Lisbon · Zero buzzwords.</span>
            </KineticText>
          </div>
        </div>
      </footer>

      {/* Sticky Live Status Bar */}
      <aside
        aria-label="Live Tidewell operations status"
        className="sticky bottom-0 z-50 border-t border-[rgba(232,178,122,0.28)] bg-[var(--ink)] text-[var(--paper-hero)]"
      >
        <div className="mx-auto flex h-[44px] max-w-[1440px] items-center justify-between gap-4 px-4 font-data text-[12px] sm:px-6">
          {/* Left: pulsing status dot + Team online + local clock */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="status-dot-calm inline-block h-2 w-2 rounded-full bg-[var(--accent-bright)]"
            />
            <span className="text-[var(--paper-hero)]">Team online</span>
            <span
              aria-hidden="true"
              className="hidden text-[rgba(246,238,219,0.4)] sm:inline"
            >
              ·
            </span>
            <span
              data-testid="live-clock"
              className="hidden text-[rgba(246,238,219,0.82)] sm:inline"
            >
              {clockText}
            </span>
          </div>

          {/* Center: hover/focus-pausing anonymized ticker */}
          <div
            tabIndex={0}
            aria-label="Recent anonymized CRM activity ticker. Hover or focus to pause."
            className="ticker-shell relative hidden min-w-0 flex-1 overflow-hidden lg:block"
            style={{
              maskImage:
                'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
            }}
          >
            <div className="ticker-track gap-8 text-[rgba(246,238,219,0.84)]">
              {[...TICKER_EVENTS, ...TICKER_EVENTS].map((event, idx) => (
                <span
                  key={`${event}-${idx}`}
                  className="inline-flex items-center gap-8 whitespace-nowrap"
                >
                  <span>{event}</span>
                  <span aria-hidden="true" className="text-[var(--accent)]">
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Right: live pipeline counter */}
          <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-right">
            <span className="hidden text-[rgba(246,238,219,0.74)] sm:inline">
              Pipeline managed this month:
            </span>
            <span className="text-[rgba(246,238,219,0.74)] sm:hidden">
              Managed:
            </span>
            <span
              data-testid="live-pipeline-counter"
              className="font-medium text-[var(--accent-bright)]"
            >
              {formatCurrency(managedPipeline)}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
