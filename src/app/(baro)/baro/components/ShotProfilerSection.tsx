'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  computeExtractionProfile,
  ROAST_PRESETS,
  RoastProfileId,
} from '../lib/extraction';
import { MagneticButton } from './MagneticButton';

interface ShotProfilerSectionProps {
  onApplyProfile: (summary: string) => void;
}

const ROAST_ORDER: RoastProfileId[] = ['light', 'medium', 'dark'];

export function ShotProfilerSection({ onApplyProfile }: ShotProfilerSectionProps) {
  const [roast, setRoast] = useState<RoastProfileId>('medium');
  const [tempC, setTempC] = useState<number>(ROAST_PRESETS.medium.recommendedTempC);
  const [preInfusionSec, setPreInfusionSec] = useState<number>(
    ROAST_PRESETS.medium.recommendedPreInfusionSec
  );
  const [grindMicrons, setGrindMicrons] = useState<number>(
    ROAST_PRESETS.medium.recommendedGrindMicrons
  );
  const [replaySeed, setReplaySeed] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const inViewRef = useRef<boolean>(false);

  const profile = useMemo(
    () =>
      computeExtractionProfile({
        roast,
        tempC,
        preInfusionSec,
        grindMicrons,
      }),
    [roast, tempC, preInfusionSec, grindMicrons]
  );

  const handleSelectRoast = (nextRoast: RoastProfileId) => {
    const preset = ROAST_PRESETS[nextRoast];
    setRoast(nextRoast);
    setTempC(preset.recommendedTempC);
    setPreInfusionSec(preset.recommendedPreInfusionSec);
    setGrindMicrons(preset.recommendedGrindMicrons);
    setReplaySeed((s) => s + 1);
  };

  // High-DPI live HTML5 <canvas> renderer for pressure/flow curve + bottomless portafilter crema pour
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;
    let startTime = performance.now();
    const cycleMs = 4600;

    const drawFrame = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const W = rect.width;
      const H = rect.height;

      // Progress across shot simulation (0 -> 1, settles gently then loops)
      const elapsed = now - startTime;
      let progress = 1;
      if (!prefersReduced) {
        const phase = (elapsed % (cycleMs + 1800)) / cycleMs;
        progress = Math.min(1, Math.max(0.05, phase));
      }

      // Background linen paper bench
      ctx.fillStyle = '#FAF6EE';
      ctx.fillRect(0, 0, W, H);

      const compact = W < 540;
      const dividerX = compact ? W : Math.round(W * 0.67);

      // --- LEFT: Dual-axis Pressure (bar) & Flow (mL/s) Telemetry Graph ---
      const padL = 42;
      const padR = compact ? 38 : 26;
      const padT = 30;
      const padB = 34;
      const plotW = Math.max(120, dividerX - padL - padR);
      const plotH = Math.max(100, H - padT - padB);

      // Subtle horizontal grid lines (0, 3, 6, 9 bar)
      ctx.strokeStyle = 'rgba(23, 18, 14, 0.09)';
      ctx.lineWidth = 1;
      ctx.font = '10px "Fragment Mono", ui-monospace, monospace';
      ctx.fillStyle = '#665B53';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';

      const yTicks = [0, 3, 6, 9, 10];
      for (const barVal of yTicks) {
        const y = padT + plotH - (barVal / 10) * plotH;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();

        if (barVal % 3 === 0) {
          ctx.fillText(`${barVal}b`, padL - 8, y);
        }
      }

      // Highlighted 9.0 bar calibration line
      const y9 = padT + plotH - (9 / 10) * plotH;
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(185, 131, 50, 0.55)';
      ctx.beginPath();
      ctx.moveTo(padL, y9);
      ctx.lineTo(padL + plotW, y9);
      ctx.stroke();
      ctx.restore();

      // Pre-infusion soak shaded zone
      if (preInfusionSec > 0) {
        const soakW = (preInfusionSec / profile.shotTimeSec) * plotW;
        ctx.fillStyle = 'rgba(185, 131, 50, 0.09)';
        ctx.fillRect(padL, padT, soakW, plotH);
        ctx.fillStyle = '#8F6220';
        ctx.textAlign = 'left';
        ctx.fillText(`SOAK ${preInfusionSec}s`, padL + 6, padT + 11);
      }

      // X-axis time ticks
      ctx.fillStyle = '#665B53';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const maxT = profile.shotTimeSec;
      for (const frac of [0, 0.25, 0.5, 0.75, 1]) {
        const x = padL + frac * plotW;
        ctx.fillText(`${(frac * maxT).toFixed(0)}s`, x, padT + plotH + 10);
      }

      // Legend at top of graph
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#B98332';
      ctx.fillRect(padL, 12, 12, 2.5);
      ctx.fillStyle = '#171110';
      ctx.fillText('PRESSURE (BAR)', padL + 17, 13);

      ctx.fillStyle = '#2A5E4B';
      ctx.fillRect(padL + 126, 12, 12, 2.5);
      ctx.fillStyle = '#171110';
      ctx.fillText('FLOW (mL/s)', padL + 143, 13);

      const curve = profile.curve;
      const visibleCount = Math.max(2, Math.floor(curve.length * progress));

      // Draw Flow Curve (Artisan Sage)
      ctx.beginPath();
      for (let i = 0; i < visibleCount; i++) {
        const pt = curve[i];
        const x = padL + (pt.timeSec / maxT) * plotW;
        const y = padT + plotH - (Math.min(4.0, pt.flowMlS) / 4.0) * plotH;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#2A5E4B';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Draw Pressure Area Fill + Curve (Burnished Brass)
      ctx.beginPath();
      for (let i = 0; i < visibleCount; i++) {
        const pt = curve[i];
        const x = padL + (pt.timeSec / maxT) * plotW;
        const y = padT + plotH - (pt.pressureBar / 10) * plotH;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#B98332';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Subtle translucent brass area beneath pressure line
      const lastPt = curve[visibleCount - 1];
      const lastX = padL + (lastPt.timeSec / maxT) * plotW;
      const lastY = padT + plotH - (lastPt.pressureBar / 10) * plotH;
      ctx.lineTo(lastX, padT + plotH);
      ctx.lineTo(padL, padT + plotH);
      ctx.closePath();
      const areaGrad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
      areaGrad.addColorStop(0, 'rgba(185, 131, 50, 0.22)');
      areaGrad.addColorStop(1, 'rgba(185, 131, 50, 0.0)');
      ctx.fillStyle = areaGrad;
      ctx.fillRect(0, 0, 0, 0);
      ctx.fill();

      // Active sweeping telemetry playhead dot
      ctx.beginPath();
      ctx.arc(lastX, lastY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#B98332';
      ctx.fill();
      ctx.strokeStyle = '#FAF6EE';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Live readout tag at top-right of plot
      ctx.textAlign = 'right';
      ctx.fillStyle = '#171110';
      ctx.fillText(
        `${lastPt.pressureBar.toFixed(1)} BAR · ${lastPt.flowMlS.toFixed(1)} mL/s`,
        padL + plotW,
        13
      );

      // --- RIGHT: Naked Bottomless Portafilter + Tiger-Striped Crema Glass ---
      if (!compact) {
        ctx.strokeStyle = 'rgba(23, 18, 14, 0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(dividerX, 16);
        ctx.lineTo(dividerX, H - 16);
        ctx.stroke();

        const cx = dividerX + (W - dividerX) * 0.5;
        const pfY = 46;

        // Label
        ctx.fillStyle = '#665B53';
        ctx.textAlign = 'center';
        ctx.fillText('58MM BOTTOMLESS POUR', cx, 18);

        // Saturated brass grouphead collar
        ctx.fillStyle = '#B98332';
        ctx.fillRect(cx - 46, pfY - 12, 92, 12);
        // Stainless naked portafilter ring
        ctx.fillStyle = '#2C2624';
        ctx.fillRect(cx - 42, pfY, 84, 15);
        // Exposed IMS precision basket bottom
        ctx.fillStyle = '#8A847D';
        ctx.fillRect(cx - 34, pfY + 15, 68, 7);

        // Glass coordinates
        const glassTop = H - 118;
        const glassBottom = H - 30;
        const glassH = glassBottom - glassTop;
        const glassTopW = 66;
        const glassBotW = 50;

        // Viscous espresso stream pouring from basket into glass
        const flowNorm = Math.min(1, lastPt.flowMlS / 2.2);
        const isFlowing = progress > (preInfusionSec / maxT) * 0.65 && progress < 0.98;
        const fillRatio = Math.max(
          0,
          Math.min(0.84, ((progress - 0.1) / 0.88) * 0.82)
        );
        const liquidY = glassBottom - 6 - fillRatio * (glassH - 12);

        if (isFlowing) {
          // Honey-cone convergence under bottomless basket
          const coneGrad = ctx.createLinearGradient(cx, pfY + 22, cx, liquidY);
          coneGrad.addColorStop(0, '#592813');
          coneGrad.addColorStop(0.42, '#A86724');
          coneGrad.addColorStop(0.75, '#C88934');
          coneGrad.addColorStop(1, '#783B18');

          const streamHalfW = 2.2 + flowNorm * 3.2;
          const wobble = Math.sin(now * 0.012) * 1.1;

          ctx.beginPath();
          ctx.moveTo(cx - 22, pfY + 22);
          ctx.quadraticCurveTo(cx - streamHalfW * 2, pfY + 46, cx - streamHalfW + wobble, liquidY);
          ctx.lineTo(cx + streamHalfW + wobble, liquidY);
          ctx.quadraticCurveTo(cx + streamHalfW * 2, pfY + 46, cx + 22, pfY + 22);
          ctx.closePath();
          ctx.fillStyle = coneGrad;
          ctx.fill();

          // Tiger-striping dark roast highlights inside stream
          ctx.strokeStyle = 'rgba(44, 14, 22, 0.42)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(cx - 1.2 + wobble * 0.5, pfY + 34);
          ctx.lineTo(cx + 0.8 + wobble, liquidY);
          ctx.stroke();
        }

        // Ribbed borosilicate demitasse glass liquid fill
        if (fillRatio > 0.01) {
          const topFrac = (glassBottom - liquidY) / glassH;
          const liqHalfW = (glassBotW + (glassTopW - glassBotW) * topFrac) * 0.5 - 3;
          const botHalfW = glassBotW * 0.5 - 3;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx - liqHalfW, liquidY);
          ctx.lineTo(cx + liqHalfW, liquidY);
          ctx.lineTo(cx + botHalfW, glassBottom - 5);
          ctx.lineTo(cx - botHalfW, glassBottom - 5);
          ctx.closePath();

          // Espresso body gradient (deep oxblood espresso base -> caramelized hazelnut -> golden crema crown)
          const cremaStop = Math.max(0.18, Math.min(0.42, profile.cremaRichness * 0.36));
          const cupGrad = ctx.createLinearGradient(0, liquidY, 0, glassBottom - 5);
          cupGrad.addColorStop(0, '#D49B46');
          cupGrad.addColorStop(cremaStop * 0.65, '#B97828');
          cupGrad.addColorStop(cremaStop, '#5D2614');
          cupGrad.addColorStop(1, '#1E0D0C');
          ctx.fillStyle = cupGrad;
          ctx.fill();
          ctx.restore();
        }

        // Glass outline & subtle vertical borosilicate ribs
        ctx.strokeStyle = 'rgba(23, 18, 14, 0.36)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx - glassTopW / 2, glassTop);
        ctx.lineTo(cx - glassBotW / 2, glassBottom);
        ctx.lineTo(cx + glassBotW / 2, glassBottom);
        ctx.lineTo(cx + glassTopW / 2, glassTop);
        ctx.stroke();

        // Rim ellipse
        ctx.beginPath();
        ctx.ellipse(cx, glassTop, glassTopW / 2, 4, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Vertical ribs inside glass
        ctx.strokeStyle = 'rgba(250, 246, 238, 0.28)';
        ctx.lineWidth = 1;
        for (const ribOffset of [-16, -6, 6, 16]) {
          ctx.beginPath();
          ctx.moveTo(cx + ribOffset, glassTop + 8);
          ctx.lineTo(cx + ribOffset * 0.8, glassBottom - 8);
          ctx.stroke();
        }

        // Live gram yield beneath glass
        const currentGrams = (profile.yieldGrams * Math.max(0, (progress - 0.1) / 0.9)).toFixed(1);
        ctx.fillStyle = '#171110';
        ctx.textAlign = 'center';
        ctx.fillText(
          `${prefersReduced ? profile.yieldGrams.toFixed(1) : currentGrams} g YIELD`,
          cx,
          H - 12
        );
      }

      ctx.restore();

      if (!prefersReduced && inViewRef.current) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          startTime = performance.now();
          if (rafId === null) {
            rafId = requestAnimationFrame(drawFrame);
          }
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(section);
    // Draw immediate initial frame so canvas is never blank
    drawFrame(performance.now());

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [profile, preInfusionSec, replaySeed]);

  const activeRoastIdx = ROAST_ORDER.indexOf(roast);
  const statusColor =
    profile.status === 'Dialed In'
      ? 'text-[#2A5E4B]'
      : profile.status === 'Under-Extracted'
        ? 'text-[#B98332]'
        : 'text-[#C23B2B]';

  const handleApplyAndScroll = () => {
    const summary = `${ROAST_PRESETS[roast].label} · ${tempC.toFixed(1)} °C · ${preInfusionSec}s soak`;
    onApplyProfile(summary);
    const el = document.getElementById('configure');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="shot-profiler"
      ref={sectionRef}
      className="relative bg-limestone-grain text-[#171110] py-20 sm:py-28 lg:py-32 border-b border-[#171110]/12"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#171110]/12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.1em] text-[#665B53] mb-3">
              01 · LIVE SHOT PROFILER &amp; EXTRACTION SIMULATOR
            </p>
            <h2
              data-reveal="mask-rise"
              className="vel-title font-display text-[#171110] tracking-[-0.02em] leading-[1.02] text-balance"
              style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.6rem)' }}
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  See how pressure, temperature, and grind
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line italic" style={{ '--i': 1 } as React.CSSProperties}>
                  shape every gram in the cup.
                </span>
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#665B53] max-w-md leading-relaxed">
            Scrub Model 01&apos;s PID brew boiler, pre-infusion soak, and flat-burr grind setting
            to preview real-time rotary pressure and flow telemetry before your first morning pull.
          </p>
        </div>

        {/* Main Interactive Bench Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Precision Tactile Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-7">
              {/* Roast Profile Segmented Control */}
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-xs font-mono tracking-[0.06em] text-[#665B53]">
                    ROAST PROFILE
                  </span>
                  <span className="text-xs text-[#665B53]">
                    {ROAST_PRESETS[roast].originSample}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Roast profile presets"
                  className="relative grid grid-cols-3 bg-[#ECE6DA] p-1 border border-[#171110]/10"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-1 bottom-1 left-1 w-[calc(33.333%-3px)] bg-[#FAF6EE] border border-[#171110]/12 transition-transform duration-300 ease-out"
                    style={{
                      transform: `translate3d(${activeRoastIdx * 100}%, 0, 0)`,
                    }}
                  />
                  {ROAST_ORDER.map((id) => {
                    const selected = roast === id;
                    return (
                      <button
                        key={id}
                        role="tab"
                        type="button"
                        aria-selected={selected}
                        onClick={() => handleSelectRoast(id)}
                        className={`relative z-10 py-2.5 px-2 text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors min-h-[40px] ${
                          selected ? 'text-[#171110]' : 'text-[#665B53] hover:text-[#171110]'
                        }`}
                      >
                        {ROAST_PRESETS[id].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* PID Brew Boiler Temperature Slider */}
              <div className="pt-5 border-t border-[#171110]/10">
                <div className="flex items-baseline justify-between mb-3">
                  <label
                    htmlFor="brew-temp-slider"
                    className="text-sm font-medium text-[#171110]"
                  >
                    PID Brew Boiler Temperature
                  </label>
                  <span className="font-mono text-sm tabular-nums text-[#171110]">
                    {tempC.toFixed(1)} °C
                  </span>
                </div>
                <input
                  id="brew-temp-slider"
                  type="range"
                  min={88.0}
                  max={96.0}
                  step={0.5}
                  value={tempC}
                  onChange={(e) => setTempC(parseFloat(e.target.value))}
                  className="baro-slider"
                />
                <div className="flex justify-between mt-2 font-mono text-[11px] text-[#665B53] tabular-nums">
                  <span>88.0 °C · Chocolate</span>
                  <span>93.0 °C · Balanced</span>
                  <span>96.0 °C · Floral</span>
                </div>
              </div>

              {/* Pre-Infusion Soak Slider */}
              <div className="pt-5 border-t border-[#171110]/10">
                <div className="flex items-baseline justify-between mb-3">
                  <label
                    htmlFor="pre-infusion-slider"
                    className="text-sm font-medium text-[#171110]"
                  >
                    Soft Pre-Infusion Soak (2.2 bar)
                  </label>
                  <span className="font-mono text-sm tabular-nums text-[#171110]">
                    {preInfusionSec} s
                  </span>
                </div>
                <input
                  id="pre-infusion-slider"
                  type="range"
                  min={0}
                  max={8}
                  step={1}
                  value={preInfusionSec}
                  onChange={(e) => setPreInfusionSec(parseInt(e.target.value, 10))}
                  className="baro-slider"
                />
                <div className="flex justify-between mt-2 font-mono text-[11px] text-[#665B53] tabular-nums">
                  <span>0 s · Direct 9 Bar</span>
                  <span>4 s · Standard</span>
                  <span>8 s · Nordic Bloom</span>
                </div>
              </div>

              {/* Burr Grind Setting Slider */}
              <div className="pt-5 border-t border-[#171110]/10">
                <div className="flex items-baseline justify-between mb-3">
                  <label
                    htmlFor="grind-size-slider"
                    className="text-sm font-medium text-[#171110]"
                  >
                    64mm Flat-Burr Grind Setting
                  </label>
                  <span className="font-mono text-sm tabular-nums text-[#171110]">
                    {grindMicrons} µm
                  </span>
                </div>
                <input
                  id="grind-size-slider"
                  type="range"
                  min={180}
                  max={340}
                  step={10}
                  value={grindMicrons}
                  onChange={(e) => setGrindMicrons(parseInt(e.target.value, 10))}
                  className="baro-slider"
                />
                <div className="flex justify-between mt-2 font-mono text-[11px] text-[#665B53] tabular-nums">
                  <span>180 µm · Fine</span>
                  <span>250 µm · Espresso</span>
                  <span>340 µm · Coarse</span>
                </div>
              </div>
            </div>

            {/* Apply Profile Action */}
            <div className="pt-6 border-t border-[#171110]/12 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#665B53]">
                Extraction Diagnosis:{' '}
                <span className={`font-mono font-semibold ${statusColor}`}>
                  {profile.status}
                </span>
              </div>

              <MagneticButton
                variant="oxblood"
                onClick={handleApplyAndScroll}
                hoverLabel={
                  <>
                    <span>Carry Recipe to Configurator</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </>
                }
              >
                <span>
                  {profile.status === 'Dialed In'
                    ? 'Dialed In — Configure Model 01'
                    : 'Apply Profile & Configure'}
                </span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Live Telemetry Canvas + 4 Tabular Metrics */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div
              data-reveal="clip-wipe"
              className="border border-[#171110]/14 bg-[#FAF6EE] flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#171110]/10 text-xs font-mono text-[#665B53]">
                <span>LIVE EXTRACTION TELEMETRY · 18.0 g DOSE</span>
                <button
                  type="button"
                  onClick={() => setReplaySeed((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 text-[#171110] hover:text-[#B98332] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                  <span>Replay Pull</span>
                </button>
              </div>

              <div className="relative w-full h-[290px] sm:h-[330px]">
                <canvas
                  ref={canvasRef}
                  data-testid="shot-profiler-canvas"
                  data-shot-time={profile.shotTimeSec}
                  data-status={profile.status}
                  aria-label={`Live pressure and flow telemetry curve showing ${profile.shotTimeSec} second shot at ${profile.peakBar} bar yielding ${profile.yieldGrams} grams`}
                  className="block w-full h-full"
                />
              </div>
            </div>

            {/* 4 Tabular Metric Readout Tiles */}
            <div
              aria-live="polite"
              className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#171110]/12 bg-[#FAF6EE]"
            >
              <div className="p-4 border-r border-b border-[#171110]/12">
                <p className="font-mono text-[11px] text-[#665B53] mb-1">SHOT TIME</p>
                <p className="font-mono text-xl sm:text-2xl text-[#171110] tabular-nums">
                  {profile.shotTimeSec.toFixed(1)} s
                </p>
              </div>
              <div className="p-4 border-r border-b border-[#171110]/12">
                <p className="font-mono text-[11px] text-[#665B53] mb-1">TARGET YIELD</p>
                <p className="font-mono text-xl sm:text-2xl text-[#171110] tabular-nums whitespace-nowrap">
                  {profile.yieldGrams.toFixed(1)} g
                </p>
                <p className="font-mono text-[11px] text-[#665B53] tabular-nums mt-0.5">
                  Ratio {profile.ratioLabel.split(' · ')[0]}
                </p>
              </div>
              <div className="p-4 border-r border-b border-[#171110]/12">
                <p className="font-mono text-[11px] text-[#665B53] mb-1">PEAK PRESSURE</p>
                <p className="font-mono text-xl sm:text-2xl text-[#B98332] tabular-nums">
                  {profile.peakBar.toFixed(1)} BAR
                </p>
              </div>
              <div className="p-4 border-r border-b border-[#171110]/12">
                <p className="font-mono text-[11px] text-[#665B53] mb-1">CUP PROFILE</p>
                <p className="text-xs sm:text-sm font-medium text-[#171110] leading-snug">
                  {profile.flavorProfile}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
