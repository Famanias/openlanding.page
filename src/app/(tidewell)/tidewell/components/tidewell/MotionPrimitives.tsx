'use client';

import React, { useRef } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  TIDEWELL_SPRINGS,
  computeBoundedParallaxRange,
  computeStaggerDelay,
} from '../../lib/tidewell';

const VIEWPORT_ONCE = { once: true, amount: 'some' as const };

/**
 * Global MotionConfig honoring OS reduced-motion preferences plus a crisp
 * 2px peach-gold scroll progress hairline across the top edge of the viewport.
 */
export function TidewellMotionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[95] h-[2.5px] origin-left bg-[var(--accent)]"
      />
      {children}
    </MotionConfig>
  );
}

interface MaskedWordHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  baseDelay?: number;
  wordStep?: number;
}

/**
 * Masked word-by-word spring rise for display & section headings.
 * Each word rises out of an overflow-hidden baseline clip with lively editorial overshoot.
 */
export function MaskedWordHeading({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  baseDelay = 0.04,
  wordStep = 0.045,
}: MaskedWordHeadingProps) {
  const words = text.split(' ');
  const MotionHeading =
    as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : motion.h2;

  return (
    <MotionHeading
      className={className}
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={VIEWPORT_ONCE}
    >
      {words.map((word, idx) => {
        const delay = computeStaggerDelay(idx, wordStep, baseDelay, 0.55);
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.24em] last:mr-0"
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: '108%', opacity: 0, rotate: 1.2 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  rotate: 0,
                  transition: {
                    ...TIDEWELL_SPRINGS.expressive,
                    delay,
                  },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </MotionHeading>
  );
}

/**
 * Kinetic entrance wrapper for eyebrows, body copy, captions, and kickers.
 */
export function KineticText({
  children,
  className = '',
  delay = 0.08,
  y = 14,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ ...TIDEWELL_SPRINGS.expressive, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Orchestrated staggered cascade container for card grids, trust logos, and lists.
 */
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.075,
  delayChildren = 0.04,
  as = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  as?: 'div' | 'ol' | 'ul';
}) {
  const MotionTag = as === 'ol' ? motion.ol : as === 'ul' ? motion.ul : motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className = '',
  as = 'div',
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
  y?: number;
}) {
  const MotionTag =
    as === 'li' ? motion.li : as === 'article' ? motion.article : motion.div;

  return (
    <MotionTag
      className={className}
      variants={{
        hidden: { opacity: 0, y, scale: 0.975 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: TIDEWELL_SPRINGS.expressive,
        },
      }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Tactile kinetic card surface with expressive entrance, weighted spring hover lift,
 * press settle, and ink-border intensification. Adds `group` for child plate zoom.
 */
export function KineticCard({
  children,
  className = '',
  liftY = -6,
  as = 'article',
  'data-testid': dataTestId,
}: {
  children: React.ReactNode;
  className?: string;
  liftY?: number;
  as?: 'article' | 'div' | 'li';
  'data-testid'?: string;
}) {
  const MotionTag =
    as === 'li' ? motion.li : as === 'div' ? motion.div : motion.article;

  return (
    <MotionTag
      data-testid={dataTestId}
      variants={{
        hidden: { opacity: 0, y: 26, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: TIDEWELL_SPRINGS.expressive,
        },
      }}
      whileHover={{
        y: liftY,
        transition: TIDEWELL_SPRINGS.snappy,
      }}
      whileTap={{
        y: Math.round(liftY * 0.3),
        scale: 0.992,
        transition: TIDEWELL_SPRINGS.snappy,
      }}
      className={`group will-change-transform ${className}`}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Framed archival print / GIF container featuring:
 * 1. One-time risograph curtain reveal + soft de-zoom on scroll entry
 * 2. Continuous bounded vertical scroll parallax drift
 * 3. Smooth inner hover zoom when either the plate or its parent KineticCard is hovered
 */
export function ParallaxPrintPlate({
  children,
  aspectClass = 'aspect-[16/9]',
  className = '',
  parallaxPx = 12,
  delay = 0.04,
}: {
  children: React.ReactNode;
  aspectClass?: string;
  className?: string;
  parallaxPx?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const { minY, maxY, safeScale } = computeBoundedParallaxRange(parallaxPx, 20);
  const rawY = useTransform(scrollYProgress, [0, 1], [minY, maxY]);
  const smoothY = useSpring(rawY, TIDEWELL_SPRINGS.gentle);

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        clipPath: 'inset(10% 0% 0% 0% round 12px)',
      }}
      whileInView={{
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0% round 12px)',
      }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.62,
        delay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      className={`relative w-full overflow-hidden ${aspectClass} ${className}`}
    >
      <motion.div
        style={{ y: smoothY, scale: safeScale }}
        className="h-full w-full will-change-transform"
      >
        <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.048]">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Smooth scroll-linked parallax wrapper for full-bleed landscape backdrops (Hero & Booking CTA).
 */
export function ParallaxBackdrop({
  children,
  parallaxPx = 22,
  className = '',
}: {
  children: React.ReactNode;
  parallaxPx?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const { minY, maxY, safeScale } = computeBoundedParallaxRange(parallaxPx, 28);
  const rawY = useTransform(scrollYProgress, [0, 1], [minY, maxY]);
  const smoothY = useSpring(rawY, TIDEWELL_SPRINGS.gentle);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        style={{ y: smoothY, scale: safeScale }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Center-unfurling halftone divider with gentle horizontal scroll-linked parallax drift.
 */
export function AnimatedHalftoneDivider({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rawX = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const smoothX = useSpring(rawX, TIDEWELL_SPRINGS.gentle);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`mx-auto w-full max-w-[var(--container)] overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ x: smoothX }}
        className="halftone-divider w-full origin-center will-change-transform"
      />
    </div>
  );
}

export interface SlidingPillOption<T extends string> {
  value: T;
  label: string;
  badge?: string;
}

/**
 * Accessible segmented control featuring a shared-layout spring sliding forest-ink pill.
 */
export function SlidingPillGroup<T extends string>({
  layoutId,
  ariaLabel,
  options,
  value,
  onChange,
  variant = 'segmented',
  className = '',
}: {
  layoutId: string;
  ariaLabel: string;
  options: Array<SlidingPillOption<T>>;
  value: T;
  onChange: (next: T) => void;
  variant?: 'segmented' | 'grid3' | 'chips';
  className?: string;
}) {
  if (variant === 'grid3') {
    return (
      <div
        role="group"
        aria-label={ariaLabel}
        className={`grid grid-cols-3 gap-2 ${className}`}
      >
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <motion.button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.value)}
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.96 }}
              transition={TIDEWELL_SPRINGS.snappy}
              className={`relative overflow-hidden rounded-[10px] border px-3 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--ink)] text-[var(--paper-hero)]'
                  : 'border-[var(--line-strong)] bg-[var(--paper-hero)] text-[var(--ink)] hover:border-[var(--ink)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={layoutId}
                  transition={TIDEWELL_SPRINGS.snappy}
                  aria-hidden="true"
                  className="absolute inset-0 z-0 bg-[var(--ink)]"
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </motion.button>
          );
        })}
      </div>
    );
  }

  if (variant === 'chips') {
    return (
      <div
        role="group"
        aria-label={ariaLabel}
        className={`flex flex-wrap gap-2 ${className}`}
      >
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <motion.button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.value)}
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.96 }}
              transition={TIDEWELL_SPRINGS.snappy}
              className={`relative overflow-hidden rounded-full border px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--ink)] text-[var(--paper-hero)]'
                  : 'border-[var(--line-strong)] bg-[var(--paper-hero)] text-[var(--ink)] hover:border-[var(--ink)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={layoutId}
                  transition={TIDEWELL_SPRINGS.snappy}
                  aria-hidden="true"
                  className="absolute inset-0 z-0 rounded-full bg-[var(--ink)]"
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </motion.button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center rounded-[14px] border border-[var(--line-strong)] bg-[var(--surface)] p-1 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <motion.button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            whileTap={{ scale: 0.96 }}
            transition={TIDEWELL_SPRINGS.snappy}
            className={`relative inline-flex items-center gap-2 rounded-[10px] px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              active
                ? 'text-[var(--paper-hero)]'
                : 'text-[var(--ink)] hover:text-[var(--ink-deep)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={TIDEWELL_SPRINGS.snappy}
                aria-hidden="true"
                className="absolute inset-0 z-0 rounded-[10px] bg-[var(--ink)]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
            {opt.badge && (
              <span
                className={`font-data relative z-10 text-[11px] transition-colors ${
                  active ? 'text-[var(--accent-bright)]' : 'text-[var(--ink-soft)]'
                }`}
              >
                {opt.badge}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

/**
 * Editorial nav & footer link with animated left-to-right ink underline sweep and crisp hover lift.
 */
export function AnimatedNavLink({
  href,
  children,
  className = '',
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileHover="hovered"
      whileTap={{ scale: 0.97 }}
      initial="rest"
      className={`relative inline-flex items-center whitespace-nowrap shrink-0 ${className}`}
    >
      <motion.span
        variants={{
          rest: { y: 0 },
          hovered: { y: -1, transition: TIDEWELL_SPRINGS.snappy },
        }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        variants={{
          rest: { scaleX: 0, opacity: 0 },
          hovered: {
            scaleX: 1,
            opacity: 1,
            transition: TIDEWELL_SPRINGS.snappy,
          },
        }}
        className="pointer-events-none absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left rounded-full bg-[var(--ink)]"
      />
    </motion.a>
  );
}
