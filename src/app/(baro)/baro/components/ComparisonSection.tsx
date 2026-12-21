'use client';

import React, { useEffect, useRef, useState } from 'react';
import { COMPARISON_ROWS } from '../lib/data';

interface StatSpec {
  id: string;
  target: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  context: string;
}

const BENCHMARK_STATS: StatSpec[] = [
  {
    id: 'warmup',
    target: 180,
    decimals: 0,
    suffix: ' s',
    label: 'Thermal Heat-Up',
    context: 'Cold start to 93.0 °C brew stability',
  },
  {
    id: 'pid',
    target: 0.1,
    decimals: 1,
    prefix: '±',
    suffix: ' °C',
    label: 'PID Group Stability',
    context: 'Across six consecutive espresso pulls',
  },
  {
    id: 'acoustics',
    target: 41,
    decimals: 0,
    suffix: ' dBA',
    label: 'Rotary Pump Acoustics',
    context: 'Measured 1 m from countertop at 9 bar',
  },
  {
    id: 'width',
    target: 11.8,
    decimals: 1,
    suffix: ' in',
    label: 'Countertop Width',
    context: 'Fits standard apartment upper cabinets',
  },
];

type CompareFocus = 'all' | 'appliance' | 'legacyE61';

export function ComparisonSection() {
  const [focus, setFocus] = useState<CompareFocus>('all');
  const [animatedProgress, setAnimatedProgress] = useState<number>(0);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Smooth count-up tween when benchmark band enters viewport
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    let rafId: number | null = null;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rafId = requestAnimationFrame(() => setAnimatedProgress(1));
      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 920;

        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          // Ease pressurize
          const eased = 1 - Math.pow(1 - t, 3);
          setAnimatedProgress(eased);
          if (t < 1) {
            rafId = requestAnimationFrame(step);
          }
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="compare"
      className="bg-[#ECE6DA] text-[#171110] py-20 sm:py-28 lg:py-32 border-b border-[#171110]/12"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#171110]/14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.1em] text-[#665B53] mb-3">
              03 · WHY BARO MODEL 01
            </p>
            <h2
              data-reveal="mask-rise"
              className="vel-title font-display text-[#171110] tracking-[-0.02em] leading-[1.02] text-balance"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.55rem)' }}
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  Built to outlast disposable appliances
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line italic" style={{ '--i': 1 } as React.CSSProperties}>
                  and replace 25-minute wait times.
                </span>
              </span>
            </h2>
          </div>

          {/* Interactive Competitor Comparison Filter */}
          <div
            role="group"
            aria-label="Comparison column highlight"
            className="inline-flex items-center gap-1 p-1 bg-[#FAF6EE] border border-[#171110]/12 self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Three' },
                { id: 'appliance', label: 'vs. Appliance' },
                { id: 'legacyE61', label: 'vs. Legacy E61' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={focus === opt.id}
                onClick={() => setFocus(opt.id)}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors min-h-[36px] ${
                  focus === opt.id
                    ? 'bg-[#2C0E16] text-[#FAF6EE]'
                    : 'text-[#665B53] hover:text-[#171110]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Count-Up Benchmark Blocks */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#171110]/14"
        >
          {BENCHMARK_STATS.map((stat, idx) => {
            const val = (stat.target * animatedProgress).toFixed(stat.decimals);
            const finalText = `${stat.prefix ?? ''}${stat.target.toFixed(stat.decimals)}${stat.suffix}`;
            return (
              <div
                key={stat.id}
                data-reveal="cascade-stagger"
                style={{ '--i': idx } as React.CSSProperties}
                className={`py-8 pr-6 ${
                  idx % 2 === 1 ? 'pl-6 border-l border-[#171110]/12' : ''
                } ${idx >= 2 ? 'border-t lg:border-t-0 lg:pl-6 lg:border-l border-[#171110]/12' : ''}`}
              >
                <p className="font-mono text-3xl sm:text-4xl lg:text-[2.75rem] text-[#171110] tabular-nums leading-none">
                  <span aria-hidden="true">
                    {stat.prefix ?? ''}
                    {val}
                    {stat.suffix}
                  </span>
                  <span className="sr-only">{finalText}</span>
                </p>
                <p className="mt-3 text-sm font-semibold text-[#171110]">{stat.label}</p>
                <p className="mt-1 text-xs text-[#665B53] leading-relaxed">{stat.context}</p>
              </div>
            );
          })}
        </div>

        {/* Crisp 5-Row Architectural Comparison Matrix */}
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#171110]/20">
                <th className="py-4 pr-6 font-mono text-xs font-normal text-[#665B53] w-[28%]">
                  BENCHMARK SPECIFICATION
                </th>
                <th className="py-4 px-5 bg-[#FAF6EE] border-x border-t border-[#171110]/14 w-[26%]">
                  <span className="block font-display text-xl text-[#2C0E16]">Baro Model 01</span>
                  <span className="block font-mono text-xs text-[#B98332] tabular-nums mt-0.5">
                    $1,690 Direct
                  </span>
                </th>
                <th
                  className={`py-4 px-5 w-[23%] transition-opacity duration-200 ${
                    focus === 'legacyE61' ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <span className="block font-semibold text-sm text-[#171110]">
                    Standard Appliance
                  </span>
                  <span className="block font-mono text-xs text-[#665B53] tabular-nums mt-0.5">
                    ~$750 Retail
                  </span>
                </th>
                <th
                  className={`py-4 px-5 w-[23%] transition-opacity duration-200 ${
                    focus === 'appliance' ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <span className="block font-semibold text-sm text-[#171110]">
                    Traditional E61
                  </span>
                  <span className="block font-mono text-xs text-[#665B53] tabular-nums mt-0.5">
                    ~$2,850 Dealer
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171110]/12 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="hover:bg-[#F7F3EB]/80 transition-colors duration-150"
                >
                  <td className="py-4.5 pr-6 font-medium text-[#171110]">{row.feature}</td>
                  <td className="py-4.5 px-5 bg-[#FAF6EE] border-x border-[#171110]/14 font-semibold text-[#2C0E16]">
                    {row.baro}
                  </td>
                  <td
                    className={`py-4.5 px-5 text-[#665B53] transition-opacity duration-200 ${
                      focus === 'legacyE61' ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    {row.appliance}
                  </td>
                  <td
                    className={`py-4.5 px-5 text-[#665B53] transition-opacity duration-200 ${
                      focus === 'appliance' ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    {row.legacyE61}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
