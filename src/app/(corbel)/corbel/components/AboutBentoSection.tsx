'use client';

import React from 'react';
import { LEDGER_METRICS } from '../lib/corbel-data';
import { SectionIndex } from './CorbelMarks';
import {
  CountUpMetric,
  HairlineRule,
  MaskedLines,
} from './MotionPrimitives';

export function AboutBentoSection() {
  return (
    <section
      id="specs"
      aria-labelledby="about-heading"
      className="bg-[#F6F6F7] py-20 lg:py-28 border-y border-[#111315]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Editorial Statement Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-3 pt-2">
            <SectionIndex index="03" label="INFRASTRUCTURE LEDGER" tone="light" />
          </div>
          <div className="lg:col-span-9">
            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl lg:text-[38px] font-medium leading-[1.2] tracking-[-0.025em] max-w-4xl"
            >
              <MaskedLines
                stagger={0.07}
                lines={[
                  {
                    content: 'Built for sovereignty, cooled by physics —',
                    className: 'text-[#111315]',
                  },
                  {
                    content:
                      'we operate dedicated AI compute campuses with strict jurisdictional residency, direct-to-chip precision, and zero public cloud bleed.',
                    className: 'text-[#9CA3AF]',
                  },
                ]}
              />
            </h2>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Spec Ledger with Animated Hairlines & KPI Count-Up */}
        <div className="mt-16">
          <HairlineRule tone="light" />
          <div
            data-testid="spec-ledger"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#111315]/10"
          >
            {LEDGER_METRICS.map((item, idx) => (
              <div
                key={item.id}
                className={`py-8 lg:py-10 flex flex-col justify-between gap-7 ${
                  idx > 0 ? 'lg:pl-8' : 'lg:pl-0'
                } ${idx < LEDGER_METRICS.length - 1 ? 'lg:pr-8' : 'lg:pr-0'} ${
                  idx % 2 === 1
                    ? 'sm:pl-8 sm:border-l sm:border-[#111315]/10 lg:border-l-0'
                    : 'sm:pr-8'
                } ${idx >= 2 ? 'sm:border-t sm:border-[#111315]/10 lg:border-t-0' : ''}`}
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5A616A] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} / SPEC
                  </p>
                  <CountUpMetric
                    target={item.numericTarget}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    barPercent={item.barPercent}
                    barCaption={item.barCaption}
                    title={item.title}
                    delay={idx * 0.08}
                  />
                </div>

                <div>
                  <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#111315] leading-[1.35]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#5A616A]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <HairlineRule tone="light" delay={0.1} />
        </div>
      </div>
    </section>
  );
}
