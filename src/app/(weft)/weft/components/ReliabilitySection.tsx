'use client';

import React, { useRef, useEffect, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { KeyRound, History, ShieldAlert, FileCheck2, Check } from 'lucide-react';
import { EASE_PRECISION, SPRING_TACTILE } from './MotionPrimitives';

const LEDGER_CARDS = [
  {
    id: 'idempotency',
    step: '01',
    icon: KeyRound,
    title: 'Idempotent Execution Keys',
    monoTag: 'Exactly-once side effects',
    description:
      'Every external write call carries a deterministic key derived from workflow run ID and node index so retries never double-charge a customer or duplicate a ticket.',
  },
  {
    id: 'replay',
    step: '02',
    icon: History,
    title: 'Dead-Letter Queues & Time-Travel Replay',
    monoTag: 'Resume from failed node',
    description:
      'Inspect failed payloads, patch a prompt or tool mapping, and resume execution from the exact failed step without re-running or re-billing completed upstream nodes.',
  },
  {
    id: 'credentials',
    step: '03',
    icon: ShieldAlert,
    title: 'Scoped Ephemeral Credentials',
    monoTag: 'Least-privilege vault tokens',
    description:
      'Agents receive short-lived tokens scoped strictly to the tables, repositories, or API endpoints required by that single step—never static organization-wide keys.',
  },
  {
    id: 'ledger',
    step: '04',
    icon: FileCheck2,
    title: 'Append-Only Compliance Ledger',
    monoTag: 'SIEM-ready audit trail',
    description:
      'Every prompt, model version, tool payload, and human approval signature is cryptographically logged and exportable to Datadog, Snowflake, or your SIEM.',
  },
];

function LedgerMicroVisual({ id }: { id: string }) {
  switch (id) {
    case 'idempotency':
      return (
        <div
          className="mt-4 rounded-xl p-3 border border-[#E5E9F6]"
          style={{
            background:
              'linear-gradient(125deg, rgba(224,231,255,0.45) 0%, rgba(255,255,255,0.92) 58%, rgba(253,236,226,0.5) 100%)',
          }}
        >
          <div className="rounded-lg bg-white/95 border border-[#E5E8F2] px-3 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="text-[#11131A]">key: idem_inv4921_node03</span>
            <span className="inline-flex items-center gap-1 text-[#4F46E5] font-medium">
              <Check className="w-3 h-3" /> Attempt #2 deduplicated
            </span>
          </div>
        </div>
      );
    case 'replay':
      return (
        <div
          className="mt-4 rounded-xl p-3 border border-[#E5E9F6]"
          style={{
            background:
              'linear-gradient(125deg, rgba(224,231,255,0.45) 0%, rgba(255,255,255,0.92) 58%, rgba(253,236,226,0.5) 100%)',
          }}
        >
          <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
            <span className="rounded-lg bg-white border border-[#E5E8F2] px-2.5 py-1 text-[#606575]">
              01 cached
            </span>
            <span className="h-px flex-1 bg-[#C7D2FE]" aria-hidden="true" />
            <span className="rounded-lg bg-white border border-[#E5E8F2] px-2.5 py-1 text-[#606575]">
              02 cached
            </span>
            <span className="h-px flex-1 bg-[#4F46E5]" aria-hidden="true" />
            <span className="rounded-lg bg-[#EEF2FF] border border-[#A5B4FC] px-2.5 py-1 text-[#3730A3] font-medium">
              03 replaying
            </span>
          </div>
        </div>
      );
    case 'credentials':
      return (
        <div
          className="mt-4 rounded-xl p-3 border border-[#E5E9F6]"
          style={{
            background:
              'linear-gradient(125deg, rgba(224,231,255,0.45) 0%, rgba(255,255,255,0.92) 58%, rgba(253,236,226,0.5) 100%)',
          }}
        >
          <div className="rounded-lg bg-white/95 border border-[#E5E8F2] px-3 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="text-[#11131A]">scope: read:ledger · write:none</span>
            <span className="text-[#4F46E5] tabular-nums">TTL 48s remaining</span>
          </div>
        </div>
      );
    default:
      return (
        <div
          className="mt-4 rounded-xl p-3 border border-[#E5E9F6]"
          style={{
            background:
              'linear-gradient(125deg, rgba(224,231,255,0.48) 0%, rgba(255,255,255,0.92) 55%, rgba(253,236,226,0.58) 100%)',
          }}
        >
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-white/95 border border-[#E5E8F2] p-2.5">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-[#606575]">SLA Uptime</span>
                <span className="text-[#11131A] font-semibold tabular-nums">99.95%</span>
              </div>
              <svg viewBox="0 0 120 26" className="mt-1.5 w-full h-6" aria-hidden="true">
                <motion.path
                  d="M0 20 L20 18 L40 19 L62 15 L84 16 L104 12 L120 11"
                  fill="none"
                  stroke="#4F46E5"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.85, ease: EASE_PRECISION }}
                />
              </svg>
            </div>
            <div className="rounded-lg bg-white/95 border border-[#E5E8F2] p-2.5">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-[#606575]">p50 Route</span>
                <span className="text-[#4F46E5] font-semibold tabular-nums">38ms</span>
              </div>
              <svg viewBox="0 0 120 26" className="mt-1.5 w-full h-6" aria-hidden="true">
                <motion.path
                  d="M0 16 L18 14 L38 17 L58 13 L80 15 L100 12 L120 13"
                  fill="none"
                  stroke="#6366F1"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.85, delay: 0.12, ease: EASE_PRECISION }}
                />
              </svg>
            </div>
          </div>
        </div>
      );
  }
}

function AnimatedNumber({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  trigger,
}: {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  trigger: boolean;
}) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!trigger) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const duration = 700;
    const start = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setValue(target);
      }
    };
    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [trigger, target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function ReliabilitySection() {
  const prefersReducedMotion = useReducedMotion();
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(metricsRef, { once: true, amount: 0.35 });
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useSpring(timelineProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="reliability"
      className="bg-[#F9FAFD] py-24 border-y border-[#E6E9F2] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
        {/* Left 5 Columns: Sticky Summary + 2x2 Hairline Metric Block */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
          <p className="text-xs font-mono font-medium text-[#4F46E5] tracking-[0.02em]">
            Governance &amp; SLA
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#11131A]">
              Engineered like backend
            </span>
            <span className="block text-[#606575]">
              infrastructure, not a toy.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#606575] leading-relaxed max-w-[44ch]">
            Weft separates probabilistic model reasoning from deterministic
            execution. State transitions, retries, permissions, and audit logs
            behave like a durable queue you can trust at scale.
          </p>

          {/* 2x2 Hairline Metric Block */}
          <div
            ref={metricsRef}
            className="mt-8 grid grid-cols-2 rounded-2xl bg-white border border-[#E6E9F2] overflow-hidden shadow-[0_10px_30px_-10px_rgba(17,19,26,0.05)]"
          >
            <div className="p-5 border-b border-r border-[#E6E9F2]">
              <div className="font-mono text-2xl sm:text-[26px] font-semibold tracking-[-0.03em] text-[#11131A]">
                <AnimatedNumber
                  target={99.95}
                  decimals={2}
                  suffix="%"
                  trigger={inView}
                />
              </div>
              <div className="mt-1 text-xs text-[#606575]">Workflow SLA</div>
            </div>

            <div className="p-5 border-b border-[#E6E9F2]">
              <div className="font-mono text-2xl sm:text-[26px] font-semibold tracking-[-0.03em] text-[#11131A]">
                <AnimatedNumber target={100} suffix="%" trigger={inView} />
              </div>
              <div className="mt-1 text-xs text-[#606575]">
                Typed Tool Calls
              </div>
            </div>

            <div className="p-5 border-r border-[#E6E9F2]">
              <div className="font-mono text-2xl sm:text-[26px] font-semibold tracking-[-0.03em] text-[#11131A]">
                <AnimatedNumber
                  target={120}
                  prefix="< "
                  suffix="ms"
                  trigger={inView}
                />
              </div>
              <div className="mt-1 text-xs text-[#606575]">
                Routing Overhead
              </div>
            </div>

            <div className="p-5">
              <div className="font-mono text-2xl sm:text-[26px] font-semibold tracking-[-0.03em] text-[#4F46E5]">
                SOC2
              </div>
              <div className="mt-1 text-xs text-[#606575]">Audit Ready</div>
            </div>
          </div>
        </div>

        {/* Right 7 Columns: Scroll-Driven Vertical Spine + 4 Frosted Governance Cards with Micro-Visuals */}
        <div ref={timelineRef} className="lg:col-span-7 relative min-w-0">
          {/* Base Dashed Track (Desktop / Tablet) */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[15px] top-8 bottom-8 w-px border-l border-dashed border-[#CBD4F6]"
          />
          {/* Scroll-Driven Glowing Solid Iris Beam */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : { scaleY: spineScaleY }
            }
            className="hidden sm:block absolute left-[15px] top-8 bottom-8 w-[2px] -ml-[0.5px] origin-top rounded-full bg-gradient-to-b from-[#818CF8] via-[#6366F1] to-[#4F46E5] shadow-[0_0_10px_rgba(79,70,229,0.35)]"
          />

          <div className="space-y-5">
            {LEDGER_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: EASE_PRECISION,
                  }}
                  className="relative sm:pl-12"
                >
                  {/* Numbered Iris Timeline Node */}
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scale: 0.75, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ ...SPRING_TACTILE, delay: idx * 0.05 }}
                    className="hidden sm:flex absolute left-0 top-7 h-8 w-8 rounded-full items-center justify-center font-mono text-[11px] font-semibold text-white bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] ring-4 ring-[#F9FAFD] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(79,70,229,0.5)]"
                  >
                    {card.step}
                  </motion.div>

                  <div className="bg-white rounded-2xl border border-[#E6E9F2] p-6 sm:p-7 shadow-[0_10px_30px_-12px_rgba(17,19,26,0.05)] hover:border-[#C7D2FE] hover:shadow-[0_16px_38px_-14px_rgba(79,70,229,0.12)] transition-[border-color,box-shadow]">
                    <div className="flex items-start gap-4">
                      <div
                        aria-hidden="true"
                        className="inline-flex items-center justify-center h-10 w-10 rounded-xl shrink-0 bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_20px_-6px_rgba(79,70,229,0.48)]"
                      >
                        <Icon className="w-4.5 h-4.5" strokeWidth={2} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#11131A]">
                            {card.title}
                          </h3>
                          <span className="font-mono text-[11px] text-[#4F46E5]">
                            {card.monoTag}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-[#606575] leading-relaxed">
                          {card.description}
                        </p>
                        <LedgerMicroVisual id={card.id} />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
