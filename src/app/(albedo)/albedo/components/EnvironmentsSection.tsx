'use client';

import { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import AsciiTerrainField from './AsciiTerrainField';
import {
  ENVIRONMENTS,
  EnvironmentDomainId,
  EnvironmentSpec,
  SandboxDomain,
} from '../lib/simulation';

interface EnvironmentsSectionProps {
  onLoadSpec: (domain: SandboxDomain, environmentName: string) => void;
}

const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

function EnvironmentContourSchematic({
  mode,
}: {
  mode: EnvironmentSpec['terrainMode'];
}) {
  if (mode === 'articulated') {
    return (
      <svg viewBox="0 0 420 220" className="relative z-10 w-full h-full" aria-hidden="true">
        {/* Dual robotic arm kinematic arcs */}
        <path
          d="M 84 184 L 122 108 L 194 94 L 222 126"
          fill="none"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 336 184 L 296 104 L 236 96 L 214 126"
          fill="none"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [84, 184],
          [122, 108],
          [194, 94],
          [336, 184],
          [296, 104],
          [236, 96],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="5"
            fill="#1C1F24"
            stroke="white"
            strokeWidth="1.8"
          />
        ))}
        {/* Target tote box */}
        <rect
          x="176"
          y="132"
          width="74"
          height="46"
          rx="6"
          fill="white"
          fillOpacity="0.22"
          stroke="white"
          strokeWidth="1.5"
        />
        <circle cx="213" cy="126" r="14" fill="none" stroke="white" strokeDasharray="3 3" strokeOpacity="0.85" />
      </svg>
    );
  }

  if (mode === 'elevation') {
    return (
      <svg viewBox="0 0 420 220" className="relative z-10 w-full h-full" aria-hidden="true">
        {/* Offshore turbine rotor & aerodynamic wake contours */}
        <line x1="158" y1="98" x2="158" y2="196" stroke="white" strokeWidth="2.2" />
        <line x1="158" y1="98" x2="158" y2="34" stroke="white" strokeWidth="2" />
        <line x1="158" y1="98" x2="104" y2="132" stroke="white" strokeWidth="2" />
        <line x1="158" y1="98" x2="212" y2="130" stroke="white" strokeWidth="2" />
        <circle cx="158" cy="98" r="6" fill="#1C1F24" stroke="white" strokeWidth="1.8" />
        {/* Wake flow streamlines */}
        {[60, 92, 124, 152].map((y, idx) => (
          <path
            key={y}
            d={`M 186 ${y} C 242 ${y - 12}, 296 ${y + 16}, 376 ${y - 6}`}
            fill="none"
            stroke="white"
            strokeWidth="1.25"
            strokeDasharray="5 5"
            strokeOpacity={0.85 - idx * 0.12}
          />
        ))}
        {/* Inspection drone node */}
        <rect x="278" y="84" width="24" height="12" rx="4" fill="#1C1F24" stroke="white" strokeWidth="1.4" />
      </svg>
    );
  }

  if (mode === 'canyon') {
    return (
      <svg viewBox="0 0 420 220" className="relative z-10 w-full h-full" aria-hidden="true">
        {/* Topographic ridge isolines */}
        {[0, 1, 2, 3, 4].map((step) => (
          <path
            key={step}
            d={`M 24 ${174 - step * 22} Q 124 ${110 - step * 14}, 214 ${146 - step * 16} T 396 ${118 - step * 12}`}
            fill="none"
            stroke="white"
            strokeWidth={step === 2 ? '1.8' : '1.1'}
            strokeOpacity={0.45 + step * 0.12}
          />
        ))}
        {/* Planned autonomous traverse trajectory */}
        <path
          d="M 56 178 C 122 152, 178 134, 246 118 S 332 94, 368 78"
          fill="none"
          stroke="#1C1F24"
          strokeWidth="2.4"
          strokeDasharray="6 4"
        />
        <circle cx="246" cy="118" r="5.5" fill="#1C1F24" stroke="white" strokeWidth="1.8" />
      </svg>
    );
  }

  // Default: Autonomous Mobility intersection corridor
  return (
    <svg viewBox="0 0 420 220" className="relative z-10 w-full h-full" aria-hidden="true">
      {/* Perspective arterial lanes */}
      <path
        d="M 148 24 L 44 202 M 272 24 L 376 202"
        stroke="white"
        strokeWidth="1.8"
        strokeOpacity="0.9"
      />
      <path
        d="M 210 24 L 210 202"
        stroke="white"
        strokeWidth="1.3"
        strokeDasharray="7 7"
        strokeOpacity="0.8"
      />
      {/* Ego vehicle & tracked agents */}
      <rect
        x="186"
        y="138"
        width="48"
        height="34"
        rx="6"
        fill="#1C1F24"
        stroke="white"
        strokeWidth="1.6"
      />
      <rect
        x="104"
        y="84"
        width="42"
        height="24"
        rx="4"
        fill="white"
        fillOpacity="0.22"
        stroke="white"
        strokeWidth="1.3"
      />
      <rect
        x="266"
        y="68"
        width="44"
        height="26"
        rx="4"
        fill="white"
        fillOpacity="0.22"
        stroke="white"
        strokeWidth="1.3"
      />
      {/* LiDAR sweep arc */}
      <path
        d="M 118 152 A 92 64 0 0 1 302 152"
        fill="none"
        stroke="white"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

export default function EnvironmentsSection({
  onLoadSpec,
}: EnvironmentsSectionProps) {
  const [activeId, setActiveId] = useState<EnvironmentDomainId>('mobility');

  const activeEnv = useMemo(
    () => ENVIRONMENTS.find((env) => env.id === activeId) ?? ENVIRONMENTS[0],
    [activeId]
  );

  return (
    <section id="environments" className="bg-white py-20 lg:py-28 border-t border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header Row: Two-tone headline + Segmented Frosted Tab Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#3B6FE8]">
              Domain-Calibrated Environments
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
              <span className="block text-[#17191C]">Pre-calibrated worlds</span>
              <span className="block text-[#6B7280]">for frontier fleets.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Simulation environment domains"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#F4F6F9] border border-black/[0.06]"
          >
            {ENVIRONMENTS.map((env) => {
              const selected = env.id === activeId;
              return (
                <button
                  key={env.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(env.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                    selected
                      ? 'text-[#17191C]'
                      : 'text-[#555B65] hover:text-[#17191C]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="env-tab"
                      transition={{ duration: 0.28, ease: EASE_CRISP }}
                      className="absolute inset-0 rounded-xl bg-white shadow-sm border border-black/[0.06]"
                    />
                  )}
                  <span className="relative z-10">{env.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Wide Interactive Stage */}
        <div className="mt-10 rounded-3xl overflow-hidden border border-black/[0.07] bg-[#F4F6F9] shadow-[0_14px_40px_-24px_rgba(23,25,28,0.16)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEnv.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE_CRISP }}
              className="grid lg:grid-cols-12 items-stretch"
            >
              {/* Left 7 Cols: Periwinkle ASCII + Contour Spatial Visualization */}
              <div className="lg:col-span-7 min-w-0 relative min-h-[340px] sm:min-h-[400px] p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
                <AsciiTerrainField
                  seed={activeEnv.seed}
                  cols={60}
                  rows={22}
                  profile={activeEnv.terrainMode}
                  tone="vibrant"
                />

                {/* Top coordinate readout */}
                <div className="relative z-20 flex items-center justify-between gap-3">
                  <span className="px-3 py-1.5 rounded-xl bg-white/85 backdrop-blur-md border border-white/80 font-mono text-[11px] font-medium text-[#17191C]">
                    {activeEnv.label} · {activeEnv.seed}
                  </span>
                  <span className="px-2.5 py-1.5 rounded-xl bg-[#1C1F24]/85 backdrop-blur-md font-mono text-[11px] text-white/90 tabular-nums">
                    120 Hz Lockstep
                  </span>
                </div>

                {/* Center Contour Schematic */}
                <div className="relative z-20 my-4 flex-1 flex items-center justify-center">
                  <EnvironmentContourSchematic mode={activeEnv.terrainMode} />
                </div>

                {/* Floating Frosted Metric Readouts */}
                <div className="relative z-20 grid grid-cols-3 gap-2.5">
                  {activeEnv.chips.map((chip) => (
                    <div
                      key={chip.label}
                      className="px-3.5 py-2.5 rounded-xl bg-white/88 backdrop-blur-md border border-white/80 shadow-sm"
                    >
                      <p className="text-[11px] text-[#555B65]">{chip.label}</p>
                      <p className="font-mono text-[14px] font-medium text-[#17191C] tabular-nums mt-0.5">
                        {chip.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Crisp Alabaster Detail Panel */}
              <div className="lg:col-span-5 bg-[#F4F6F9] p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-black/[0.06]">
                <div>
                  <p className="font-mono text-[11px] font-medium text-[#3B6FE8]">
                    Specification Sheet · {activeEnv.sandboxDomain}
                  </p>
                  <h3 className="mt-2.5 text-[22px] font-semibold tracking-[-0.025em] text-[#17191C] leading-snug">
                    {activeEnv.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-[#555B65] leading-relaxed">
                    {activeEnv.description}
                  </p>

                  {/* 3 Measurable Spec Rows */}
                  <dl className="mt-7 divide-y divide-black/[0.06] border-y border-black/[0.06]">
                    {activeEnv.specs.map((spec) => (
                      <div key={spec.label} className="py-3.5">
                        <dt className="font-mono text-[11px] font-medium text-[#6B7280]">
                          {spec.label}
                        </dt>
                        <dd className="mt-1 text-[14px] font-medium text-[#17191C] leading-snug">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onLoadSpec(activeEnv.sandboxDomain, activeEnv.label)}
                    className="inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-full bg-[#22252A] hover:bg-[#17191C] text-white text-[14px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F9]"
                  >
                    <span>Load Environment Spec</span>
                    <ChevronRight className="w-4 h-4 text-white/75" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
