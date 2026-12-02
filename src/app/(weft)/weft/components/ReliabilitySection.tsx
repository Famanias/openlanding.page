'use client';

import React, { useRef, useEffect, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { Check } from 'lucide-react';
import { EASE_PRECISION, SPRING_TACTILE } from './MotionPrimitives';

const LEDGER_ITEMS = [
  {
    id: 'idempotency',
    step: '01',
    title: 'Idempotent Keys',
    description:
      'Deterministic run keys prevent double-charges and duplicate writes on retry.',
    leftProof: 'key: idem_inv4921_node03',
    rightProof: 'Attempt #2 deduplicated',
    showCheck: true,
  },
  {
    id: 'replay',
    step: '02',
    title: 'Time-Travel Replay',
    description:
      'Patch a failing step and resume without re-running completed nodes.',
    leftProof: '01 cached → 02 cached',
    rightProof: '03 replaying',
    showCheck: false,
  },
  {
    id: 'credentials',
    step: '03',
    title: 'Ephemeral Credentials',
    description:
      'Short-lived tokens scoped to one step—never static org keys.',
    leftProof: 'scope: read:ledger · write:none',
    rightProof: 'TTL 48s',
    showCheck: false,
  },
  {
    id: 'ledger',
    step: '04',
    title: 'Append-Only Ledger',
    description:
      'Every prompt, payload, and sign-off logged for Datadog or SIEM export.',
    leftProof: 'sha256: 9f4c…e21a',
    rightProof: 'Datadog · Snowflake',
    showCheck: false,
  },
];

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
      className="bg-[#F9FAFD] py-20 border-y border-[#E6E9F2] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
        {/* Left Sticky Summary + 2x2 Metric Block */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#11131A]">
              Engineered like backend
            </span>
            <span className="block text-[#606575]">infrastructure.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#606575] leading-relaxed max-w-[38ch]">
            Probabilistic reasoning isolated from deterministic execution,
            permissions, and audit logs.
          </p>

          <div
            ref={metricsRef}
            className="mt-7 grid grid-cols-2 rounded-2xl bg-white border border-[#E6E9F2] overflow-hidden"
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

        {/* Right Scroll-Driven Vertical Spine + 4 Clean Governance Rows */}
        <div ref={timelineRef} className="lg:col-span-7 relative min-w-0">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[15px] top-6 bottom-6 w-px border-l border-dashed border-[#CBD4F6]"
          />
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scaleY: spineScaleY }}
            className="hidden sm:block absolute left-[15px] top-6 bottom-6 w-[2px] -ml-[0.5px] origin-top rounded-full bg-gradient-to-b from-[#818CF8] via-[#6366F1] to-[#4F46E5]"
          />

          <div className="space-y-4">
            {LEDGER_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: EASE_PRECISION,
                }}
                className="relative sm:pl-12"
              >
                <motion.div
                  aria-hidden="true"
                  initial={
                    prefersReducedMotion
                      ? false
                      : { scale: 0.75, opacity: 0 }
                  }
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ ...SPRING_TACTILE, delay: idx * 0.04 }}
                  className="hidden sm:flex absolute left-0 top-6 h-8 w-8 rounded-full items-center justify-center font-mono text-[11px] font-semibold text-white bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] ring-4 ring-[#F9FAFD]"
                >
                  {item.step}
                </motion.div>

                <div className="bg-white rounded-2xl border border-[#E6E9F2] p-5 sm:p-6 hover:border-[#C7D2FE] transition-colors">
                  <h3 className="text-base sm:text-[17px] font-semibold tracking-[-0.02em] text-[#11131A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#606575] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-3.5 rounded-lg bg-[#F9FAFD] border border-[#EAEDF6] px-3 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#11131A]">{item.leftProof}</span>
                    <span className="inline-flex items-center gap-1 text-[#4F46E5] font-medium tabular-nums">
                      {item.showCheck && <Check className="w-3 h-3" />}
                      <span>{item.rightProof}</span>
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
