'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Compass, Radio } from 'lucide-react';
import {
  PATROL_CHECKPOINTS,
  getCheckpointById,
  type TelemetryChartMode,
} from '../lib/fleet-data';
import { TickSparkline } from './TickSparkline';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PatrolTelemetryModule() {
  const [activeId, setActiveId] = useState<string>(PATROL_CHECKPOINTS[0].id);
  const [chartMode, setChartMode] = useState<TelemetryChartMode>('acoustic');

  const activeCheckpoint = getCheckpointById(activeId);
  const activeBars =
    chartMode === 'acoustic'
      ? activeCheckpoint.acousticBars
      : activeCheckpoint.thermalBars;

  return (
    <section
      id="telemetry"
      className="bg-[#F7F9FC] py-20 sm:py-24 border-y border-[#E5E9F0] scroll-mt-16"
    >
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <p className="text-xs font-medium text-[#1D5BBF] tracking-wide mb-3">
              Live Patrol Telemetry
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.025em] leading-[1.1] text-balance">
              <span className="block text-[#111827]">
                Real-time visibility across
              </span>
              <span className="block text-[#5B6E87]">
                every active patrol corridor.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.6] text-[#475569] max-w-[44ch]">
            Select any corridor checkpoint along the elevation profile to
            inspect live thermal deltas, ultrasonic signatures, and autonomous
            unit status.
          </p>
        </motion.div>

        {/* 12-Column Horizontal Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Columns: Interactive Horizontal Route & Elevation Timeline */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E9F0] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E9F0]">
                <div>
                  <h3 className="text-sm font-semibold text-[#111827]">
                    Corridor 04 · Ridge Elevation &amp; Checkpoint Rail
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    6.4 km continuous loop · 42m to 462m MSL
                  </p>
                </div>
                <span className="font-mono text-xs text-[#254D85] tabular-nums">
                  ACTIVE: {activeCheckpoint.code} · {activeCheckpoint.elevationMeters}M
                </span>
              </div>

              {/* Horizontal SVG Terrain Elevation Profile */}
              <div className="relative mt-6 pt-2 pb-1">
                <div className="relative w-full h-[188px] sm:h-[208px]">
                  <svg
                    viewBox="0 0 700 200"
                    className="w-full h-full block overflow-visible"
                    role="img"
                    aria-label="Corridor 04 terrain elevation profile spanning four patrol checkpoints from 148m to 462m and descending to 42m coastal dock"
                  >
                    <defs>
                      <linearGradient
                        id="cairnElevationFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#1D5BBF" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#1D5BBF" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>

                    {/* Calibrated horizontal elevation grid hairlines */}
                    {[40, 88, 136, 180].map((yPos, idx) => (
                      <g key={yPos}>
                        <line
                          x1="0"
                          y1={yPos}
                          x2="700"
                          y2={yPos}
                          stroke="#E5E9F0"
                          strokeWidth="1"
                          strokeDasharray={idx === 3 ? undefined : '3 4'}
                        />
                      </g>
                    ))}

                    {/* Elevation axis ticks */}
                    <text
                      x="4"
                      y="34"
                      className="fill-[#94A3B8] font-mono text-[10px]"
                    >
                      480m
                    </text>
                    <text
                      x="4"
                      y="82"
                      className="fill-[#94A3B8] font-mono text-[10px]"
                    >
                      320m
                    </text>
                    <text
                      x="4"
                      y="130"
                      className="fill-[#94A3B8] font-mono text-[10px]"
                    >
                      160m
                    </text>

                    {/* Filled terrain profile polygon */}
                    <path
                      d="M 18 156 L 77 136 C 145 128, 200 112, 273 90 C 345 70, 405 58, 469 40 C 538 56, 588 122, 630 156 L 682 162 L 682 180 L 18 180 Z"
                      fill="url(#cairnElevationFill)"
                    />

                    {/* Crisp cobalt ridge contour stroke */}
                    <path
                      d="M 18 156 L 77 136 C 145 128, 200 112, 273 90 C 345 70, 405 58, 469 40 C 538 56, 588 122, 630 156 L 682 162"
                      fill="none"
                      stroke="#1D5BBF"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    {/* Vertical drop guides for each checkpoint */}
                    {PATROL_CHECKPOINTS.map((cp) => {
                      const cx = (cp.xPercent / 100) * 700;
                      const cy = (cp.yPercent / 100) * 200;
                      const isActive = cp.id === activeCheckpoint.id;
                      return (
                        <g key={cp.id}>
                          <line
                            x1={cx}
                            y1={cy}
                            x2={cx}
                            y2={180}
                            stroke={isActive ? '#1D5BBF' : '#CBD5E1'}
                            strokeWidth={isActive ? '1.5' : '1'}
                            strokeDasharray="2 3"
                          />
                          <circle
                            cx={cx}
                            cy={cy}
                            r={isActive ? 6 : 4.5}
                            fill={
                              isActive
                                ? cp.thermalStatus === 'Advisory'
                                  ? '#D97706'
                                  : '#1D5BBF'
                                : '#FFFFFF'
                            }
                            stroke={
                              cp.thermalStatus === 'Advisory'
                                ? '#D97706'
                                : '#132D54'
                            }
                            strokeWidth="2"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Interactive accessible checkpoint pin buttons positioned over elevation nodes */}
                  {PATROL_CHECKPOINTS.map((cp) => {
                    const isActive = cp.id === activeCheckpoint.id;
                    return (
                      <button
                        key={cp.id}
                        type="button"
                        onClick={() => setActiveId(cp.id)}
                        aria-label={`Select ${cp.code} ${cp.name} at ${cp.elevationMeters} meters`}
                        aria-pressed={isActive}
                        style={{
                          left: `${cp.xPercent}%`,
                          top: `${cp.yPercent}%`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF]"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-checkpoint-ring"
                            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                            className={`w-7 h-7 rounded-full border-2 ${
                              cp.thermalStatus === 'Advisory'
                                ? 'border-[#D97706]/50 bg-[#D97706]/10'
                                : 'border-[#1D5BBF]/45 bg-[#1D5BBF]/10'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Clickable 4-Checkpoint Selector Bar with layoutId active indicator */}
                <div
                  role="tablist"
                  aria-label="Patrol checkpoints"
                  className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2"
                >
                  {PATROL_CHECKPOINTS.map((cp) => {
                    const isActive = cp.id === activeCheckpoint.id;
                    return (
                      <button
                        key={cp.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveId(cp.id)}
                        className={`relative text-left rounded-xl p-3 border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF] ${
                          isActive
                            ? 'border-[#1D5BBF] bg-[#F7F9FC]'
                            : 'border-[#E5E9F0] bg-white hover:border-[#CBD5E1]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-checkpoint"
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className="absolute inset-x-3 top-0 h-[2.5px] rounded-b-full bg-[#1D5BBF]"
                          />
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium text-[#1D5BBF]">
                            {cp.code}
                          </span>
                          <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                            {cp.elevationMeters}m
                          </span>
                        </div>
                        <div className="mt-1 text-xs font-semibold text-[#111827] truncate">
                          {cp.shortLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Accompanying 48-Bar Vertical Acoustic / Thermal Tick-Chart */}
            <div className="mt-7 pt-6 border-t border-[#E5E9F0]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-xs font-semibold text-[#111827]">
                    {chartMode === 'acoustic'
                      ? '48-Band Ultrasonic Acoustic Spectrum'
                      : '48-Zone Radiometric Thermal Profile'}
                  </span>
                  <span className="ml-2 font-mono text-xs text-[#64748B] tabular-nums">
                    {chartMode === 'acoustic'
                      ? `Peak ${activeCheckpoint.acousticPeakDb}`
                      : activeCheckpoint.thermalDelta}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Telemetry chart channel"
                  className="inline-flex items-center p-0.5 rounded-lg bg-[#F7F9FC] border border-[#E5E9F0]"
                >
                  <button
                    type="button"
                    onClick={() => setChartMode('acoustic')}
                    aria-pressed={chartMode === 'acoustic'}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      chartMode === 'acoustic'
                        ? 'bg-white text-[#132D54] shadow-xs'
                        : 'text-[#64748B] hover:text-[#132D54]'
                    }`}
                  >
                    Acoustic (dB)
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartMode('thermal')}
                    aria-pressed={chartMode === 'thermal'}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      chartMode === 'thermal'
                        ? 'bg-white text-[#132D54] shadow-xs'
                        : 'text-[#64748B] hover:text-[#132D54]'
                    }`}
                  >
                    Thermal (°C)
                  </button>
                </div>
              </div>

              <TickSparkline
                key={`${activeCheckpoint.id}-${chartMode}`}
                values={activeBars}
                height={68}
                variant={
                  activeCheckpoint.thermalStatus === 'Advisory'
                    ? 'advisory'
                    : 'cobalt'
                }
                animateOnMount
                ariaLabel={`${activeCheckpoint.name} 48-bar ${chartMode} telemetry chart`}
              />

              <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-[#64748B] tabular-nums">
                <span>{chartMode === 'acoustic' ? '18 kHz' : 'ZONE 01'}</span>
                <span>{chartMode === 'acoustic' ? '40 kHz ULTRASONIC' : 'AMBIENT BASELINE'}</span>
                <span>{chartMode === 'acoustic' ? '64 kHz' : 'ZONE 48'}</span>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Deep Marine-Navy Inspector Card */}
          <div className="lg:col-span-5 bg-[#132D54] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCheckpoint.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  {/* Inspector Header */}
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
                    <div>
                      <p className="font-mono text-[11px] text-[#93C5FD] tracking-wide">
                        {activeCheckpoint.code} · ASSIGNED UNIT
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-normal tracking-[-0.015em] text-white leading-tight">
                        {activeCheckpoint.name}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-white/90 bg-white/10 border border-white/15 rounded-lg px-2.5 py-1.5 whitespace-nowrap shrink-0 tabular-nums">
                      {activeCheckpoint.unitId}
                    </span>
                  </div>

                  {/* Structured Telemetry Grid */}
                  <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-5">
                    <div className="col-span-2 pb-4 border-b border-white/10">
                      <dt className="text-xs text-[#93C5FD]/90 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GPS Coordinates</span>
                      </dt>
                      <dd className="mt-1.5 font-mono text-sm sm:text-[15px] text-white tabular-nums">
                        {activeCheckpoint.coordinates}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs text-[#93C5FD]/90">
                        Battery Charge
                      </dt>
                      <dd className="mt-1.5 font-mono text-xl font-medium text-white tabular-nums">
                        {activeCheckpoint.batteryPercent}%
                      </dd>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#60A5FA]"
                          style={{ width: `${activeCheckpoint.batteryPercent}%` }}
                        />
                      </div>
                      <span className="mt-1.5 block font-mono text-[11px] text-white/65 tabular-nums">
                        Bus {activeCheckpoint.busVoltage}
                      </span>
                    </div>

                    <div>
                      <dt className="text-xs text-[#93C5FD]/90">
                        Thermal Delta
                      </dt>
                      <dd
                        className={`mt-1.5 font-mono text-lg sm:text-xl font-medium tabular-nums flex items-center gap-1.5 ${
                          activeCheckpoint.thermalStatus === 'Advisory'
                            ? 'text-[#FBBF24]'
                            : 'text-white'
                        }`}
                      >
                        {activeCheckpoint.thermalStatus === 'Advisory' ? (
                          <AlertTriangle
                            className="w-4 h-4 shrink-0 text-[#FBBF24]"
                            aria-hidden="true"
                          />
                        ) : (
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 text-[#93C5FD]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{activeCheckpoint.thermalDelta}</span>
                      </dd>
                      <span className="mt-2 block font-mono text-[11px] text-white/65 tabular-nums">
                        Wind {activeCheckpoint.windSpeedMs}
                      </span>
                    </div>
                  </dl>
                </div>

                {/* Inspection Summary Note & Timestamp */}
                <div className="mt-8 pt-5 border-t border-white/15">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#93C5FD]">
                    <span className="inline-flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>FIELD LOG</span>
                    </span>
                    <span className="tabular-nums text-white/75">
                      {activeCheckpoint.lastVerified}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-[1.65] text-white/85">
                    {activeCheckpoint.summaryNote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
