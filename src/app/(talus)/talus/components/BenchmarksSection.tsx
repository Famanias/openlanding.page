'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { formatKpiMetric } from '../lib/talus-data';

interface KpiItem {
  target: number;
  decimals: number;
  suffix: string;
  label: string;
  detail: string;
}

const KPI_ITEMS: KpiItem[] = [
  {
    target: 99.4,
    decimals: 1,
    suffix: '%',
    label: 'Grounding',
    detail: 'Citation accuracy across private RAG suites',
  },
  {
    target: 38,
    decimals: 0,
    suffix: 'ms',
    label: 'Median TTFT',
    detail: 'Local 14B Q4 mapped in unified memory',
  },
  {
    target: 0,
    decimals: 0,
    suffix: ' Bytes',
    label: 'Egress',
    detail: 'Hardware-enforced air-gap verification',
  },
  {
    target: 12,
    decimals: 0,
    suffix: 'x',
    label: 'Lower 3-Yr TCO',
    detail: 'vs metered frontier cloud API spend',
  },
];

function KpiCountValue({
  target,
  decimals,
  suffix,
  active,
  delay,
  prefersReduced,
}: {
  target: number;
  decimals: number;
  suffix: string;
  active: boolean;
  delay: number;
  prefersReduced: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active || prefersReduced || target === 0) return;

    const controls = animate(0, target, {
      duration: 0.85,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setCurrent(latest);
      },
    });

    return () => controls.stop();
  }, [active, prefersReduced, target, delay]);

  const displayed =
    prefersReduced || target === 0
      ? formatKpiMetric(target, decimals, suffix)
      : formatKpiMetric(current, decimals, suffix);

  return (
    <p className="font-mono tabular-nums text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
      {displayed}
    </p>
  );
}

export function BenchmarksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section
      ref={sectionRef}
      id="benchmarks"
      aria-label="Verified production KPIs"
      className="max-w-[1180px] mx-auto px-6 pb-16"
    >
      <div className="talus-surface-featured rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {KPI_ITEMS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={
                inView || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 12 }
              }
              transition={{
                duration: 0.46,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="p-6 sm:p-7 flex flex-col justify-between min-h-[132px]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <KpiCountValue
                  target={item.target}
                  decimals={item.decimals}
                  suffix={item.suffix}
                  active={inView}
                  delay={idx * 0.08}
                  prefersReduced={prefersReduced}
                />
                <span className="font-mono text-xs text-[#93C5FD] whitespace-nowrap">
                  {item.label}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
