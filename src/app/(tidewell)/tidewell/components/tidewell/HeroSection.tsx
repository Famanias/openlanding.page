'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TIDEWELL_SPRINGS } from '../../lib/tidewell';
import {
  EyebrowPill,
  PrimaryPillAction,
  PrintImage,
  TidewellMark,
} from './TidewellVisuals';
import {
  AnimatedNavLink,
  KineticText,
  MaskedWordHeading,
  ParallaxBackdrop,
} from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Clarity', href: '#clarity' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
];

const RIVER_PATH_D =
  'M 852 474 C 902 482, 900 496, 810 498 C 715 500, 645 502, 655 518 C 668 536, 808 538, 814 568 C 820 598, 705 606, 612 612 C 520 618, 472 642, 498 672 C 530 706, 678 692, 775 654 C 875 615, 978 602, 1072 630 C 1118 644, 1152 666, 1178 688';

const CLEAN_RECORDS_BARS = [
  { month: 'Jan', h: 52, forest: false },
  { month: 'Feb', h: 64, forest: true },
  { month: 'Mar', h: 58, forest: false },
  { month: 'Apr', h: 74, forest: true },
  { month: 'May', h: 79, forest: false },
  { month: 'Jun', h: 86, forest: true },
  { month: 'Jul', h: 92, forest: false },
  { month: 'Aug', h: 98, forest: true },
];

export function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroFrameRef = useRef<HTMLDivElement | null>(null);
  const fogCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const riverPathRef = useRef<SVGPathElement | null>(null);
  const dealDotRefs = useRef<Array<SVGCircleElement | null>>([]);

  // Interactive halftone valley mist canvas
  useEffect(() => {
    const canvas = fogCanvasRef.current;
    const container = heroFrameRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -999, y: -999, active: false };
    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    container.addEventListener('mousemove', handleMove, { passive: true });
    container.addEventListener('mouseleave', handleLeave);

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.00055;
      const spacing = width < 640 ? 28 : 24;
      const startY = height * 0.34;
      const endY = height * 0.92;

      for (let y = startY; y < endY; y += spacing) {
        const verticalRatio = (y - startY) / Math.max(1, endY - startY);
        const mistEnvelope = Math.sin(verticalRatio * Math.PI);
        for (let x = 14; x < width - 14; x += spacing) {
          const wave =
            Math.sin(x * 0.011 + t * 1.4 + y * 0.009) * 0.5 +
            Math.cos(y * 0.015 - t * 0.9) * 0.5;
          let radius = 1.05 + (wave * 0.5 + 0.5) * 1.05 * mistEnvelope;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140) {
              const pull = 1 - dist / 140;
              radius += pull * 1.9;
            }
          }

          const isCreamDot = verticalRatio > 0.32;
          ctx.fillStyle = isCreamDot
            ? `rgba(246, 238, 219, ${(0.07 + mistEnvelope * 0.09).toFixed(3)})`
            : `rgba(31, 61, 43, ${(0.05 + mistEnvelope * 0.06).toFixed(3)})`;

          ctx.beginPath();
          ctx.arc(x + Math.sin(t + y * 0.02) * 3.5, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame(0);

    return () => {
      ro.disconnect();
      container.removeEventListener('mousemove', handleMove);
      container.removeEventListener('mouseleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Winding river traveling gold deal dots via getPointAtLength()
  useEffect(() => {
    const pathEl = riverPathRef.current;
    if (!pathEl) return;

    const totalLen = pathEl.getTotalLength();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offsets = [0.06, 0.25, 0.45, 0.67, 0.86];

    const placeDots = (phase: number) => {
      offsets.forEach((baseOffset, idx) => {
        const dot = dealDotRefs.current[idx];
        if (!dot) return;
        const pos = ((baseOffset + phase) % 1) * totalLen;
        const pt = pathEl.getPointAtLength(pos);
        dot.setAttribute('cx', pt.x.toFixed(1));
        dot.setAttribute('cy', pt.y.toFixed(1));
      });
    };

    if (reducedMotion) {
      placeDots(0);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 14500;
      placeDots(elapsed);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="bg-[var(--paper-hero)] p-2 sm:p-3 md:p-[12px]">
      <div
        ref={heroFrameRef}
        className="relative flex min-h-[calc(100svh-56px)] flex-col justify-between overflow-hidden rounded-[8px] border border-[var(--line)] md:min-h-[calc(100svh-68px)]"
      >
        {/* Full-bleed ./hero.jpg print background with smooth scroll parallax */}
        <ParallaxBackdrop parallaxPx={24} className="z-0">
          <PrintImage
            src="/templates/tidewell/hero_c2c418bc.jpg"
            alt="Aerial risograph print of a misty forest valley with warm cream sky and a winding peach-gold river"
            sizes="100vw"
            priority
            objectPosition="center center"
            fallbackLabel="Misty Valley Risograph"
          />
        </ParallaxBackdrop>

        {/* Interactive Halftone Fog Canvas */}
        <canvas
          ref={fogCanvasRef}
          aria-hidden="true"
          data-testid="hero-fog-canvas"
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
        />

        {/* Exact Winding River SVG Overlay aligned to ./hero.jpg */}
        <svg
          viewBox="0 0 1376 768"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
        >
          <defs>
            <filter id="river-gold-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            ref={riverPathRef}
            d={RIVER_PATH_D}
            fill="none"
            stroke="#F0C287"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#river-gold-glow)"
            className="river-stroke-animate opacity-90"
          />

          {[0, 1, 2, 3, 4].map((idx) => (
            <circle
              key={idx}
              ref={(el) => {
                dealDotRefs.current[idx] = el;
              }}
              r="4.5"
              fill="#F6EEDB"
              stroke="#E8B27A"
              strokeWidth="2"
              filter="url(#river-gold-glow)"
            />
          ))}
        </svg>

        {/* Top Floating Frosted-Paper Navbar */}
        <motion.header
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={TIDEWELL_SPRINGS.expressive}
          className="relative z-20 mx-auto w-full max-w-[var(--container)] px-2 pt-3 sm:px-3 sm:pt-4"
        >
          <div className="flex items-center justify-between gap-4 rounded-[14px] border border-[var(--line)] bg-[var(--glass-bg)] px-4 py-2.5 backdrop-blur-[14px] transition-colors duration-200 hover:border-[var(--line-strong)] sm:px-5">
            {/* Zone 1: Brand mark & serif wordmark */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={TIDEWELL_SPRINGS.snappy}
              className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[var(--ink)]"
            >
              <TidewellMark className="h-[18px] w-[26px] transition-transform duration-300 group-hover:scale-110" />
              <span className="font-editorial text-[22px] font-medium tracking-[-0.025em]">
                Tidewell.
              </span>
            </motion.a>

            {/* Zone 2: 5 clean single-line nav links */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 md:flex"
            >
              {NAV_LINKS.map((item) => (
                <AnimatedNavLink
                  key={item.href}
                  href={item.href}
                  className="text-[14px] font-medium text-[var(--ink)] transition-colors duration-150 hover:text-[var(--ink-deep)]"
                >
                  {item.label}
                </AnimatedNavLink>
              ))}
            </nav>

            {/* Zone 3: Compact Primary CTA Pill + mobile drawer toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:block">
                <PrimaryPillAction href="#book" icon="up-right" compact>
                  Book a call
                </PrimaryPillAction>
              </div>

              <motion.button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                whileTap={{ scale: 0.92 }}
                transition={TIDEWELL_SPRINGS.snappy}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--line-strong)] text-[var(--ink)] transition-colors hover:bg-[rgba(31,61,43,0.06)] md:hidden cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.button>
            </div>
          </div>

          {/* Accessible Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                key="mobile-nav"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={TIDEWELL_SPRINGS.snappy}
                className="mt-2 origin-top rounded-[14px] border border-[var(--line)] bg-[var(--paper-hero)] p-4 md:hidden"
              >
                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...TIDEWELL_SPRINGS.snappy, delay: idx * 0.03 }}
                    >
                      <a
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-[10px] px-3 py-2.5 text-[15px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
                      >
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-3 border-t border-[var(--line)] pt-3">
                  <PrimaryPillAction
                    href="#book"
                    icon="up-right"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full justify-between"
                  >
                    Book a call
                  </PrimaryPillAction>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>

        {/* Center Hero Copy Block in the Open Cream Sky Zone */}
        <div className="relative z-10 mx-auto flex w-full max-w-[var(--container)] flex-1 flex-col items-center px-4 pt-4 pb-4 text-center sm:px-6 md:pt-5">
          <div
            className="relative max-w-[740px] rounded-[24px] px-4 py-3 sm:px-8 sm:py-4"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(246, 238, 219, 0.96) 0%, rgba(246, 238, 219, 0.86) 60%, transparent 88%)',
            }}
          >
            <KineticText immediate delay={0.04} y={10} className="mb-3">
              <EyebrowPill>HUBSPOT · SALESFORCE · PIPEDRIVE</EyebrowPill>
            </KineticText>

            <MaskedWordHeading
              as="h1"
              immediate
              baseDelay={0.1}
              wordStep={0.06}
              text="Your CRM, finally handled."
              className="hero-display text-[var(--ink)]"
            />

            <KineticText immediate delay={0.28} y={12}>
              <p className="mx-auto mt-3 max-w-[540px] text-[15px] leading-[24px] text-[var(--ink)] sm:text-[16px]">
                Human strategists + AI agents running your CRM weekly. We&apos;ve
                seen your CRM. We&apos;re not judging. Much.
              </p>
            </KineticText>

            <KineticText
              immediate
              delay={0.36}
              y={12}
              className="mt-5 flex flex-wrap items-center justify-center gap-3"
            >
              <PrimaryPillAction href="#book" icon="right">
                Book a call
              </PrimaryPillAction>

              <motion.a
                href="#how-it-works"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.965, y: 0 }}
                transition={TIDEWELL_SPRINGS.snappy}
                className="group inline-flex h-[44px] items-center gap-2 rounded-[10px] border border-[var(--line-strong)] bg-[rgba(246,238,219,0.9)] px-5 text-[14px] font-medium text-[var(--ink)] whitespace-nowrap shrink-0 backdrop-blur-[8px] transition-colors duration-150 hover:border-[var(--ink)] hover:bg-[var(--paper-hero)]"
              >
                <span>See how it works</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </KineticText>
          </div>
        </div>

        {/* Lower Hillside Telemetry Cards — Flanked Left & Right so Center Gold River Stays Clear */}
        <div className="relative z-10 mx-auto w-full max-w-[var(--container)] px-2 pb-4 sm:px-3 sm:pb-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            {/* Left Frosted Glass Card: Clean Records 98.4% + 8 pill bars */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -5, transition: TIDEWELL_SPRINGS.snappy }}
              transition={{ ...TIDEWELL_SPRINGS.expressive, delay: 0.34 }}
              className="w-full rounded-[20px] border border-[rgba(246,238,219,0.34)] p-4 backdrop-blur-[16px] transition-colors duration-200 hover:border-[rgba(246,238,219,0.62)] md:w-[276px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(31,61,43,0.52) 0%, rgba(21,43,30,0.68) 100%)',
              }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-data text-[11px] uppercase tracking-[0.06em] text-[rgba(246,238,219,0.82)]">
                  Clean Records
                </span>
                <span className="font-data text-[24px] font-medium leading-none text-[var(--paper-hero)]">
                  98.4%
                </span>
              </div>

              <div className="mt-4 flex h-[64px] items-end justify-between gap-2">
                {CLEAN_RECORDS_BARS.map((bar, idx) => (
                  <motion.div
                    key={bar.month}
                    whileHover={{ y: -3 }}
                    transition={TIDEWELL_SPRINGS.snappy}
                    className="flex flex-1 flex-col items-center gap-1.5"
                  >
                    <div className="flex h-[46px] w-full items-end justify-center">
                      <motion.span
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{
                          ...TIDEWELL_SPRINGS.expressive,
                          delay: 0.44 + idx * 0.045,
                        }}
                        className={`block w-[12px] origin-bottom rounded-full border ${
                          bar.forest
                            ? 'bg-[var(--ink)] border-[rgba(246,238,219,0.45)]'
                            : 'bg-[var(--paper-hero)] border-transparent'
                        }`}
                        style={{ height: `${Math.round(bar.h * 0.46)}px` }}
                      />
                    </div>
                    <span className="font-data text-[10px] text-[rgba(246,238,219,0.8)]">
                      {bar.month}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Frosted Glass Card: Dark Forest Pipeline Synced + 2 activity rows */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -5, transition: TIDEWELL_SPRINGS.snappy }}
              transition={{ ...TIDEWELL_SPRINGS.expressive, delay: 0.44 }}
              className="w-full rounded-[20px] border border-[rgba(246,238,219,0.36)] p-3 backdrop-blur-[16px] transition-colors duration-200 hover:border-[rgba(246,238,219,0.66)] md:w-[292px]"
              style={{
                backgroundColor: 'rgba(246, 238, 219, 0.24)',
              }}
            >
              {/* Inset dark-forest panel */}
              <div className="rounded-[14px] bg-[var(--ink)] px-4 py-3 text-[var(--paper-hero)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-data text-[11px] uppercase tracking-[0.06em] text-[rgba(246,238,219,0.74)]">
                      Pipeline Synced
                    </div>
                    <div className="font-data mt-1 text-[26px] font-medium leading-none text-[var(--paper-hero)]">
                      $4.2M
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 84 34"
                    className="mt-1 h-[34px] w-[84px] shrink-0"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M3 28 L16 24 L29 25 L43 16 L56 18 L69 9 L81 5"
                      fill="none"
                      stroke="#F0C287"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.95, delay: 0.56, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                    <motion.circle
                      cx="81"
                      cy="5"
                      r="3"
                      fill="#F0C287"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ ...TIDEWELL_SPRINGS.snappy, delay: 1.15 }}
                    />
                  </svg>
                </div>
              </div>

              {/* 2 recent activity rows */}
              <div className="mt-2.5 flex flex-col gap-1.5">
                <motion.div
                  whileHover={{ x: 3 }}
                  transition={TIDEWELL_SPRINGS.snappy}
                  className="flex items-center justify-between rounded-[10px] bg-[rgba(246,238,219,0.9)] px-3 py-2 text-[12px] text-[var(--ink)] transition-colors hover:bg-[var(--paper-hero)]"
                >
                  <span className="font-medium">412 dupes merged</span>
                  <span className="font-data text-[11px] text-[var(--ink-soft)]">
                    2m ago
                  </span>
                </motion.div>
                <motion.div
                  whileHover={{ x: 3 }}
                  transition={TIDEWELL_SPRINGS.snappy}
                  className="flex items-center justify-between rounded-[10px] bg-[rgba(246,238,219,0.9)] px-3 py-2 text-[12px] text-[var(--ink)] transition-colors hover:bg-[var(--paper-hero)]"
                >
                  <span className="font-medium">Lead routed → Maya</span>
                  <span className="font-data text-[11px] text-[var(--ink-soft)]">
                    Just now
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
