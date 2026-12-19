'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SlidersHorizontal,
  X,
  RotateCcw,
  FastForward,
  Play,
  Pause,
  Wind,
  Compass,
} from 'lucide-react';
import { AtmospherePresetId, PRESET_META } from '../utils/palette';

export interface ControlsDockProps {
  expanded: boolean;
  onToggleExpanded: () => void;
  revealProgress: number;
  stageLabel: string;
  fps: number;
  paused: boolean;
  onTogglePaused: () => void;
  onReplayIntro: () => void;
  onSkipToLoop: () => void;
  onScrubReveal: (value: number) => void;
  onScrubEnd: () => void;
  windStrength: number;
  onWindStrengthChange: (value: number) => void;
  preset: AtmospherePresetId;
  onPresetChange: (preset: AtmospherePresetId) => void;
  parallaxEnabled: boolean;
  onToggleParallax: () => void;
  scrollOverride: number | null;
  onScrollOverrideChange: (value: number | null) => void;
  onResetAll: () => void;
}

const PRESET_ORDER: AtmospherePresetId[] = ['morning', 'noon', 'dusk'];

export default function ControlsDock({
  expanded,
  onToggleExpanded,
  revealProgress,
  stageLabel,
  fps,
  paused,
  onTogglePaused,
  onReplayIntro,
  onSkipToLoop,
  onScrubReveal,
  onScrubEnd,
  windStrength,
  onWindStrengthChange,
  preset,
  onPresetChange,
  parallaxEnabled,
  onToggleParallax,
  scrollOverride,
  onScrollOverrideChange,
  onResetAll,
}: ControlsDockProps) {
  const revealPercent = Math.round(revealProgress * 100);
  const scrollDisplay = scrollOverride === null ? 0 : Math.round(scrollOverride * 100);

  return (
    <aside
      aria-label="Illustration controls"
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end"
    >
      <AnimatePresence mode="wait" initial={false}>
        {expanded ? (
          <motion.div
            key="controls-panel"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-72 rounded-2xl bg-[#FAF4E8]/95 border border-[#241E20]/15 text-[#241E20] shadow-[0_12px_32px_rgba(36,30,32,0.16)] p-4 flex flex-col gap-3.5"
          >
            {/* Header row */}
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#241E20]/10">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-semibold tracking-wide text-[#241E20] whitespace-nowrap">
                  Controls
                </span>
                <span aria-hidden="true" className="text-[#241E20]/30 text-xs">
                  ·
                </span>
                <span
                  data-testid="hud-fps"
                  className="font-mono text-[11px] tabular-nums text-[#241E20]/70 whitespace-nowrap"
                >
                  {fps} FPS
                </span>
              </div>
              <button
                type="button"
                onClick={onToggleExpanded}
                aria-label="Close controls"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#241E20]/70 hover:text-[#241E20] hover:bg-[#241E20]/8 transition-colors focus-visible:outline-2 focus-visible:outline-[#CA5A38]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 1. Intro Controls */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="intro-scrubber"
                  className="font-medium text-[#241E20]/85"
                >
                  {stageLabel}
                </label>
                <span className="font-mono text-[11px] tabular-nums text-[#241E20]/65">
                  {revealPercent}%
                </span>
              </div>
              <input
                id="intro-scrubber"
                type="range"
                min={0}
                max={1}
                step={0.005}
                value={revealProgress}
                onChange={(e) => onScrubReveal(parseFloat(e.target.value))}
                onPointerUp={onScrubEnd}
                onKeyUp={onScrubEnd}
                aria-label="Intro reveal scrubber"
                className="windward-slider"
              />
              <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#241E20]/6 hover:bg-[#241E20]/12 text-[#241E20] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#CA5A38]"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span>Replay Intro</span>
                </button>
                <button
                  type="button"
                  onClick={onSkipToLoop}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#241E20]/6 hover:bg-[#241E20]/12 text-[#241E20] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#CA5A38]"
                >
                  <FastForward className="w-3.5 h-3.5 shrink-0" />
                  <span>Skip to Loop</span>
                </button>
              </div>
            </div>

            <div className="h-px bg-[#241E20]/10" />

            {/* 2. Living Loop Controls */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="wind-strength-slider"
                  className="flex items-center gap-1.5 text-xs font-medium text-[#241E20]/85"
                >
                  <Wind className="w-3.5 h-3.5 text-[#CA5A38]" />
                  <span>Wind Strength</span>
                </label>
                <span className="font-mono text-[11px] tabular-nums text-[#241E20]/70">
                  {windStrength.toFixed(1)}x
                </span>
              </div>
              <input
                id="wind-strength-slider"
                type="range"
                min={0.2}
                max={2.0}
                step={0.1}
                value={windStrength}
                onChange={(e) => onWindStrengthChange(parseFloat(e.target.value))}
                aria-label="Wind strength"
                className="windward-slider"
              />
              <div className="flex items-center justify-between text-[11px] text-[#241E20]/55">
                <span>Calm Breeze</span>
                <span>Brisk Gale</span>
              </div>
              <button
                type="button"
                onClick={onTogglePaused}
                className={`mt-0.5 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#CA5A38] ${
                  paused
                    ? 'bg-[#CA5A38] text-[#FAF4E8] hover:bg-[#B84927]'
                    : 'bg-[#241E20]/8 text-[#241E20] hover:bg-[#241E20]/14'
                }`}
              >
                {paused ? (
                  <>
                    <Play className="w-3.5 h-3.5 shrink-0" />
                    <span>Resume Motion</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 shrink-0" />
                    <span>Pause Motion</span>
                  </>
                )}
              </button>
            </div>

            <div className="h-px bg-[#241E20]/10" />

            {/* 3. Atmosphere Preset Switcher */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#241E20]/85">
                Atmosphere
              </span>
              <div
                role="radiogroup"
                aria-label="Atmosphere preset"
                className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#241E20]/7"
              >
                {PRESET_ORDER.map((id) => {
                  const meta = PRESET_META[id];
                  const active = preset === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onPresetChange(id)}
                      className={`px-2 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#CA5A38] ${
                        active
                          ? 'bg-[#FAF4E8] text-[#241E20] shadow-xs'
                          : 'text-[#241E20]/70 hover:text-[#241E20]'
                      }`}
                    >
                      {meta.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-[#241E20]/10" />

            {/* 4. Depth & Reset */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="scroll-depth-slider"
                  className="text-xs font-medium text-[#241E20]/85"
                >
                  Scroll Depth
                </label>
                <span className="font-mono text-[11px] tabular-nums text-[#241E20]/65">
                  {scrollOverride === null ? 'Auto' : `${scrollDisplay}%`}
                </span>
              </div>
              <input
                id="scroll-depth-slider"
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={scrollOverride ?? 0}
                onChange={(e) => onScrollOverrideChange(parseFloat(e.target.value))}
                aria-label="Scroll depth override"
                className="windward-slider"
              />

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  role="switch"
                  aria-checked={parallaxEnabled}
                  onClick={onToggleParallax}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#CA5A38] ${
                    parallaxEnabled
                      ? 'bg-[#241E20]/10 text-[#241E20]'
                      : 'bg-[#241E20]/4 text-[#241E20]/55'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5 shrink-0" />
                  <span>Parallax {parallaxEnabled ? 'On' : 'Off'}</span>
                </button>
                <button
                  type="button"
                  onClick={onResetAll}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#241E20]/80 hover:text-[#241E20] hover:bg-[#241E20]/8 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#CA5A38]"
                >
                  Reset
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="controls-pill"
            type="button"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={onToggleExpanded}
            aria-expanded={false}
            aria-label="Open controls"
            className="flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-full bg-[#FAF4E8]/92 hover:bg-[#FAF4E8] border border-[#241E20]/15 text-[#241E20] text-xs font-medium shadow-[0_4px_16px_rgba(36,30,32,0.12)] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#CA5A38]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#CA5A38] shrink-0" />
            <span>Controls</span>
          </motion.button>
        )}
      </AnimatePresence>
    </aside>
  );
}
