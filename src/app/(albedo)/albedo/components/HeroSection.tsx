'use client';

import { useMemo, useState } from 'react';
import { ChevronRight, FileText, RefreshCw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import AsciiTerrainField from './AsciiTerrainField';
import {
  PHYSICS_LAYERS,
  SCENARIO_PRESETS,
  PhysicsLayerId,
  ScenarioPresetId,
  computeHeroTelemetry,
  rerollSeed,
} from '../lib/simulation';

interface HeroSectionProps {
  onOpenSandbox: () => void;
  onOpenPaper: () => void;
}

const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

function LayerSchematicSvg({
  style,
  seedHash,
}: {
  style: 'lidar' | 'collision' | 'rain' | 'thermal';
  seedHash: string;
}) {
  const shift = (seedHash.charCodeAt(0) % 7) * 2;

  if (style === 'collision') {
    return (
      <svg
        viewBox="0 0 280 96"
        className="w-full h-24"
        aria-hidden="true"
      >
        <defs>
          <pattern id="coll-dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.8" fill="#6E9BF5" fillOpacity="0.45" />
          </pattern>
        </defs>
        <rect width="280" height="96" rx="10" fill="#F4F7FC" />
        <rect width="280" height="96" rx="10" fill="url(#coll-dots)" />
        {/* Convex hull bounding wireframe */}
        <polygon
          points={`${44 + shift},74 ${76 + shift},24 ${158 + shift},20 ${192 + shift},66 ${116 + shift},80`}
          fill="#DCE8FD"
          fillOpacity="0.6"
          stroke="#3B6FE8"
          strokeWidth="1.5"
        />
        <line
          x1={76 + shift}
          y1="24"
          x2={116 + shift}
          y2="80"
          stroke="#3B6FE8"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1={158 + shift}
          y1="20"
          x2={44 + shift}
          y2="74"
          stroke="#3B6FE8"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        {/* Secondary rigid hull */}
        <rect
          x={198 - shift * 0.5}
          y="30"
          width="54"
          height="38"
          rx="4"
          fill="#FFFFFF"
          fillOpacity="0.8"
          stroke="#1C1F24"
          strokeWidth="1.25"
        />
        <circle cx={158 + shift} cy="20" r="3" fill="#1C1F24" />
        <circle cx={192 + shift} cy="66" r="3" fill="#3B6FE8" />
        <circle cx={76 + shift} cy="24" r="3" fill="#3B6FE8" />
        <text
          x="14"
          y="18"
          fill="#555B65"
          fontSize="8.5"
          fontFamily="var(--font-ibm-plex-mono), monospace"
        >
          SDF HULLS · 0 PENETRATION
        </text>
      </svg>
    );
  }

  if (style === 'rain') {
    return (
      <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
        <rect width="280" height="96" rx="10" fill="#F1F6FE" />
        {/* Volumetric rain scatter rays */}
        {[24, 52, 80, 108, 136, 164, 192, 220, 248].map((x, idx) => (
          <g key={x}>
            <line
              x1={x + shift * 0.4}
              y1="14"
              x2={x - 10 + shift * 0.4}
              y2="82"
              stroke="#4E80EE"
              strokeWidth={idx % 2 === 0 ? '1.3' : '0.85'}
              strokeOpacity={idx % 2 === 0 ? '0.65' : '0.35'}
              strokeDasharray="6 4"
            />
            <circle
              cx={x - 4 + shift * 0.4}
              cy={34 + ((idx * 17) % 36)}
              r="2.2"
              fill="#3B6FE8"
              fillOpacity="0.7"
            />
          </g>
        ))}
        {/* Ground specular reflection band */}
        <path
          d="M 16 76 Q 140 66 264 78"
          fill="none"
          stroke="#1C1F24"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <text
          x="14"
          y="18"
          fill="#555B65"
          fontSize="8.5"
          fontFamily="var(--font-ibm-plex-mono), monospace"
        >
          RAY SCATTER · 38 MM/HR
        </text>
      </svg>
    );
  }

  if (style === 'thermal') {
    return (
      <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
        <defs>
          <radialGradient id="lwir-field" cx="46%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#3B6FE8" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#87AEF8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#EFF5FE" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="280" height="96" rx="10" fill="#F4F7FC" />
        <rect width="280" height="96" rx="10" fill="url(#lwir-field)" />
        {/* Isotherm contours */}
        <ellipse
          cx={126 + shift}
          cy="52"
          rx="84"
          ry="31"
          fill="none"
          stroke="#4E80EE"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <ellipse
          cx={126 + shift}
          cy="52"
          rx="54"
          ry="20"
          fill="none"
          stroke="#3B6FE8"
          strokeWidth="1.35"
        />
        <ellipse
          cx={126 + shift}
          cy="52"
          rx="24"
          ry="9"
          fill="#3B6FE8"
          fillOpacity="0.22"
          stroke="#1C1F24"
          strokeWidth="1.2"
        />
        <text
          x="14"
          y="18"
          fill="#555B65"
          fontSize="8.5"
          fontFamily="var(--font-ibm-plex-mono), monospace"
        >
          LWIR ISOTHERMS · 8–14 μM
        </text>
      </svg>
    );
  }

  // Default: LiDAR Returns concentric depth sweep + bounding boxes
  return (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <rect width="280" height="96" rx="10" fill="#F4F7FC" />
      {[20, 38, 56].map((r) => (
        <circle
          key={r}
          cx="140"
          cy="86"
          r={r}
          fill="none"
          stroke="#6E9BF5"
          strokeWidth="0.95"
          strokeOpacity="0.55"
          strokeDasharray="3 4"
        />
      ))}
      {/* Point cloud clusters */}
      <rect
        x={62 + shift}
        y="38"
        width="46"
        height="22"
        rx="3"
        fill="#DCE8FD"
        fillOpacity="0.7"
        stroke="#3B6FE8"
        strokeWidth="1.25"
      />
      <rect
        x={168 - shift}
        y="32"
        width="52"
        height="26"
        rx="3"
        fill="#FFFFFF"
        fillOpacity="0.85"
        stroke="#1C1F24"
        strokeWidth="1.25"
      />
      <circle cx="140" cy="84" r="3.5" fill="#1C1F24" />
      <line
        x1="140"
        y1="84"
        x2={85 + shift}
        y2="49"
        stroke="#3B6FE8"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <line
        x1="140"
        y1="84"
        x2={194 - shift}
        y2="45"
        stroke="#3B6FE8"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <text
        x="14"
        y="17"
        fill="#555B65"
        fontSize="8.5"
        fontFamily="var(--font-ibm-plex-mono), monospace"
      >
        LIDAR DEPTH CONTOUR · 128CH
      </text>
    </svg>
  );
}

export default function HeroSection({
  onOpenSandbox,
  onOpenPaper,
}: HeroSectionProps) {
  const [activeLayerId, setActiveLayerId] = useState<PhysicsLayerId>('lidar');
  const [activePresetId, setActivePresetId] =
    useState<ScenarioPresetId>('wet-asphalt');
  const [seed, setSeed] = useState<string>(SCENARIO_PRESETS[0].baseSeed);

  const activeLayer = useMemo(
    () => PHYSICS_LAYERS.find((l) => l.id === activeLayerId) ?? PHYSICS_LAYERS[0],
    [activeLayerId]
  );

  const activePreset = useMemo(
    () =>
      SCENARIO_PRESETS.find((p) => p.id === activePresetId) ??
      SCENARIO_PRESETS[0],
    [activePresetId]
  );

  const telemetry = useMemo(
    () => computeHeroTelemetry(activePreset, activeLayer, seed),
    [activePreset, activeLayer, seed]
  );

  const handleSelectPreset = (presetId: ScenarioPresetId) => {
    setActivePresetId(presetId);
    const nextPreset = SCENARIO_PRESETS.find((p) => p.id === presetId);
    if (nextPreset) {
      setSeed(nextPreset.baseSeed);
    }
  };

  const handleRerollSeed = () => {
    setSeed((prev) => rerollSeed(prev));
  };

  return (
    <section className="bg-[#F4F6F9] pt-12 pb-16 lg:pt-16 lg:pb-24">
      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left 5 Columns: Editorial Copy & Controls */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_CRISP }}
          className="lg:col-span-5 min-w-0"
        >
          <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#3B6FE8]">
            SPATIAL WORLD MODELS · 120 HZ
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.06] text-balance">
            <span className="block text-[#17191C]">Simulate reality</span>
            <span className="block text-[#6B7280]">before it ships.</span>
          </h1>

          <p className="mt-5 text-[16px] text-[#555B65] leading-relaxed max-w-[46ch]">
            Generate physically grounded 3D training worlds from a single prompt
            or sensor log—complete with rigid-body collisions, weather
            occlusion, and calibrated LiDAR returns.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSandbox}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-full bg-[#22252A] hover:bg-[#17191C] text-white text-[14px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_6px_rgba(0,0,0,0.12)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F9]"
            >
              <span>Launch Sandbox</span>
              <ChevronRight className="w-4 h-4 text-white/75" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenPaper}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-black/[0.055] hover:bg-black/[0.09] text-[#17191C] text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F9]"
            >
              <FileText className="w-4 h-4 text-[#555B65]" aria-hidden="true" />
              <span>Read Technical Paper</span>
            </button>
          </div>

          <p className="mt-6 font-mono text-[12px] text-[#6B7280] leading-relaxed">
            Trained on 14B physical frames · Deterministic seed replay
          </p>
        </motion.div>

        {/* Right 7 Columns: Interactive Periwinkle ASCII/Dot-Matrix Physics Viewport */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_CRISP }}
          className="lg:col-span-7 min-w-0"
        >
          <div
            data-testid="hero-spatial-viewport"
            data-active-layer={activeLayerId}
            data-active-preset={activePresetId}
            data-seed={seed}
            className="relative min-h-[480px] sm:min-h-[510px] rounded-3xl overflow-hidden border border-[#3B6FE8]/20 shadow-[0_18px_48px_-16px_rgba(59,111,232,0.28)] flex flex-col justify-between p-4 sm:p-5"
          >
            {/* Procedural Periwinkle ASCII & Dot-Matrix Topographic Field */}
            <AsciiTerrainField
              seed={seed}
              cols={64}
              rows={26}
              frequencyScale={activeLayer.frequencyScale}
              densityScale={activeLayer.densityScale}
              profile={activePreset.terrainProfile}
              phaseOffset={activePreset.phaseOffset}
              tone="vibrant"
            />

            {/* Top-Left Frosted Layer Toggle Bar */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Physics simulation layers"
                className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-2xl bg-white/85 backdrop-blur-md border border-white/85 shadow-sm"
              >
                {PHYSICS_LAYERS.map((layer) => {
                  const selected = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`relative px-3 py-1.5 rounded-xl text-[12px] font-medium text-center transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                        selected
                          ? 'text-white'
                          : 'text-[#374151] hover:text-[#17191C]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-layer-pill"
                          transition={{ duration: 0.28, ease: EASE_CRISP }}
                          className="absolute inset-0 rounded-xl bg-[#1C1F24] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                        />
                      )}
                      <span className="relative z-10">{layer.label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl bg-white/75 backdrop-blur-md border border-white/70 font-mono text-[11px] font-medium text-[#17191C] tabular-nums">
                {activePreset.beamCount}
              </span>
            </div>

            {/* Center Frosted Spatial Focal Card */}
            <div className="relative z-20 my-5 sm:my-6 mx-auto w-full max-w-[440px]">
              <div className="bg-white/88 backdrop-blur-md rounded-2xl border border-white/80 p-5 shadow-[0_14px_34px_-12px_rgba(23,25,28,0.22)]">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] text-[#3B6FE8] font-medium">
                      {activeLayer.shortTag}
                    </p>
                    <h2 className="text-[15px] font-semibold text-[#17191C] tracking-[-0.015em] mt-0.5">
                      {activePreset.name}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleRerollSeed}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#F4F6F9] hover:bg-[#DCE8FD]/70 border border-black/[0.08] text-[12px] font-medium text-[#17191C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8]"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#3B6FE8]" aria-hidden="true" />
                    <span>Re-Roll Seed</span>
                  </button>
                </div>

                {/* Animated Depth-Contour / Bounding-Box Schematic */}
                <div className="mt-3.5 rounded-xl overflow-hidden border border-black/[0.06]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeLayer.id}-${seed}`}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.22, ease: EASE_CRISP }}
                    >
                      <LayerSchematicSvg
                        style={activeLayer.contourStyle}
                        seedHash={telemetry.checksumShort}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Live Telemetry Metrics */}
                <div className="mt-4 grid grid-cols-3 gap-3 pt-3.5 border-t border-black/[0.06]">
                  <div>
                    <p className="text-[11px] text-[#6B7280]">Sim-to-Real Gap</p>
                    <p
                      data-testid="hero-gap-value"
                      className="font-mono text-[14px] font-medium text-[#17191C] tabular-nums mt-0.5"
                    >
                      {telemetry.simToRealGap}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6B7280]">Physics Step</p>
                    <p
                      data-testid="hero-step-value"
                      className="font-mono text-[14px] font-medium text-[#17191C] tabular-nums mt-0.5"
                    >
                      {telemetry.physicsStepMs}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6B7280]">Seed</p>
                    <p
                      data-testid="hero-seed-value"
                      className="font-mono text-[14px] font-medium text-[#3B6FE8] tabular-nums mt-0.5"
                    >
                      {seed}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#555B65] tabular-nums">
                  <span>
                    {activeLayer.readoutLabel}: {activeLayer.readoutUnit}
                  </span>
                  <span>
                    Bodies: {telemetry.activeBodies} · {activePreset.friction}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Docked Strip: 3 Quick Scenario Presets */}
            <div className="relative z-20">
              <div
                role="group"
                aria-label="Simulation scenario presets"
                className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white/80 shadow-sm"
              >
                {SCENARIO_PRESETS.map((preset) => {
                  const isActive = preset.id === activePresetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectPreset(preset.id)}
                      className={`px-3 py-2 rounded-xl text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                        isActive
                          ? 'bg-[#1C1F24] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                          : 'bg-transparent text-[#374151] hover:bg-black/[0.04] hover:text-[#17191C]'
                      }`}
                    >
                      <span className="block text-[12px] font-medium truncate">
                        {preset.shortName}
                      </span>
                      <span
                        className={`block font-mono text-[10px] mt-0.5 tabular-nums ${
                          isActive ? 'text-[#93B8FA]' : 'text-[#6B7280]'
                        }`}
                      >
                        {preset.friction} · {preset.baseSeed}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
