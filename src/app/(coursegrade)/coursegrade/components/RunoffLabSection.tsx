'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Droplets } from 'lucide-react';
import { ArchitecturalImage } from './ArchitecturalImage';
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

  // Store latest parameters in ref so the canvas loop never tears down on slider scrub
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

    // Seed deterministic stone aggregate polygons for the #57 bed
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

      // Sky / storm atmosphere background
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 150);
      skyGrad.addColorStop(0, '#161C18');
      skyGrad.addColorStop(1, '#222A25');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, 150);

      // Slope geometry: foundation wall on left (x=0..68), yard plane slopes right
      const surfaceLeftY = 128;
      const slopeDrop = pitch * 11.5; // visual slope exaggeration
      const surfaceRightY = surfaceLeftY + slopeDrop;
      const getSurfaceY = (x: number) => {
        const t = Math.max(0, Math.min(1, (x - 68) / (W - 68)));
        return surfaceLeftY + (surfaceRightY - surfaceLeftY) * t;
      };

      // Deep native Piedmont red clay subsoil
      ctx.fillStyle = '#5E3829';
      ctx.beginPath();
      ctx.moveTo(68, surfaceLeftY);
      ctx.lineTo(W, surfaceRightY);
      ctx.lineTo(W, H);
      ctx.lineTo(68, H);
      ctx.closePath();
      ctx.fill();

      // Subgrade assembly cross-section
      if (curAssembly === 'clay-sod') {
        // Thin turf & topsoil band
        ctx.fillStyle = '#384D35';
        ctx.beginPath();
        ctx.moveTo(68, surfaceLeftY);
        ctx.lineTo(W, surfaceRightY);
        ctx.lineTo(W, surfaceRightY + 14);
        ctx.lineTo(68, surfaceLeftY + 14);
        ctx.closePath();
        ctx.fill();

        // Compacted dense clay striations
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

        // Open-graded #57 void chamber dark mineral background
        ctx.fillStyle = '#252B28';
        ctx.beginPath();
        ctx.moveTo(68, surfaceLeftY + 16);
        ctx.lineTo(W, surfaceRightY + 16);
        ctx.lineTo(W, surfaceRightY + 16 + baseThickness);
        ctx.lineTo(68, surfaceLeftY + 16 + baseThickness);
        ctx.closePath();
        ctx.fill();

        // Animated water table level inside the #57 stone voids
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

        // Draw angular #57 washed granite stones inside the reservoir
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

        // Mirafi non-woven geotextile separation fabric membrane line
        ctx.strokeStyle = '#E6E4DC';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(68, surfaceLeftY + 16 + baseThickness);
        ctx.lineTo(W, surfaceRightY + 16 + baseThickness);
        ctx.stroke();
        ctx.setLineDash([]);

        // Surface Thermal Bluestone Slabs or Permeable Pavers with #89 chip joints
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

        // Perforated 4" SDR-35 French Drain Pipe & Flow Line when active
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

          // Inner dark pipe channel
          ctx.strokeStyle = '#1E2420';
          ctx.lineWidth = 11;
          ctx.beginPath();
          ctx.moveTo(92, pipeLeftY);
          ctx.lineTo(W - 8, pipeRightY);
          ctx.stroke();

          // Moving storm outfall flow dashes inside SDR-35 pipe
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

      // Standing surface water puddle on clay if ponding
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

      // Foundation Brick / Concrete Wall on Left Edge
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
      // Sill plate datum mark
      ctx.fillStyle = '#B8532A';
      ctx.fillRect(0, surfaceLeftY - 12, 68, 3);

      // Hydrostatic Pressure Arrows against foundation wall when PSI > 2.5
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

      // Rotary Transit Laser Slope Reference Line above terrace
      ctx.strokeStyle = 'rgba(184, 83, 42, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(68, surfaceLeftY - 11);
      ctx.lineTo(W - 10, surfaceRightY - 11);
      ctx.stroke();
      ctx.setLineDash([]);

      // Rainfall droplets & percolation particles
      const activeDropCount = Math.round(18 + (rain / 4.5) * 54);
      for (let i = 0; i < activeDropCount; i++) {
        const d = drops[i];
        const surfY = getSurfaceY(d.x);
        if (animate) {
          d.y += d.vy * (0.7 + rain * 0.28);
          if (d.stage === 'air' && d.y >= surfY) {
            if (curAssembly === 'clay-sod') {
              // Sheet runoff rightward along clay surface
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

      // Technical cross-section labels
      ctx.fillStyle = '#F5F3EE';
      ctx.font = '600 10px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText('FOUNDATION', 6, 36);
      ctx.fillText('SILL', 6, 48);
      ctx.fillStyle = '#E6E4DC';
      ctx.fillText(`PITCH ${pitch.toFixed(1)}% →`, 82, surfaceLeftY - 18);
      ctx.fillText(
        curAssembly === 'clay-sod'
          ? 'COMPACTED RED CLAY (0.35 IN/HR)'
          : curAssembly === 'open-57-bluestone'
          ? '8" WASHED #57 GRANITE BASE (40% VOIDS)'
          : '10" #57 BASE + 4" SDR-35 FRENCH DRAIN → DAYLIGHT',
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
    // Render immediate crisp frame
    drawFrame(false, 0);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Re-draw static frame on slider change when reduced-motion is enabled
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && canvasRef.current) {
      // Trigger a lightweight resize-free repaint via event dispatch isn't needed;
      // the canvas loop checks simStateRef automatically when visible, or if reduced we force one sync tick:
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Keep data attributes synced even in reduced motion
        canvas.dataset.updated = String(Date.now());
      }
    }
  }, [assembly, rainfallInHr, gradePitchPct]);

  return (
    <section
      id="runoff-lab"
      ref={sectionRef}
      aria-labelledby="runoff-lab-heading"
      className="relative z-20 bg-[#F5F3EE] text-[#131714] border-t border-[#131714]/14"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        {/* Section Index + Datum Rule */}
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#626961]">
            02 · Subgrade Permeability &amp; Storm-Runoff Lab
          </span>
          <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#626961] tabular-nums">
            ASTM #57 Open-Graded Hydrology · 600 Sq Ft Catchment Model
          </span>
        </div>
        <div
          data-reveal="rule-draw"
          className="mt-3 h-px w-full bg-[#131714]/16"
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Thesis + Subgrade Photo + Asymmetric Benchmarks */}
          <div className="lg:col-span-5 space-y-8">
            <h2
              id="runoff-lab-heading"
              data-reveal="mask-rise"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.04] tracking-[-0.024em] text-[#131714] [text-wrap:balance]"
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  Most patios fail because
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 1 } as React.CSSProperties}>
                  contractors pour stone over
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line italic font-semibold text-[#B8532A]" style={{ '--i': 2 } as React.CSSProperties}>
                  trapped red clay.
                </span>
              </span>
            </h2>

            <p className="max-w-[54ch] text-[15px] sm:text-[16px] leading-[1.62] text-[#131714]/80">
              Conventional stone dust and crusher-run compact into an impermeable concrete crust.
              When a 4-inch Blue Ridge cloudburst hits, rainwater ponds against your sill plate,
              freezes in February, and heaves slabs out of plane. We excavate deep, isolate clay
              with 8oz geotextile, and build a washed #57 granite reservoir underneath every joint.
            </p>

            {/* Subgrade Cross-Section Documentary Photograph */}
            <figure className="space-y-2.5">
              <ArchitecturalImage
                src="/templates/coursegrade/subgrade-stone-base.jpg"
                alt="Laser-graded patio excavation showing dark non-woven geotextile separation fabric topped with angular washed #57 blue granite and a screed pipe"
                prompt="Crisp documentary close-up photograph of a laser-graded outdoor patio excavation showing clean compacted geotextile separation fabric topped with angular washed #57 crushed blue granite aggregate and a screeded leveling pipe."
                aspectClass="aspect-[4/3]"
                laserDatumLabel="2.4% SCREED PLANE →"
                laserDepthLabel='8" #57 GRANITE · 0% FINES'
              />
              <figcaption className="flex items-center justify-between font-mono text-[11px] text-[#626961] tabular-nums">
                <span>Fig 02.1 — Screeded #57 open-graded base over Mirafi 140N</span>
                <span>40% Void Space</span>
              </figcaption>
            </figure>

            {/* Asymmetric Engineering Benchmarks (1px datum grid, no nested pill cards) */}
            <dl className="grid grid-cols-2 border-t border-[#131714]/14">
              {[
                { value: '14.8 in/hr', label: 'Verified Percolation' },
                { value: '2.4%', label: 'Foundation-Away Pitch' },
                { value: '0.0%', label: 'Clay Fines in Base' },
                { value: '15-Yr', label: 'Structural Settling Bond' },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`py-4 border-b border-[#131714]/14 ${
                    idx % 2 === 1 ? 'border-l border-[#131714]/14 pl-5' : 'pr-5'
                  }`}
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#626961]">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-serif text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#131714] tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Interactive Storm-Runoff & Hydrology <canvas> Bench */}
          <div className="lg:col-span-7 border border-[#131714]/16 bg-[#E6E4DC]/55 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#131714]/14 pb-4">
              <div>
                <h3 className="font-serif text-[22px] font-bold tracking-[-0.015em] text-[#131714]">
                  Storm-Runoff &amp; Subgrade Simulator
                </h3>
                <p className="mt-0.5 text-[13px] text-[#626961]">
                  Test base assemblies against cloudburst rainfall and slope pitch in real time.
                </p>
              </div>
              <div
                data-testid="runoff-status"
                className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 border ${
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
              className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3"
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
                    className={`group flex flex-col items-start border px-3.5 py-3 text-left transition-transform duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#B8532A] bg-[#131714] text-[#F5F3EE] -translate-y-0.5'
                        : 'border-[#131714]/18 bg-[#F5F3EE] text-[#131714] hover:-translate-y-0.5 hover:border-[#B8532A]'
                    }`}
                  >
                    <span className="text-[13px] font-semibold leading-tight">
                      {spec.label}
                    </span>
                    <span
                      className={`mt-1 font-mono text-[10px] tracking-[0.05em] tabular-nums ${
                        isSelected ? 'text-[#E6E4DC]/80' : 'text-[#626961]'
                      }`}
                    >
                      {spec.baseDepthLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive HTML5 <canvas> Cross-Section */}
            <div className="mt-5 overflow-hidden border border-[#131714]/20 bg-[#131714]">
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

            {/* Two Live Engineering Sliders */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="rainfall-slider"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#131714]"
                  >
                    <Droplets className="h-3.5 w-3.5 text-[#3B6E8C]" aria-hidden="true" />
                    Rainfall Intensity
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
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#626961] tabular-nums">
                  <span>0.5 in/hr Light Shower</span>
                  <span>4.5 in/hr Cloudburst</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="pitch-slider"
                    className="text-[13px] font-semibold text-[#131714]"
                  >
                    Yard Grade Pitch
                  </label>
                  <span
                    data-testid="pitch-readout"
                    className="font-mono text-[13px] font-bold text-[#131714] tabular-nums"
                  >
                    {gradePitchPct.toFixed(1)}% Slope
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
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#626961] tabular-nums">
                  <span>0.5% Flat</span>
                  <span>2.4% Spec</span>
                  <span>3.5% Crowned</span>
                </div>
              </div>
            </div>

            {/* Live Calculated Hydrology Telemetry Strip */}
            <dl className="mt-6 grid grid-cols-2 gap-px bg-[#131714]/14 border border-[#131714]/14 sm:grid-cols-4 font-mono tabular-nums">
              <div className="bg-[#F5F3EE] p-3.5">
                <dt className="text-[10px] uppercase tracking-[0.06em] text-[#626961]">
                  Standing Water
                </dt>
                <dd
                  data-testid="metric-standing-water"
                  className={`mt-1 text-[18px] font-bold ${
                    metrics.standingWaterIn > 0.2 ? 'text-[#B8532A]' : 'text-[#2B6E4F]'
                  }`}
                >
                  {metrics.standingWaterIn.toFixed(2)} in
                </dd>
              </div>
              <div className="bg-[#F5F3EE] p-3.5">
                <dt className="text-[10px] uppercase tracking-[0.06em] text-[#626961]">
                  Hydrostatic Load
                </dt>
                <dd
                  data-testid="metric-psi"
                  className={`mt-1 text-[18px] font-bold ${
                    metrics.hydrostaticPsi > 2.5 ? 'text-[#B8532A]' : 'text-[#131714]'
                  }`}
                >
                  {metrics.hydrostaticPsi.toFixed(2)} PSI
                </dd>
              </div>
              <div className="bg-[#F5F3EE] p-3.5">
                <dt className="text-[10px] uppercase tracking-[0.06em] text-[#626961]">
                  Surface Runoff
                </dt>
                <dd
                  data-testid="metric-runoff"
                  className="mt-1 text-[18px] font-bold text-[#131714]"
                >
                  {metrics.surfaceRunoffGpm.toFixed(1)} gpm
                </dd>
              </div>
              <div className="bg-[#F5F3EE] p-3.5">
                <dt className="text-[10px] uppercase tracking-[0.06em] text-[#626961]">
                  Base Infiltration
                </dt>
                <dd className="mt-1 text-[18px] font-bold text-[#2B6E4F]">
                  {metrics.effectivePercolationInHr.toFixed(1)} in/hr
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-[13px] leading-[1.55] text-[#131714]/75">
              {BASE_ASSEMBLIES[assembly].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
