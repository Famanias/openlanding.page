'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import AsciiTerrainField from './AsciiTerrainField';
import { PIPELINE_STAGES, PipelineStage } from '../lib/simulation';

const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

function StageVisualOverlay({ variant }: { variant: PipelineStage['terrainVariant'] }) {
  if (variant === 'dynamics') {
    return (
      <svg
        viewBox="0 0 360 90"
        className="relative z-10 w-full h-full"
        aria-hidden="true"
      >
        <path
          d="M 28 66 C 92 22, 162 22, 214 54 S 294 68, 336 28"
          fill="none"
          stroke="white"
          strokeWidth="1.6"
        />
        <path
          d="M 28 74 C 102 44, 158 58, 224 38 S 300 42, 336 52"
          fill="none"
          stroke="white"
          strokeWidth="1.1"
          strokeDasharray="4 4"
          strokeOpacity="0.8"
        />
        <circle cx="118" cy="36" r="4.5" fill="#1C1F24" stroke="white" strokeWidth="1.5" />
        <circle cx="214" cy="54" r="4.5" fill="#1C1F24" stroke="white" strokeWidth="1.5" />
        <circle cx="294" cy="48" r="4.5" fill="#1C1F24" stroke="white" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === 'sensors') {
    return (
      <svg
        viewBox="0 0 360 90"
        className="relative z-10 w-full h-full"
        aria-hidden="true"
      >
        {[24, 48, 72].map((r) => (
          <path
            key={r}
            d={`M ${180 - r * 1.4} 78 A ${r * 1.4} ${r * 0.85} 0 0 1 ${180 + r * 1.4} 78`}
            fill="none"
            stroke="white"
            strokeWidth="1.2"
            strokeOpacity="0.85"
            strokeDasharray="3 4"
          />
        ))}
        <line x1="180" y1="78" x2="108" y2="22" stroke="white" strokeWidth="1.2" strokeOpacity="0.9" />
        <line x1="180" y1="78" x2="254" y2="24" stroke="white" strokeWidth="1.2" strokeOpacity="0.9" />
        <circle cx="180" cy="76" r="4.5" fill="#1C1F24" stroke="white" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 90"
      className="relative z-10 w-full h-full"
      aria-hidden="true"
    >
      <rect
        x="48"
        y="22"
        width="74"
        height="46"
        rx="5"
        fill="white"
        fillOpacity="0.16"
        stroke="white"
        strokeWidth="1.3"
      />
      <rect
        x="146"
        y="16"
        width="82"
        height="56"
        rx="5"
        fill="white"
        fillOpacity="0.22"
        stroke="white"
        strokeWidth="1.4"
      />
      <rect
        x="252"
        y="28"
        width="64"
        height="40"
        rx="5"
        fill="white"
        fillOpacity="0.16"
        stroke="white"
        strokeWidth="1.3"
      />
      <line x1="122" y1="45" x2="146" y2="45" stroke="white" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="228" y1="45" x2="252" y2="45" stroke="white" strokeWidth="1.2" strokeDasharray="3 3" />
    </svg>
  );
}

export default function PipelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const elements = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0.25 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectStage = (index: number) => {
    setActiveIndex(index);
    const target = cardRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="engine" className="bg-[#F4F6F9] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
        {/* Left 5 Columns: Sticky Headline & Step Navigation */}
        <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-24">
          <p className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#3B6FE8]">
            World Engine Architecture
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#17191C]">Physics you can</span>
            <span className="block text-[#6B7280]">audit frame by frame.</span>
          </h2>

          <p className="mt-4 text-[15px] text-[#555B65] leading-relaxed max-w-[42ch]">
            Every synthetic rollout is governed by deterministic kinematics,
            explicit contact constraints, and calibrated sensor physics—never
            unconstrained video hallucinations.
          </p>

          {/* Vertical Step Indicator */}
          <div
            role="tablist"
            aria-label="World-model pipeline stages"
            className="mt-8 space-y-2 border-t border-black/[0.06] pt-6"
          >
            {PIPELINE_STAGES.map((stage, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={stage.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectStage(index)}
                  className={`w-full flex items-center justify-between gap-4 px-4 py-3 rounded-xl text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                    isActive
                      ? 'bg-white text-[#17191C] shadow-sm border border-black/[0.07]'
                      : 'text-[#555B65] hover:bg-white/60 hover:text-[#17191C] border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-[12px] font-medium tabular-nums ${
                        isActive ? 'text-[#3B6FE8]' : 'text-[#6B7280]'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <span className="text-[14px] font-semibold tracking-[-0.01em] truncate">
                      {stage.shortLabel}
                    </span>
                  </span>

                  <span
                    className={`w-2 h-2 rounded-full transition-colors shrink-0 ${
                      isActive ? 'bg-[#3B6FE8]' : 'bg-black/[0.12]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 7 Columns: 3 Stacked Editorial Pipeline Cards */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          {PIPELINE_STAGES.map((stage, index) => {
            const isActive = index === activeIndex;
            const profile =
              stage.terrainVariant === 'synthesis'
                ? 'grid'
                : stage.terrainVariant === 'dynamics'
                  ? 'cluster'
                  : 'ridge';

            return (
              <motion.article
                key={stage.index}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-stage-index={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_CRISP }}
                onClick={() => setActiveIndex(index)}
                className={`bg-white rounded-2xl border p-6 sm:p-7 transition-all ${
                  isActive
                    ? 'border-[#3B6FE8]/35 shadow-[0_12px_32px_-16px_rgba(59,111,232,0.22)]'
                    : 'border-black/[0.06] hover:border-black/[0.12]'
                }`}
              >
                {/* Compact Periwinkle Dot-Matrix Mini-Canvas Header */}
                <div className="relative h-28 rounded-xl overflow-hidden border border-[#3B6FE8]/15 mb-5 flex items-center justify-between px-4">
                  <AsciiTerrainField
                    seed={stage.terrainSeed}
                    cols={54}
                    rows={10}
                    profile={profile}
                    tone="soft"
                    animate={false}
                  />
                  <StageVisualOverlay variant={stage.terrainVariant} />
                  <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-lg bg-white/85 backdrop-blur-md font-mono text-[11px] font-medium text-[#17191C] tabular-nums">
                    Stage {stage.index} · {stage.terrainSeed}
                  </span>
                </div>

                {/* Editorial Stage Title & Copy */}
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[13px] font-medium text-[#3B6FE8] tabular-nums">
                    {stage.index}
                  </span>
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#17191C]">
                    {stage.title}
                  </h3>
                </div>

                <p className="mt-3 text-[15px] text-[#555B65] leading-relaxed">
                  {stage.description}
                </p>

                {/* Concrete Engineering Metrics Strip */}
                <dl className="mt-6 pt-5 border-t border-black/[0.06] grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {stage.detailMetrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-[12px] text-[#6B7280]">{metric.label}</dt>
                      <dd className="mt-1 font-mono text-[13px] font-medium text-[#17191C] tabular-nums">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
