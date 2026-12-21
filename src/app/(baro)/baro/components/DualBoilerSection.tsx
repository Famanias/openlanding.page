'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ENGINEERING_STAGES, EngineeringStage } from '../lib/data';

export function DualBoilerSection() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [lockedByClick, setLockedByClick] = useState<boolean>(false);
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Scroll-linked stage scrubbing via IntersectionObserver
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockedByClick) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-index'));
            if (!Number.isNaN(idx)) {
              setActiveStage(idx);
            }
          }
        }
      },
      { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 }
    );

    stageRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [lockedByClick]);

  // Release click lock after gentle scroll
  useEffect(() => {
    if (!lockedByClick) return;
    const timer = window.setTimeout(() => setLockedByClick(false), 1200);
    return () => window.clearTimeout(timer);
  }, [lockedByClick]);

  const handleStageSelect = (idx: number) => {
    setLockedByClick(true);
    setActiveStage(idx);
  };

  const current: EngineeringStage = ENGINEERING_STAGES[activeStage] ?? ENGINEERING_STAGES[0];
  const key = current.circuitKey;

  return (
    <section
      id="engineering"
      className="relative bg-[#2C0E16] text-[#FAF6EE] py-20 sm:py-28 lg:py-36 border-b border-[#FAF6EE]/12"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Intro */}
        <div className="max-w-3xl pb-12 border-b border-[#FAF6EE]/14">
          <p className="font-mono text-xs tracking-[0.1em] text-[#B98332] mb-3">
            02 · INSIDE MODEL 01
          </p>
          <h2
            data-reveal="mask-rise"
            className="vel-title font-display text-[#FAF6EE] tracking-[-0.02em] leading-[1.02] text-balance"
            style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.7rem)' }}
          >
            <span className="block overflow-clip">
              <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                Commercial thermal stability, sized for
              </span>
            </span>
            <span className="block overflow-clip">
              <span className="reveal-line italic" style={{ '--i': 1 } as React.CSSProperties}>
                a 12-inch countertop footprint.
              </span>
            </span>
          </h2>
        </div>

        {/* Sticky Split Architectural Cutaway + 4 Milestones */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Architectural SVG Cutaway */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="bg-[#1D090F] border border-[#FAF6EE]/14 p-5 sm:p-7">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#FAF6EE]/12 font-mono text-[11px] text-[#FAF6EE]/70">
                <span>HYDRAULIC CUTAWAY · REV 04</span>
                <span className="text-[#B98332] tabular-nums">{current.metric}</span>
              </div>

              <svg
                viewBox="0 0 560 400"
                fill="none"
                role="img"
                aria-label={`Architectural cross-section of Baro Model 01 highlighting ${current.title}`}
                className="w-full h-auto block"
              >
                {/* Subtle blueprint grid */}
                <defs>
                  <pattern id="baroGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path
                      d="M 28 0 L 0 0 0 28"
                      fill="none"
                      stroke="#FAF6EE"
                      strokeOpacity="0.045"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="560" height="400" fill="url(#baroGrid)" />

                {/* Outer Model 01 Chassis Silhouette */}
                <rect
                  x="72"
                  y="44"
                  width="416"
                  height="312"
                  rx="4"
                  stroke="#FAF6EE"
                  strokeOpacity="0.32"
                  strokeWidth="1.5"
                />
                {/* Cup rail */}
                <path
                  d="M92 44V30H468V44"
                  stroke="#B98332"
                  strokeOpacity="0.55"
                  strokeWidth="1.4"
                />
                {/* Drip tray base */}
                <rect
                  x="72"
                  y="322"
                  width="416"
                  height="34"
                  fill="#171110"
                  stroke="#FAF6EE"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />

                {/* 2.4L Top-Fill Water Reservoir (Right Back) */}
                <rect
                  x="398"
                  y="64"
                  width="72"
                  height="168"
                  rx="2"
                  fill="#FAF6EE"
                  fillOpacity={key === 'pump' ? '0.11' : '0.04'}
                  stroke="#FAF6EE"
                  strokeOpacity={key === 'pump' ? '0.65' : '0.25'}
                  strokeWidth="1.3"
                />
                <rect
                  x="402"
                  y="112"
                  width="64"
                  height="116"
                  fill="#2A5E4B"
                  fillOpacity={key === 'pump' ? '0.35' : '0.14'}
                />
                <text
                  x="434"
                  y="92"
                  textAnchor="middle"
                  fill="#FAF6EE"
                  fillOpacity="0.72"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  2.4 L
                </text>

                {/* Commercial Brass Rotary Vane Pump (Lower Right) */}
                <g
                  style={{
                    transition: 'opacity 320ms ease',
                    opacity: key === 'pump' ? 1 : 0.45,
                  }}
                >
                  <rect
                    x="352"
                    y="252"
                    width="110"
                    height="52"
                    rx="4"
                    fill={key === 'pump' ? '#B98332' : '#3B141E'}
                    fillOpacity={key === 'pump' ? '0.24' : '0.6'}
                    stroke={key === 'pump' ? '#B98332' : '#FAF6EE'}
                    strokeWidth={key === 'pump' ? '2' : '1.2'}
                  />
                  <circle
                    cx="382"
                    cy="278"
                    r="16"
                    stroke={key === 'pump' ? '#B98332' : '#FAF6EE'}
                    strokeWidth="1.5"
                  />
                  <path
                    d="M382 266V290M370 278H394"
                    stroke={key === 'pump' ? '#B98332' : '#FAF6EE'}
                    strokeWidth="1.2"
                  />
                  <text
                    x="430"
                    y="275"
                    textAnchor="middle"
                    fill="#FAF6EE"
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                  >
                    ROTARY
                  </text>
                  <text
                    x="430"
                    y="289"
                    textAnchor="middle"
                    fill="#B98332"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    41 dBA
                  </text>
                </g>

                {/* 1.5L Dedicated Steam Boiler (Center-Right) */}
                <g
                  style={{
                    transition: 'opacity 320ms ease',
                    opacity: key === 'steam' || key === 'warmup' ? 1 : 0.42,
                  }}
                >
                  <rect
                    x="252"
                    y="82"
                    width="118"
                    height="128"
                    rx="14"
                    fill={key === 'steam' ? '#FAF6EE' : '#B98332'}
                    fillOpacity={key === 'steam' || key === 'warmup' ? '0.16' : '0.06'}
                    stroke={key === 'steam' || key === 'warmup' ? '#B98332' : '#FAF6EE'}
                    strokeWidth={key === 'steam' || key === 'warmup' ? '2' : '1.2'}
                  />
                  {/* Cartridge heater coil */}
                  <path
                    d="M274 176 H348 M274 188 H348"
                    stroke={key === 'warmup' ? '#C23B2B' : '#B98332'}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <text
                    x="311"
                    y="128"
                    textAnchor="middle"
                    fill="#FAF6EE"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    1.5 L STEAM
                  </text>
                  <text
                    x="311"
                    y="146"
                    textAnchor="middle"
                    fill="#B98332"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                  >
                    2.2 BAR · 132°C
                  </text>
                </g>

                {/* 0.8L Dedicated Brew Boiler (Center-Left) */}
                <g
                  style={{
                    transition: 'opacity 320ms ease',
                    opacity: key === 'warmup' || key === 'grouphead' ? 1 : 0.48,
                  }}
                >
                  <rect
                    x="130"
                    y="92"
                    width="96"
                    height="108"
                    rx="12"
                    fill="#B98332"
                    fillOpacity={key === 'warmup' || key === 'grouphead' ? '0.22' : '0.07'}
                    stroke={key === 'warmup' || key === 'grouphead' ? '#B98332' : '#FAF6EE'}
                    strokeWidth={key === 'warmup' || key === 'grouphead' ? '2' : '1.2'}
                  />
                  <path
                    d="M148 168 H208 M148 180 H208"
                    stroke={key === 'warmup' ? '#C23B2B' : '#B98332'}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <text
                    x="178"
                    y="130"
                    textAnchor="middle"
                    fill="#FAF6EE"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    0.8 L BREW
                  </text>
                  <text
                    x="178"
                    y="148"
                    textAnchor="middle"
                    fill="#B98332"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                  >
                    93.0 °C PID
                  </text>
                </g>

                {/* Saturated Brass Grouphead + 58mm Portafilter (Lower Left) */}
                <g
                  style={{
                    transition: 'opacity 320ms ease',
                    opacity: key === 'grouphead' ? 1 : 0.52,
                  }}
                >
                  <path
                    d="M144 200 H212 V252 H136 V220 Z"
                    fill="#B98332"
                    fillOpacity={key === 'grouphead' ? '0.35' : '0.12'}
                    stroke="#B98332"
                    strokeWidth={key === 'grouphead' ? '2.2' : '1.3'}
                  />
                  {/* Portafilter basket & walnut handle */}
                  <rect x="148" y="252" width="56" height="16" rx="2" fill="#FAF6EE" fillOpacity="0.75" />
                  <path d="M148 260 L90 272" stroke="#8C593B" strokeWidth="9" strokeLinecap="round" />
                  <text
                    x="176"
                    y="234"
                    textAnchor="middle"
                    fill="#FAF6EE"
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                  >
                    ±0.1°C GROUP
                  </text>
                </g>

                {/* Cool-Touch Dry Steam Wand (Right Front) */}
                <g
                  style={{
                    transition: 'opacity 320ms ease',
                    opacity: key === 'steam' ? 1 : 0.45,
                  }}
                >
                  <path
                    d="M311 82 V64 H244 V212 L274 288"
                    stroke={key === 'steam' ? '#FAF6EE' : '#FAF6EE'}
                    strokeOpacity={key === 'steam' ? '0.95' : '0.35'}
                    strokeWidth={key === 'steam' ? '3.5' : '2'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {key === 'steam' && (
                    <path
                      d="M276 294 L286 312 M272 296 L272 315 M268 294 L258 310"
                      stroke="#FAF6EE"
                      strokeOpacity="0.8"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  )}
                </g>

                {/* Pressurized Copper Hydraulic Routing Lines */}
                <path
                  d="M434 232 V252"
                  stroke={key === 'pump' ? '#2A5E4B' : '#FAF6EE'}
                  strokeOpacity={key === 'pump' ? '1' : '0.3'}
                  strokeWidth="2.5"
                />
                <path
                  d="M352 278 H234 V146 H226"
                  stroke={key === 'pump' || key === 'grouphead' ? '#B98332' : '#FAF6EE'}
                  strokeOpacity={key === 'pump' || key === 'grouphead' ? '1' : '0.28'}
                  strokeWidth={key === 'pump' || key === 'grouphead' ? '2.8' : '1.6'}
                  strokeDasharray="6 4"
                />
                {/* PID Sensor Feedback Loop */}
                <path
                  d="M178 92 V68 H234 V92"
                  stroke={key === 'warmup' || key === 'grouphead' ? '#2A5E4B' : '#FAF6EE'}
                  strokeOpacity={key === 'warmup' || key === 'grouphead' ? '0.95' : '0.22'}
                  strokeWidth="1.8"
                />

                {/* Dimension Callout Baseline */}
                <text
                  x="280"
                  y="382"
                  textAnchor="middle"
                  fill="#FAF6EE"
                  fillOpacity="0.58"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  11.8&quot; W × 16.4&quot; D × 14.2&quot; H · 316L STAINLESS &amp; LEAD-FREE BRASS
                </text>
              </svg>

              {/* Active Stage Technical Readout Strip */}
              <div
                aria-live="polite"
                className="mt-4 pt-4 border-t border-[#FAF6EE]/12 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#B98332]">{current.indexLabel}</p>
                  <p className="text-sm font-medium text-[#FAF6EE] mt-0.5">{current.title}</p>
                </div>
                <span className="font-mono text-xs text-[#FAF6EE]/75 whitespace-nowrap tabular-nums">
                  {activeStage + 1} / {ENGINEERING_STAGES.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Interactive Scrolling / Clickable Engineering Milestones */}
          <div className="lg:col-span-6 space-y-5">
            {ENGINEERING_STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  ref={(node) => {
                    stageRefs.current[idx] = node;
                  }}
                  type="button"
                  data-stage-index={idx}
                  aria-pressed={isActive}
                  onClick={() => handleStageSelect(idx)}
                  className={`group w-full text-left p-6 sm:p-8 border transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#3A141F] border-[#B98332]/75'
                      : 'bg-[#240B12]/70 border-[#FAF6EE]/12 hover:border-[#FAF6EE]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span
                      className={`font-mono text-xs tracking-[0.08em] ${
                        isActive ? 'text-[#B98332]' : 'text-[#FAF6EE]/60'
                      }`}
                    >
                      {stage.indexLabel}
                    </span>
                    <span className="font-mono text-xs text-[#FAF6EE]/85 tabular-nums">
                      {stage.metric}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl sm:text-3xl text-[#FAF6EE] leading-tight">
                      {stage.title}
                    </h3>
                    <ArrowRight
                      className={`w-5 h-5 shrink-0 mt-1 transition-transform duration-300 ${
                        isActive
                          ? 'text-[#B98332] translate-x-1'
                          : 'text-[#FAF6EE]/40 group-hover:translate-x-1'
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-[#FAF6EE]/86 leading-relaxed">
                    {stage.summary}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-[#FAF6EE]/62 leading-relaxed">
                    {stage.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
