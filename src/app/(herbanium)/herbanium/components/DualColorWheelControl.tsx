'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeftRight, Palette, RotateCcw, X } from 'lucide-react';
import {
  DEFAULT_DUAL_THEME,
  DualColorTheme,
  HERBARIUM_PRESETS,
  hexToRgb,
  HSV,
  hsvToRgb,
  hueSatToWheelPoint,
  rgbToHex,
  rgbToHsv,
  wheelPointToHueSat,
} from '../lib/herbarium/palette';

export interface DualColorWheelControlProps {
  theme: DualColorTheme;
  onChange: (next: DualColorTheme) => void;
}

type ActiveChannel = 'paper' | 'flora';

const WHEEL_SIZE = 180;
const WHEEL_RADIUS = WHEEL_SIZE / 2 - 4;

/**
 * Unobtrusive floating color-wheel toggle for customizing the dual-color
 * botanical photogram palette (Paper base pigment & Flora imprint highlight).
 */
export default function DualColorWheelControl({
  theme,
  onChange,
}: DualColorWheelControlProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [channel, setChannel] = useState<ActiveChannel>('paper');
  const wheelCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef(false);

  const activeHex = channel === 'paper' ? theme.paperHex : theme.floraHex;

  // Remember last non-achromatic hue per channel so dragging brightness/saturation to 0 never resets hue
  const [savedHue, setSavedHue] = useState<Record<ActiveChannel, number>>(() => ({
    paper: rgbToHsv(hexToRgb(theme.paperHex)).h,
    flora: rgbToHsv(hexToRgb(theme.floraHex)).h,
  }));

  const hsvState = useMemo<HSV>(() => {
    const parsed = rgbToHsv(hexToRgb(activeHex));
    return {
      h: parsed.s > 0.01 ? parsed.h : savedHue[channel],
      s: parsed.s,
      v: parsed.v,
    };
  }, [activeHex, channel, savedHue]);

  // Draw crisp circular Hue/Saturation wheel shaded by current brightness (v)
  useEffect(() => {
    if (!isOpen) return;
    const canvas = wheelCanvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pxSize = Math.round(WHEEL_SIZE * dpr);
    if (canvas.width !== pxSize || canvas.height !== pxSize) {
      canvas.width = pxSize;
      canvas.height = pxSize;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(pxSize, pxSize);
    const data = img.data;
    const half = pxSize * 0.5;
    const radiusPx = WHEEL_RADIUS * dpr;
    const vDisplay = Math.max(0.18, hsvState.v);

    for (let y = 0; y < pxSize; y++) {
      const dy = y - half;
      for (let x = 0; x < pxSize; x++) {
        const dx = x - half;
        const dist = Math.hypot(dx, dy);
        const idx = (y * pxSize + x) * 4;

        if (dist <= radiusPx + 1) {
          const { h, s } = wheelPointToHueSat(dx, dy, radiusPx);
          const [r, g, b] = hsvToRgb({ h, s, v: vDisplay });
          const edgeAlpha = dist > radiusPx - 1 ? Math.max(0, radiusPx + 1 - dist) * 0.5 : 1;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = Math.round(edgeAlpha * 255);
        } else {
          data[idx + 3] = 0;
        }
      }
    }

    ctx.putImageData(img, 0, 0);
  }, [isOpen, hsvState.v]);

  const emitColor = useCallback(
    (nextHsv: HSV) => {
      setSavedHue((prev) => ({ ...prev, [channel]: nextHsv.h }));
      const nextHex = rgbToHex(hsvToRgb(nextHsv));
      if (channel === 'paper') {
        onChange({ ...theme, paperHex: nextHex });
      } else {
        onChange({ ...theme, floraHex: nextHex });
      }
    },
    [channel, onChange, theme]
  );

  const pickFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = wheelCanvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dx = clientX - (rect.left + rect.width * 0.5);
      const dy = clientY - (rect.top + rect.height * 0.5);
      const radiusCss = (rect.width * WHEEL_RADIUS) / WHEEL_SIZE;
      const { h, s } = wheelPointToHueSat(dx, dy, radiusCss);
      emitColor({ h, s, v: hsvState.v });
    },
    [emitColor, hsvState.v]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    pickFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return;
    pickFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleBrightnessChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextV = Number(e.target.value) / 100;
    emitColor({ ...hsvState, v: nextV });
  };

  const handleSwap = () => {
    onChange({
      paperHex: theme.floraHex,
      floraHex: theme.paperHex,
    });
  };

  const handleReset = () => {
    onChange(DEFAULT_DUAL_THEME);
  };

  const isDefault =
    theme.paperHex.toUpperCase() === DEFAULT_DUAL_THEME.paperHex &&
    theme.floraHex.toUpperCase() === DEFAULT_DUAL_THEME.floraHex;

  const marker = useMemo(
    () => hueSatToWheelPoint(hsvState.h, hsvState.s, WHEEL_RADIUS),
    [hsvState.h, hsvState.s]
  );

  const fullBrightHex = useMemo(
    () => rgbToHex(hsvToRgb({ h: hsvState.h, s: hsvState.s, v: 1 })),
    [hsvState.h, hsvState.s]
  );

  // Close on Escape key for keyboard ergonomics
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <div className="fixed top-5 left-5 z-20 flex flex-col items-start gap-2.5">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close color picker' : 'Customize colors'}
        aria-expanded={isOpen}
        aria-controls="dual-color-wheel-panel"
        className="group relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#081624]/65 text-slate-100 shadow-lg backdrop-blur-md transition-colors duration-150 hover:border-white/35 hover:bg-[#0B1E30]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
      >
        {isOpen ? (
          <X className="h-4 w-4 text-slate-100" aria-hidden="true" />
        ) : (
          <Palette className="h-4 w-4 text-slate-100" aria-hidden="true" />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border border-white/60 shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${theme.paperHex} 50%, ${theme.floraHex} 50%)`,
          }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="dual-color-wheel-panel"
            aria-label="Dual-color palette customization"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-[272px] rounded-2xl border border-white/14 bg-[#081523]/88 p-4 text-slate-100 shadow-2xl backdrop-blur-xl"
          >
            {/* Channel selector + Swap */}
            <div className="flex items-center gap-2">
              <div
                role="tablist"
                aria-label="Color layer"
                className="grid flex-1 grid-cols-2 gap-1 rounded-xl bg-white/6 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={channel === 'paper'}
                  onClick={() => setChannel('paper')}
                  className={`flex h-8 cursor-pointer items-center justify-center gap-2 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    channel === 'paper'
                      ? 'bg-white/16 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 rounded-full border border-white/40"
                    style={{ backgroundColor: theme.paperHex }}
                  />
                  Paper
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={channel === 'flora'}
                  onClick={() => setChannel('flora')}
                  className={`flex h-8 cursor-pointer items-center justify-center gap-2 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    channel === 'flora'
                      ? 'bg-white/16 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 rounded-full border border-white/40"
                    style={{ backgroundColor: theme.floraHex }}
                  />
                  Flora
                </button>
              </div>

              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap paper and flora colors"
                title="Swap colors"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/6 text-slate-200 transition-colors duration-150 hover:bg-white/14 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Circular Color Wheel */}
            <div className="mt-4 flex justify-center">
              <div
                className="relative select-none"
                style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
              >
                <canvas
                  ref={wheelCanvasRef}
                  data-testid="color-wheel-canvas"
                  width={WHEEL_SIZE}
                  height={WHEEL_SIZE}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="block h-full w-full cursor-crosshair touch-none rounded-full"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.45)]"
                  style={{
                    left: WHEEL_SIZE * 0.5 + marker.dx,
                    top: WHEEL_SIZE * 0.5 + marker.dy,
                    backgroundColor: activeHex,
                  }}
                />
              </div>
            </div>

            {/* Brightness Slider */}
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <label htmlFor="herbarium-brightness-slider">Brightness</label>
                <span className="font-mono tabular-nums text-slate-200">
                  {Math.round(hsvState.v * 100)}%
                </span>
              </div>
              <input
                id="herbarium-brightness-slider"
                type="range"
                min={6}
                max={100}
                value={Math.round(hsvState.v * 100)}
                onChange={handleBrightnessChange}
                className="h-2.5 w-full cursor-pointer appearance-none rounded-full border border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                style={{
                  background: `linear-gradient(90deg, #05080C 0%, ${fullBrightHex} 100%)`,
                }}
              />
            </div>

            {/* Hex Readout + Reset */}
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-md border border-white/30"
                  style={{ backgroundColor: activeHex }}
                />
                <span
                  data-testid="active-color-hex"
                  className="font-mono tracking-wide text-slate-100 tabular-nums"
                >
                  {activeHex.toUpperCase()}
                </span>
              </div>

              <button
                type="button"
                onClick={handleReset}
                disabled={isDefault}
                className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            {/* Curated Darkroom Presets */}
            <div className="mt-3 border-t border-white/10 pt-3">
              <div className="grid grid-cols-5 gap-2">
                {HERBARIUM_PRESETS.map((preset) => {
                  const selected =
                    theme.paperHex.toUpperCase() === preset.paperHex.toUpperCase() &&
                    theme.floraHex.toUpperCase() === preset.floraHex.toUpperCase();
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onChange({
                          paperHex: preset.paperHex,
                          floraHex: preset.floraHex,
                        })
                      }
                      aria-label={`Apply ${preset.name} palette`}
                      title={preset.name}
                      className={`group flex flex-col items-center gap-1 rounded-lg py-1 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                        selected ? 'bg-white/12' : 'hover:bg-white/8'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-6 w-6 rounded-full border transition-transform duration-150 group-hover:scale-105 ${
                          selected ? 'border-white ring-2 ring-white/40' : 'border-white/30'
                        }`}
                        style={{
                          background: `linear-gradient(135deg, ${preset.paperHex} 50%, ${preset.floraHex} 50%)`,
                        }}
                      />
                      <span className="text-[10px] leading-none text-slate-300">
                        {preset.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
