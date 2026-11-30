'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface BenchmarkItem {
  target: number;
  decimals: number;
  suffix: string;
  useGrouping?: boolean;
  label: string;
}

const BENCHMARKS: BenchmarkItem[] = [
  {
    target: 94.2,
    decimals: 1,
    suffix: '%',
    label: 'Zero-Shot Sim-to-Real Transfer',
  },
  {
    target: 120,
    decimals: 0,
    suffix: ' Hz',
    label: 'Closed-Loop Physics Step Rate',
  },
  {
    target: 0.8,
    decimals: 1,
    suffix: ' ms',
    label: 'Deterministic Collision Solver',
  },
  {
    target: 10000,
    decimals: 0,
    suffix: 'x',
    useGrouping: true,
    label: 'Parallel Rollout Throughput',
  },
];

function CountUpMetric({ item }: { item: BenchmarkItem }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(item.target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || prefersReducedMotion || hasAnimated.current) return;
    hasAnimated.current = true;
    const durationMs = 700;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(item.target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(item.target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReducedMotion, item.target]);

  const formatted = item.useGrouping
    ? Math.round(displayValue).toLocaleString('en-US')
    : displayValue.toFixed(item.decimals);

  return (
    <div ref={ref} className="px-6 py-8 sm:py-10">
      <p className="font-mono text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-[#17191C] tabular-nums leading-none">
        {formatted}
        <span className="text-[#3B6FE8]">{item.suffix}</span>
      </p>
      <p className="mt-2.5 text-[13px] font-medium text-[#555B65] leading-snug">
        {item.label}
      </p>
    </div>
  );
}

export default function BenchmarkRibbon() {
  return (
    <section
      aria-label="Simulation performance benchmarks"
      className="bg-white border-y border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-black/[0.06]">
        {BENCHMARKS.map((item) => (
          <CountUpMetric key={item.label} item={item} />
        ))}
      </div>
    </section>
  );
}
