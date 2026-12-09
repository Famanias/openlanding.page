'use client';

import { ReactNode, useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};

interface MaskedHeadlineProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  immediate?: boolean;
  delay?: number;
  stagger?: number;
  id?: string;
}

/**
 * Splits a display headline into baseline-masked words so each word rises
 * crisply out of an invisible editorial cut without breaking responsive wrapping.
 * Observes the stable outer heading element so translated word spans always trigger.
 */
export function MaskedHeadline({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  delay = 0,
  stagger = 0.055,
  id,
}: MaskedHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const inView = useInView(containerRef, VIEWPORT_ONCE);
  const revealed = immediate || inView;
  const words = text.split(' ');
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement & HTMLParagraphElement>}
      id={id}
      className={className}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="hl-mask-word-clip">
          <motion.span
            className="inline-block"
            initial={{ y: '108%', opacity: 0.001 }}
            animate={
              revealed
                ? { y: '0%', opacity: 1 }
                : { y: '108%', opacity: 0.001 }
            }
            transition={{
              duration: 0.7,
              delay: revealed ? delay + index * stagger : 0,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}

interface MaskedTextBlockProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Unmasks a secondary line or prose paragraph with a gentle baseline rise.
 */
export function MaskedTextBlock({
  children,
  className = '',
  immediate = false,
  delay = 0.1,
}: MaskedTextBlockProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, VIEWPORT_ONCE);
  const revealed = immediate || inView;

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`hl-mask-block-clip ${className}`}>
      <motion.div
        initial={{ y: '28%', opacity: 0 }}
        animate={revealed ? { y: '0%', opacity: 1 } : { y: '28%', opacity: 0 }}
        transition={{
          duration: 0.64,
          delay: revealed ? delay : 0,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface RollingNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  format?: boolean;
  decimals?: number;
  duration?: number;
  delay?: number;
  immediate?: boolean;
  startFrom?: number;
  className?: string;
  'data-testid'?: string;
}

function formatNumericValue(
  val: number,
  format: boolean,
  decimals: number,
  prefix: string,
  suffix: string
): string {
  const rounded =
    decimals > 0 ? Number(val.toFixed(decimals)) : Math.round(val);
  const formatted = format
    ? rounded.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : decimals > 0
    ? rounded.toFixed(decimals)
    : String(rounded);
  return `${prefix}${formatted}${suffix}`;
}

/**
 * Tabular editorial numeric counter that counts smoothly into place once on
 * first reveal and interpolates cleanly whenever interactive values change
 * (sliders, shell assemblies, offer pack switching) without React re-render churn.
 */
export function RollingNumber({
  value,
  prefix = '',
  suffix = '',
  format = true,
  decimals = 0,
  duration = 0.95,
  delay = 0,
  immediate = false,
  startFrom,
  className = '',
  'data-testid': dataTestId,
}: RollingNumberProps) {
  const prefersReduced = useReducedMotion();
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(spanRef, VIEWPORT_ONCE);
  const shouldStart = immediate || inView;
  const hasEnteredRef = useRef(false);
  const motionVal = useMotionValue(startFrom ?? 0);

  useEffect(() => {
    const node = spanRef.current;
    if (!node) return;

    if (prefersReduced) {
      motionVal.set(value);
      node.textContent = formatNumericValue(
        value,
        format,
        decimals,
        prefix,
        suffix
      );
      return;
    }

    if (!shouldStart) return;

    const initialFrom = !hasEnteredRef.current
      ? startFrom ?? Math.round(value * 0.22)
      : motionVal.get();
    const animDuration = !hasEnteredRef.current ? duration : 0.42;
    const animDelay = !hasEnteredRef.current ? delay : 0;

    hasEnteredRef.current = true;
    motionVal.set(initialFrom);

    const controls = animate(motionVal, value, {
      duration: animDuration,
      delay: animDelay,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        if (spanRef.current) {
          spanRef.current.textContent = formatNumericValue(
            latest,
            format,
            decimals,
            prefix,
            suffix
          );
        }
      },
    });

    return () => controls.stop();
  }, [
    value,
    shouldStart,
    prefersReduced,
    format,
    decimals,
    prefix,
    suffix,
    duration,
    delay,
    startFrom,
    motionVal,
  ]);

  return (
    <span
      ref={spanRef}
      className={`hl-tabular ${className}`}
      data-testid={dataTestId}
    >
      {formatNumericValue(value, format, decimals, prefix, suffix)}
    </span>
  );
}

interface HairlineDrawProps {
  tone?: 'light' | 'dark';
  immediate?: boolean;
  delay?: number;
  className?: string;
}

/**
 * Architectural 1px hairline rule that draws cleanly from left to right.
 */
export function HairlineDraw({
  tone = 'light',
  immediate = false,
  delay = 0.06,
  className = '',
}: HairlineDrawProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, VIEWPORT_ONCE);
  const revealed = immediate || inView;
  const baseClass =
    tone === 'dark' ? 'hl-hairline-dark' : 'hl-hairline-light';

  if (prefersReduced) {
    return <div className={`${baseClass} ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`${baseClass} ${className}`}
      initial={{ scaleX: 0, opacity: 0.4 }}
      animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.4 }}
      transition={{ duration: 0.78, delay: revealed ? delay : 0, ease: EDITORIAL_EASE }}
    />
  );
}

interface ScrollMediaFrameProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
  parallaxStrength?: number;
}

/**
 * Wraps a 16:9 MediaSlot inside an overflow-clipped rounded frame with:
 * 1) One-time editorial veil reveal on entry
 * 2) Continuous scroll-driven vertical parallax + subtle breathing lens scale
 *    (inner scale always >= 1.08 so rounded 16:9 edges never clip or gap)
 */
export function ScrollMediaFrame({
  children,
  className = '',
  immediate = false,
  delay = 0,
  parallaxStrength = 3.2,
}: ScrollMediaFrameProps) {
  const prefersReduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(frameRef, VIEWPORT_ONCE);
  const revealed = immediate || inView;

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${parallaxStrength}%`, `${parallaxStrength}%`]
  );
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.11, 1.07, 1.09]);

  if (prefersReduced) {
    return (
      <div ref={frameRef} className={className} style={{ position: 'relative' }}>
        {children}
      </div>
    );
  }

  return (
    <div ref={frameRef} className={className} style={{ position: 'relative' }}>
      <motion.div
        className="absolute inset-0"
        initial={{
          opacity: 0,
          clipPath: 'inset(5% 0% 5% 0% round 16px)',
        }}
        animate={
          revealed
            ? {
                opacity: 1,
                clipPath: 'inset(0% 0% 0% 0% round 0px)',
              }
            : {
                opacity: 0,
                clipPath: 'inset(5% 0% 5% 0% round 16px)',
              }
        }
        transition={{
          duration: 0.82,
          delay: revealed ? delay : 0,
          ease: EDITORIAL_EASE,
        }}
      >
        <motion.div className="hl-parallax-inner" style={{ y, scale }}>
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
  yOffset?: number;
  scaleFrom?: number;
}

/**
 * Smooth editorial lift for cards, dividers, and architectural surfaces.
 * Observes a stable outer container with amount="some" so tall cards never stall.
 * Never sets overflow:hidden so sticky descendants remain fully functional.
 */
export function EditorialReveal({
  children,
  className = '',
  immediate = false,
  delay = 0,
  yOffset = 24,
  scaleFrom = 0.988,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, VIEWPORT_ONCE);
  const revealed = immediate || inView;

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        className="w-full h-full"
        initial={{ opacity: 0, y: yOffset, scale: scaleFrom }}
        animate={
          revealed
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: yOffset, scale: scaleFrom }
        }
        transition={{
          duration: 0.68,
          delay: revealed ? delay : 0,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Whisper-thin reading progress hairline pinned to the bottom edge of the header.
 */
export function ScrollProgressRail() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="hl-scroll-progress"
      style={{ scaleX }}
    />
  );
}
