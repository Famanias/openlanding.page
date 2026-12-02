'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Gauge, Lock, ArrowUpRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  animate,
  useReducedMotion,
} from 'motion/react';
import {
  WORKLOAD_BENCHMARKS,
  getWorkloadBenchmark,
  type WorkloadBenchmarkId,
} from '../lib/talus-data';
import { SpecularCard } from './SpecularCard';

interface BenefitsBentoProps {
  onRunWorkflowInSandbox: (prompt: string) => void;
}

const PRECISION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const COMPLIANCE_CALLOUTS = [
  {
    title: 'HIPAA / SOC2 Ready',
    metric: 'Zero-BAA Air-Gap',
    description:
      'Hardware-isolated execution enclaves and role-based access policies satisfy healthcare and financial perimeter mandates without external vendor DPA sprawl.',
    icon: ShieldCheck,
  },
  {
    title: 'Zero Token Tax',
    metric: '$0 / 1M Local Tokens',
    description:
      'Replace unpredictable per-token cloud bills with flat appliance ownership. Run continuous background indexing and high-concurrency inference at fixed cost.',
    icon: Gauge,
  },
  {
    title: 'Append-Only Audit Log',
    metric: 'Cryptographic Trail',
    description:
      'Every prompt, retrieved document chunk, and active model hash is written to an immutable local ledger ready for internal security review.',
    icon: Lock,
  },
];

function AnimatedMsValue({ value }: { value: number }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    prevRef.current = value;

    if (prefersReduced || start === value) {
      return;
    }

    const controls = animate(start, value, {
      duration: 0.42,
      ease: PRECISION_EASE,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [value, prefersReduced]);

  return <>{prefersReduced ? value : display}ms</>;
}

export function BenefitsBento({ onRunWorkflowInSandbox }: BenefitsBentoProps) {
  const prefersReduced = useReducedMotion();
  const [workloadId, setWorkloadId] =
    useState<WorkloadBenchmarkId>('clinical-rag');

  const benchmark = getWorkloadBenchmark(workloadId);

  return (
    <section id="benefits" className="max-w-[1180px] mx-auto px-6 py-24">
      {/* Section Header */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.48, ease: PRECISION_EASE }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/[0.06]"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#93C5FD] tracking-wide">
            Latency &amp; Economics
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white leading-[1.12] text-balance">
            Local Speed.{' '}
            <span className="font-normal text-slate-400">
              Sovereign Economics.
            </span>
          </h2>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed max-w-md">
          Benchmark an on-premise Talus S1 appliance against frontier cloud APIs
          across real enterprise retrieval workloads.
        </p>
      </motion.div>

      {/* 2-Column Interactive Latency & Cost Comparison Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-8 items-stretch">
        {/* Left Column: Live Horizontal Benchmark Bars + Sliding Workload Pill */}
        <SpecularCard
          featured
          delay={0.04}
          testId="benchmark-comparison-panel"
          className="lg:col-span-7 p-6 sm:p-7"
        >
          <div>
            {/* Top Bar: Label + Interactive Workload Segmented Control */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-medium tracking-[-0.02em] text-white whitespace-nowrap">
                  Latency &amp; Cost Benchmark
                </h3>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={benchmark.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: PRECISION_EASE }}
                    className="mt-1 text-xs text-slate-400"
                  >
                    {benchmark.corpusSummary}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div
                role="tablist"
                aria-label="Select benchmark workload"
                className="inline-flex items-center p-1 rounded-lg bg-[#05070A] border border-white/[0.09] self-start sm:self-auto shrink-0"
              >
                {WORKLOAD_BENCHMARKS.map((item) => {
                  const active = item.id === workloadId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setWorkloadId(item.id)}
                      className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="workload-tab"
                          transition={{
                            type: 'spring',
                            stiffness: 320,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-md bg-[#2563EB] shadow-[0_0_16px_rgba(37,99,235,0.4)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Horizontal Benchmark Bars with Spring Physics */}
            <div className="mt-8 space-y-6">
              {/* Bar 1: Talus S1 Local */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">
                      Talus S1 Local
                    </span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={benchmark.speedupLabel}
                        initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -5 }}
                        transition={{ duration: 0.2, ease: PRECISION_EASE }}
                        className="font-mono text-[11px] text-[#93C5FD]"
                      >
                        {benchmark.speedupLabel}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="font-mono tabular-nums text-xs sm:text-sm text-[#DBEAFE]">
                    <AnimatedMsValue value={benchmark.talusLatencyMs} /> · $
                    {benchmark.talusCostPerMillion}/1M tok
                  </span>
                </div>
                <div className="h-9 w-full rounded-lg bg-[#05070A] border border-white/[0.08] p-1 flex items-center overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{
                      width: `${Math.max(12, benchmark.talusBarPercent)}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    className="h-full rounded-md bg-gradient-to-r from-[#2563EB] to-[#60A5FA] shadow-[0_0_20px_rgba(59,130,246,0.4)] shrink-0"
                  />
                  <span className="ml-3 font-mono text-[11px] text-[#93C5FD] tabular-nums whitespace-nowrap">
                    <AnimatedMsValue value={benchmark.talusLatencyMs} /> TTFT ·
                    0B Egress
                  </span>
                </div>
              </div>

              {/* Bar 2: Cloud Frontier API */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <span className="text-sm font-medium text-slate-400">
                    Cloud Frontier API
                  </span>
                  <span className="font-mono tabular-nums text-xs sm:text-sm text-slate-400">
                    <AnimatedMsValue value={benchmark.cloudLatencyMs} /> · $
                    {benchmark.cloudCostPerMillion}/1M tok
                  </span>
                </div>
                <div className="h-9 w-full rounded-lg bg-[#05070A] border border-white/[0.07] p-1 flex items-center overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${benchmark.cloudBarPercent}%` }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    className="h-full rounded-md bg-white/[0.14] border border-white/[0.10]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Summary Strip + Action to Test Workload in Hero Terminal */}
          <div className="mt-8 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tabular-nums">
              <div className="inline-flex items-baseline gap-1">
                <span className="text-slate-500">Projected Savings:</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={benchmark.annualSavingsLabel}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: PRECISION_EASE }}
                    className="text-white font-medium inline-block"
                  >
                    {benchmark.annualSavingsLabel}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div>
                <span className="text-slate-500">Network Egress: </span>
                <span className="text-[#93C5FD] font-medium">0 Bytes</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRunWorkflowInSandbox(benchmark.samplePrompt)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Run {benchmark.label} in terminal</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </SpecularCard>

        {/* Right Column: 3 Stacked Compliance & Workflow Callouts with Specular Glow */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {COMPLIANCE_CALLOUTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SpecularCard
                key={item.title}
                delay={0.08 + idx * 0.06}
                className="p-5 flex-1"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#05070A] border border-white/[0.10] flex items-center justify-center text-[#60A5FA] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-medium tracking-[-0.015em] text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </SpecularCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
