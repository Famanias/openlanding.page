'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Droplets } from 'lucide-react';
import {
  BASE_ASSEMBLIES,
  calculateRunoffMetrics,
  type BaseAssemblyId,
} from '../lib/hydrology';

const ASSEMBLY_ORDER: BaseAssemblyId[] = [
  'clay-sod',
  'open-57-bluestone',
  'permeable-french-drain',
];

const SHORT_DEPTHS: Record<BaseAssemblyId, string> = {
  'clay-sod': '0" base',
  'open-57-bluestone': '8" #57',
  'permeable-french-drain': '10" #57 + pipe',
};

interface RainDrop {
  x: number;
  y: number;
  vy: number;
  length: number;
  stage: 'air' | 'stone' | 'pipe';
}

export function RunoffLabSection() {
  const [assembly, setAssembly] = useState<BaseAssemblyId>('open-57-bluestone');
  const [rainfallInHr, setRainfallInHr] = useState<number>(2.5);
  const [gradePitchPct, setGradePitchPct] = useState<number>(2.4);

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isVisibleRef = useRef<boolean>(false);

  const metrics = useMemo(
    () => calculateRunoffMetrics(assembly, rainfallInHr, gradePitchPct),
    [assembly, rainfallInHr, gradePitchPct]
  );

  const simStateRef = useRef({ assembly, rainfallInHr, gradePitchPct, metrics });
  useEffect(() => {
    simStateRef.current = { assembly, rainfallInHr, gradePitchPct, metrics };
  }, [assembly, rainfallInHr, gradePitchPct, metrics]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const stones: { x: number; y: number; r: number; shade: string }[] = [];
    for (let i = 0; i < 165; i++) {
      const col = i % 22;
      const row = Math.floor(i / 22);
      const jitterX = Math.sin(i * 19.3) * 8;
      const jitterY = Math.cos(i * 11.7) * 5;
      stones.push({
        x: 76 + col * 24 + jitterX,
        y: 162 + row * 12.5 + jitterY,
        r: 4.5 + (i % 3) * 1.4,
        shade: i % 3 === 0 ? '#6E7478' : i % 3 === 1 ? '#575D60' : '#858B8E',
      });
    }

    const drops: RainDrop[] = Array.from({ length: 72 }, (_, idx) => ({
      x: 78 + ((idx * 37) % 490),
      y: (idx * 17) % 140,
      vy: 2.6 + (idx % 4) * 0.65,
      length: 9 + (idx % 3) * 4,
      stage: 'air',
    }));

    const drawFrame = (animate: boolean, timeMs: number) => {
      const W = 600;
      const H = 320;
      const { assembly: curAssembly, rainfallInHr: rain, gradePitchPct: pitch, metrics: cur } =
        simStateRef.current;

      ctx.clearRect(0, 0, W, H);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, 150);
      skyGrad.addColorStop(0, '#161C18');
      skyGrad.addColorStop(1, '#222A25');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, 150);

      const surfaceLeftY = 128;
      const slopeDrop = pitch * 11.5;
      const surfaceRightY = surfaceLeftY + slopeDrop;
      const getSurfaceY = (x: number) => {
        const t = Math.max(0, Math.min(1, (x - 68) / (W - 68)));
        return surfaceLeftY + (surfaceRightY - surfaceLeftY) * t;
      };

      ctx.fillStyle = '#5E3829';
      ctx.beginPath();
      ctx.moveTo(68, surfaceLeftY);
      ctx.lineTo(W, surfaceRightY);
      ctx.lineTo(W, H);
      ctx.lineTo(68, H);
      ctx.closePath();
      ctx.fill();

      if (curAssembly === 'clay-sod') {
        ctx.fillStyle = '#384D35';
        ctx.beginPath();
        ctx.moveTo(68, surfaceLeftY);
        ctx.lineTo(W, surfaceRightY);
        ctx.lineTo(W, surfaceRightY + 14);
        ctx.lineTo(68, surfaceLeftY + 14);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(28, 16, 12, 0.28)';
        ctx.lineWidth = 1;
        for (let y = 165; y < H; y += 16) {
          ctx.beginPath();
          ctx.moveTo(72, y);
          ctx.lineTo(W - 8, y + slopeDrop * 0.4);
          ctx.stroke();
        }
      } else {
        const baseThickness = curAssembly === 'permeable-french-drain' ? 114 : 94;

        ctx.fillStyle = '#252B28';
        ctx.beginPath();
        ctx.moveTo(68, surfaceLeftY + 16);
        ctx.lineTo(W, surfaceRightY + 16);
        ctx.lineTo(W, surfaceRightY + 16 + baseThickness);
        ctx.lineTo(68, surfaceLeftY + 16 + baseThickness);
        ctx.closePath();
        ctx.fill();

        const wtFillH = (cur.waterTablePct / 100) * (baseThickness - 14);
        const wtTopLeft = surfaceLeftY + 16 + baseThickness - wtFillH;
        const wtTopRight = surfaceRightY + 16 + baseThickness - wtFillH;
        ctx.fillStyle = 'rgba(59, 110, 140, 0.58)';
        ctx.beginPath();
        ctx.moveTo(68, wtTopLeft);
        ctx.lineTo(W, wtTopRight);
        ctx.lineTo(W, surfaceRightY + 16 + baseThickness);
        ctx.lineTo(68, surfaceLeftY + 16 + baseThickness);
        ctx.closePath();
        ctx.fill();

        for (const st of stones) {
          const sy = getSurfaceY(st.x);
          if (st.y > sy + 20 && st.y < sy + 12 + baseThickness) {
            ctx.fillStyle = st.shade;
            ctx.beginPath();
            ctx.moveTo(st.x - st.r, st.y);
            ctx.lineTo(st.x - st.r * 0.3, st.y - st.r * 0.85);
            ctx.lineTo(st.x + st.r * 0.9, st.y - st.r * 0.45);
            ctx.lineTo(st.x + st.r * 0.7, st.y + st.r * 0.75);
            ctx.lineTo(st.x - st.r * 0.5, st.y + st.r * 0.8);
            ctx.closePath();
            ctx.fill();
          }
        }

        ctx.strokeStyle = '#E6E4DC';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(68, surfaceLeftY + 16 + baseThickness);
        ctx.lineTo(W, surfaceRightY + 16 + baseThickness);
        ctx.stroke();
        ctx.setLineDash([]);

        const slabCount = curAssembly === 'permeable-french-drain' ? 11 : 6;
        const slabSpan = (W - 76) / slabCount;
        for (let i = 0; i < slabCount; i++) {
          const sx1 = 72 + i * slabSpan;
          const sx2 = sx1 + slabSpan - (curAssembly === 'permeable-french-drain' ? 5 : 4);
          const y1 = getSurfaceY(sx1);
          const y2 = getSurfaceY(sx2);
          ctx.fillStyle = i % 2 === 0 ? '#79858A' : '#6A757B';
          ctx.beginPath();
          ctx.moveTo(sx1, y1);
          ctx.lineTo(sx2, y2);
          ctx.lineTo(sx2, y2 + 14);
          ctx.lineTo(sx1, y1 + 14);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(19, 23, 20, 0.45)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        if (curAssembly === 'permeable-french-drain') {
          const pipeLeftY = surfaceLeftY + 102;
          const pipeRightY = surfaceRightY + 102;
          ctx.strokeStyle = '#D8DFDA';
          ctx.lineWidth = 16;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(92, pipeLeftY);
          ctx.lineTo(W - 8, pipeRightY);
          ctx.stroke();

          ctx.strokeStyle = '#1E2420';
          ctx.lineWidth = 11;
          ctx.beginPath();
          ctx.moveTo(92, pipeLeftY);
          ctx.lineTo(W - 8, pipeRightY);
          ctx.stroke();

          const flowOffset = animate ? ((timeMs * 0.06 * rain) % 24) : 0;
          ctx.strokeStyle = '#5CA4C9';
          ctx.lineWidth = 5;
          ctx.setLineDash([12, 12]);
          ctx.lineDashOffset = -flowOffset;
          ctx.beginPath();
          ctx.moveTo(94, pipeLeftY + 2);
          ctx.lineTo(W - 8, pipeRightY + 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      if (cur.standingWaterIn > 0.05) {
        const puddleDepth = Math.min(20, cur.standingWaterIn * 5.2);
        const puddleWidth = Math.min(360, 150 + cur.standingWaterIn * 65);
        ctx.fillStyle = 'rgba(59, 110, 140, 0.72)';
        ctx.beginPath();
        ctx.moveTo(68, surfaceLeftY - puddleDepth);
        ctx.lineTo(68 + puddleWidth, getSurfaceY(68 + puddleWidth));
        ctx.lineTo(68, surfaceLeftY + 2);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = '#332C28';
      ctx.fillRect(0, 18, 68, H - 18);
      ctx.strokeStyle = 'rgba(245, 243, 238, 0.16)';
      ctx.lineWidth = 1;
      for (let by = 28; by < H; by += 14) {
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(68, by);
        ctx.stroke();
      }
      ctx.fillStyle = '#B8532A';
      ctx.fillRect(0, surfaceLeftY - 12, 68, 3);

      if (cur.hydrostaticPsi > 2.5) {
        const arrowCount = Math.min(4, Math.ceil(cur.hydrostaticPsi / 3.2));
        for (let a = 0; a < arrowCount; a++) {
          const ay = surfaceLeftY + 24 + a * 26;
          ctx.strokeStyle = '#E06D44';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(108, ay);
          ctx.lineTo(74, ay);
          ctx.lineTo(81, ay - 4);
          ctx.moveTo(74, ay);
          ctx.lineTo(81, ay + 4);
          ctx.stroke();
        }
      }

      ctx.strokeStyle = 'rgba(184, 83, 42, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(68, surfaceLeftY - 11);
      ctx.lineTo(W - 10, surfaceRightY - 11);
      ctx.stroke();
      ctx.setLineDash([]);

      const activeDropCount = Math.round(18 + (rain / 4.5) * 54);
      for (let i = 0; i < activeDropCount; i++) {
        const d = drops[i];
        const surfY = getSurfaceY(d.x);
        if (animate) {
          d.y += d.vy * (0.7 + rain * 0.28);
          if (d.stage === 'air' && d.y >= surfY) {
            if (curAssembly === 'clay-sod') {
              d.x += 2.2 * pitch;
              d.y = getSurfaceY(d.x) - 2;
              if (d.x > W - 8 || i % 3 === 0) {
                d.y = -8;
                d.x = 76 + ((i * 53 + timeMs * 0.05) % 508);
              }
            } else {
              d.stage = 'stone';
              d.vy = 1.5;
            }
          } else if (d.stage === 'stone') {
            const maxDepth = curAssembly === 'permeable-french-drain' ? surfY + 102 : surfY + 95;
            if (d.y >= maxDepth) {
              d.stage = 'air';
              d.y = -10;
              d.vy = 2.6 + (i % 4) * 0.65;
              d.x = 76 + ((i * 41 + timeMs * 0.04) % 508);
            }
          }
        }

        ctx.strokeStyle = d.stage === 'stone' ? '#6BBCE0' : 'rgba(130, 189, 219, 0.82)';
        ctx.lineWidth = d.stage === 'stone' ? 2 : 1.3;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - (d.stage === 'air' ? 2 : 0), d.y + (d.stage === 'stone' ? 4 : d.length));
        ctx.stroke();
      }

      ctx.fillStyle = '#F5F3EE';
      ctx.font = '600 10px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText('SILL', 12, 36);
      ctx.fillStyle = '#E6E4DC';
      ctx.fillText(`PITCH ${pitch.toFixed(1)}% →`, 82, surfaceLeftY - 18);
      ctx.fillText(
        curAssembly === 'clay-sod'
          ? 'RED CLAY (0.35 IN/HR)'
          : curAssembly === 'open-57-bluestone'
          ? '8" #57 GRANITE (40% VOIDS)'
          : '10" #57 + 4" SDR-35 → DAYLIGHT',
        82,
        H - 12
      );
    };

    let rafId = 0;
    const loop = (t: number) => {
      if (isVisibleRef.current && !prefersReduced) {
        drawFrame(true, t);
        rafId = requestAnimationFrame(loop);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          drawFrame(!prefersReduced, performance.now());
          if (!prefersReduced) {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(loop);
          }
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    drawFrame(false, 0);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && canvasRef.current) {
      canvasRef.current.dataset.updated = String(Date.now());
    }
  }, [assembly, rainfallInHr, gradePitchPct]);

  return (
    <section
      id="runoff-lab"
      ref={sectionRef}
      aria-labelledby="runoff-lab-heading"
      className="relative z-20 bg-[#F5F3EE] text-[#131714] border-t border-[#131714]/14"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Concise Thesis + 3 Benchmarks */}
          <div className="lg:col-span-5 space-y-7">
            <h2
              id="runoff-lab-heading"
              data-reveal="mask-rise"
              className="font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.024em] text-[#131714] [text-wrap:balance]"
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  Why patios fail
                </span>
              </span>
              <span className="block overflow-clip">
                <span
                  className="reveal-line italic font-semibold text-[#B8532A]"
                  style={{ '--i': 1 } as React.CSSProperties}
                >
                  over trapped clay.
                </span>
              </span>
            </h2>

            <p className="max-w-[44ch] text-[16px] leading-[1.6] text-[#131714]/82">
              Stone dust traps storm runoff and heaves in frost. Washed #57 granite drains
              straight through.
            </p>

            <dl className="grid grid-cols-3 gap-4 border-t border-[#131714]/16 pt-6">
              {[
                { value: '14.8', unit: 'in/hr', label: 'Percolation' },
                { value: '2.4%', unit: '', label: 'Pitch Away' },
                { value: '15-Yr', unit: '', label: 'Settling Bond' },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={idx > 0 ? 'border-l border-[#131714]/14 pl-4' : ''}
                >
                  <dd className="font-serif text-[26px] sm:text-[30px] font-bold leading-none tracking-[-0.02em] text-[#131714] tabular-nums">
                    {stat.value}
                    {stat.unit && (
                      <span className="ml-0.5 font-mono text-[12px] font-medium text-[#131714]/70">
                        {stat.unit}
                      </span>
                    )}
                  </dd>
                  <dt className="mt-2 text-[12px] font-medium text-[#131714]/70">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Interactive Storm-Runoff Simulator */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-[22px] font-bold tracking-[-0.015em] text-[#131714]">
                Runoff Simulator
              </h3>
              <div
                data-testid="runoff-status"
                className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.05em] px-2.5 py-1 border ${
                  metrics.status === 'ponding'
                    ? 'border-[#B8532A] bg-[#B8532A]/10 text-[#9A411E]'
                    : 'border-[#2B6E4F] bg-[#2B6E4F]/10 text-[#1F543B]'
                }`}
              >
                {metrics.status === 'ponding' ? (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{metrics.statusLabel}</span>
              </div>
            </div>

            {/* 3 Base Assembly Tabs */}
            <div
              role="tablist"
              aria-label="Subgrade base assembly"
              className="grid grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {ASSEMBLY_ORDER.map((id) => {
                const spec = BASE_ASSEMBLIES[id];
                const isSelected = assembly === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setAssembly(id)}
                    className={`flex items-baseline justify-between gap-2 border px-3.5 py-2.5 text-left transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#131714] bg-[#131714] text-[#F5F3EE]'
                        : 'border-[#131714]/20 bg-[#E6E4DC]/45 text-[#131714] hover:border-[#B8532A]'
                    }`}
                  >
                    <span className="text-[13px] font-semibold leading-tight">
                      {spec.shortLabel}
                    </span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isSelected ? 'text-[#E6E4DC]/80' : 'text-[#131714]/65'
                      }`}
                    >
                      {SHORT_DEPTHS[id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Cross-Section Canvas */}
            <div className="overflow-hidden border border-[#131714]/20 bg-[#131714]">
              <canvas
                ref={canvasRef}
                width={600}
                height={320}
                data-testid="runoff-canvas"
                data-assembly={assembly}
                data-standing-water={metrics.standingWaterIn}
                data-psi={metrics.hydrostaticPsi}
                aria-label={`Subgrade cross-section showing ${BASE_ASSEMBLIES[assembly].label} under ${rainfallInHr} inches per hour rainfall at ${gradePitchPct}% slope`}
                className="block h-auto w-full aspect-[15/8]"
              />
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 pt-1">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="rainfall-slider"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#131714]"
                  >
                    <Droplets className="h-3.5 w-3.5 text-[#3B6E8C]" aria-hidden="true" />
                    Rainfall
                  </label>
                  <span
                    data-testid="rainfall-readout"
                    className="font-mono text-[13px] font-bold text-[#131714] tabular-nums"
                  >
                    {rainfallInHr.toFixed(1)} in/hr
                  </span>
                </div>
                <input
                  id="rainfall-slider"
                  type="range"
                  min={0.5}
                  max={4.5}
                  step={0.1}
                  value={rainfallInHr}
                  onChange={(e) => setRainfallInHr(Number(e.target.value))}
                  className="grade-slider mt-3 w-full"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="pitch-slider"
                    className="text-[13px] font-semibold text-[#131714]"
                  >
                    Slope Pitch
                  </label>
                  <span
                    data-testid="pitch-readout"
                    className="font-mono text-[13px] font-bold text-[#131714] tabular-nums"
                  >
                    {gradePitchPct.toFixed(1)}%
                  </span>
                </div>
                <input
                  id="pitch-slider"
                  type="range"
                  min={0.5}
                  max={3.5}
                  step={0.1}
                  value={gradePitchPct}
                  onChange={(e) => setGradePitchPct(Number(e.target.value))}
                  className="grade-slider mt-3 w-full"
                />
              </div>
            </div>

            {/* Live Metrics Strip */}
            <dl className="grid grid-cols-2 gap-4 border-t border-[#131714]/16 pt-4 sm:grid-cols-4 font-mono tabular-nums">
              <div>
                <dt className="font-sans text-[12px] font-medium text-[#131714]/70">Ponding</dt>
                <dd
                  data-testid="metric-standing-water"
                  className={`mt-1 text-[18px] font-bold ${
                    metrics.standingWaterIn > 0.2 ? 'text-[#9A411E]' : 'text-[#2B6E4F]'
                  }`}
                >
                  {metrics.standingWaterIn.toFixed(2)} in
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[12px] font-medium text-[#131714]/70">Wall Load</dt>
                <dd
                  data-testid="metric-psi"
                  className={`mt-1 text-[18px] font-bold ${
                    metrics.hydrostaticPsi > 2.5 ? 'text-[#9A411E]' : 'text-[#131714]'
                  }`}
                >
                  {metrics.hydrostaticPsi.toFixed(2)} PSI
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[12px] font-medium text-[#131714]/70">Runoff</dt>
                <dd
                  data-testid="metric-runoff"
                  className="mt-1 text-[18px] font-bold text-[#131714]"
                >
                  {metrics.surfaceRunoffGpm.toFixed(1)} gpm
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[12px] font-medium text-[#131714]/70">Drainage</dt>
                <dd className="mt-1 text-[18px] font-bold text-[#2B6E4F]">
                  {metrics.effectivePercolationInHr.toFixed(1)} in/hr
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
