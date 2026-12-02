'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { formatLedgerValue } from '../lib/corbel-data';

export const ARCH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ARCH_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ ease: ARCH_EASE, duration: 0.65 }}
    >
      {children}
    </MotionConfig>
  );
}

export interface MaskedLineSpec {
  content: React.ReactNode;
  className?: string;
}

interface MaskedLinesProps {
  lines: MaskedLineSpec[];
  mode?: 'mount' | 'scroll';
  baseDelay?: number;
  stagger?: number;
}

export function MaskedLines({
  lines,
  mode = 'scroll',
  baseDelay = 0,
  stagger = 0.07,
}: MaskedLinesProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, ARCH_VIEWPORT);
  const revealed = mode === 'mount' || inView;

  return (
    <span ref={containerRef} className="block">
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            animate={revealed ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{
              duration: 0.72,
              delay: baseDelay + idx * stagger,
              ease: ARCH_EASE,
            }}
            className={`block ${line.className ?? ''}`}
          >
            {line.content}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface HairlineRuleProps {
  tone?: 'light' | 'dark';
  mode?: 'mount' | 'scroll';
  delay?: number;
  className?: string;
}

export function HairlineRule({
  tone = 'light',
  mode = 'scroll',
  delay = 0,
  className = '',
}: HairlineRuleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, ARCH_VIEWPORT);
  const revealed = mode === 'mount' || inView;
  const colorClass = tone === 'dark' ? 'bg-white/15' : 'bg-[#111315]/10';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`h-px w-full ${className}`}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={revealed ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.85, delay, ease: ARCH_EASE }}
        style={{ transformOrigin: '0% 50%' }}
        className={`h-full w-full ${colorClass}`}
      />
    </div>
  );
}

interface CountUpMetricProps {
  target: number;
  decimals: number;
  suffix: string;
  barPercent: number;
  barCaption: string;
  title: string;
  delay?: number;
}

export function CountUpMetric({
  target,
  decimals,
  suffix,
  barPercent,
  barCaption,
  title,
  delay = 0,
}: CountUpMetricProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, ARCH_VIEWPORT);
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(() =>
    formatLedgerValue(0, decimals, suffix)
  );

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced || target === 0) {
      const id = requestAnimationFrame(() => {
        setDisplayValue(formatLedgerValue(target, decimals, suffix));
      });
      return () => cancelAnimationFrame(id);
    }

    const controls = animate(0, target, {
      duration: 1.1,
      delay,
      ease: ARCH_EASE,
      onUpdate: (latest) => {
        setDisplayValue(formatLedgerValue(latest, decimals, suffix));
      },
      onComplete: () => {
        setDisplayValue(formatLedgerValue(target, decimals, suffix));
      },
    });

    return () => controls.stop();
  }, [inView, prefersReduced, target, decimals, suffix, delay]);

  return (
    <div ref={containerRef} className="space-y-7">
      <p
        data-testid="ledger-metric-value"
        className="mt-4 text-4xl lg:text-[48px] font-medium tracking-[-0.035em] leading-none text-[#111315] tabular-nums"
      >
        {displayValue}
      </p>

      <div>
        <div
          className="h-[3px] w-full bg-[#111315]/10 overflow-hidden"
          role="progressbar"
          aria-valuenow={barPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={title}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: barPercent / 100 } : { scaleX: 0 }}
            transition={{ duration: 1.1, delay, ease: ARCH_EASE }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[#111315]"
          />
        </div>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#5A616A] tabular-nums">
          {barCaption}
        </p>
      </div>
    </div>
  );
}
