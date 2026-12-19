'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Droplets, Flame, Snowflake } from 'lucide-react';
import { SiteImage } from '../components/SiteImage';
import { CountUpMetric } from '../components/CountUpMetric';
import {
  computeBenchState,
  presetToSliderValue,
  ThermalPresetId,
} from '../lib/thermal-config';

interface ThermalLabSectionProps {
  loylyActive: boolean;
}

interface VaporParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
}

const PRESETS: { id: ThermalPresetId; label: string; temp: string }[] = [
  { id: 'dry', label: 'Dry Finnish', temp: '92 °C' },
  { id: 'loyly', label: 'Wet Löyly', temp: '78 °C · 44% RH' },
  { id: 'plunge', label: 'Cold Plunge', temp: '3.8 °C' },
];

export function ThermalLabSection({ loylyActive }: ThermalLabSectionProps) {
  const [sliderValue, setSliderValue] = useState<number>(50);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef(computeBenchState(50));
  const loylyRef = useRef(loylyActive);

  // Sync slider softly when user activates global [L] Löyly from dry state
  useEffect(() => {
    loylyRef.current = loylyActive;
    if (loylyActive && sliderValue < 28) {
      setSliderValue(50);
    }
  }, [loylyActive, sliderValue]);

  const bench = computeBenchState(sliderValue);
  stateRef.current = bench;

  // Interactive HTML5 <canvas> Thermal Vapor & Heart-Rate Recovery Bench
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 600;
    let height = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isVisible = true;
    let rafId = 0;
    let phaseTime = 0;

    const particles: VaporParticle[] = [];

    const spawnParticle = (w: number, h: number, isFrost: boolean): VaporParticle => ({
      x: Math.random() * w,
      y: isFrost ? Math.random() * h * 0.45 : h * 0.58 + Math.random() * h * 0.42,
      vx: (Math.random() - 0.5) * (isFrost ? 0.35 : 0.45),
      vy: isFrost ? 0.3 + Math.random() * 0.55 : -(0.45 + Math.random() * 0.95),
      radius: isFrost ? 2 + Math.random() * 4 : 14 + Math.random() * 28,
      alpha: isFrost ? 0.25 + Math.random() * 0.35 : 0.08 + Math.random() * 0.14,
      life: 0,
      maxLife: 110 + Math.random() * 140,
    });

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(260, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    for (let i = 0; i < 42; i++) {
      particles.push(spawnParticle(width, height, false));
    }

    const renderFrame = (dt: number) => {
      const current = stateRef.current;
      const isCold = current.frostIntensity > 0.35;
      const effectiveVapor = Math.min(
        1,
        current.vaporDensity + (loylyRef.current && !isCold ? 0.25 : 0)
      );

      phaseTime += dt * (isCold ? 0.012 : 0.022);

      // Background thermal gradient field
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      if (isCold) {
        bgGrad.addColorStop(0, '#0F1B20');
        bgGrad.addColorStop(0.55, '#132730');
        bgGrad.addColorStop(1, '#1A3945');
      } else {
        const emberMix = Math.max(0.16, 0.34 - current.sliderValue * 0.002);
        bgGrad.addColorStop(0, '#141210');
        bgGrad.addColorStop(0.55, '#1D1815');
        bgGrad.addColorStop(1, `rgba(212, 91, 42, ${emberMix})`);
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Architectural datum grid lines
      ctx.strokeStyle = 'rgba(246, 242, 235, 0.07)';
      ctx.lineWidth = 1;
      for (let row = 1; row <= 4; row++) {
        const y = Math.round((height / 5) * row) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let col = 1; col <= 5; col++) {
        const x = Math.round((width / 6) * col) + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Particle Physics: Rising vapor plumes (heat/löyly) OR sinking glacial mist crystals (plunge)
      const targetActiveCount = isCold
        ? Math.floor(24 + current.frostIntensity * 26)
        : Math.floor(14 + effectiveVapor * 36);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.life += dt;
          p.x += p.vx * dt + Math.sin(phaseTime + i * 0.4) * (isCold ? 0.14 : 0.3);
          p.y += p.vy * dt * (isCold ? 0.85 : 0.7 + effectiveVapor * 0.75);
        }

        if (
          p.life >= p.maxLife ||
          p.y < -40 ||
          p.y > height + 40 ||
          p.x < -40 ||
          p.x > width + 40
        ) {
          particles[i] = spawnParticle(width, height, isCold);
          continue;
        }

        if (i >= targetActiveCount) continue;

        const lifeRatio = p.life / p.maxLife;
        const fade = Math.sin(Math.min(1, lifeRatio) * Math.PI);

        if (isCold) {
          const crystalRad = Math.min(3.8, Math.max(1.4, p.radius * 0.14));
          ctx.fillStyle = `rgba(182, 224, 235, ${(Math.min(0.65, p.alpha * 1.6) * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, crystalRad, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const rad = p.radius * (0.75 + effectiveVapor * 0.65);
          const puff = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
          const warmTint = current.sliderValue < 24 ? '232, 168, 128' : '246, 242, 235';
          puff.addColorStop(0, `rgba(${warmTint}, ${(p.alpha * fade * (0.6 + effectiveVapor)).toFixed(3)})`);
          puff.addColorStop(1, `rgba(${warmTint}, 0)`);
          ctx.fillStyle = puff;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Real-time Cardiovascular & HRV Recovery Curve
      const padX = 28;
      const plotW = width - padX * 2;
      const baseLineY = height * 0.68;

      // Secondary HRV Recovery Wave (Teal / Cream dashed)
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = isCold ? 'rgba(123, 196, 212, 0.85)' : 'rgba(246, 242, 235, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      const hrvNorm = (current.hrvRecoveryMs - 30) / 60;
      for (let px = 0; px <= plotW; px += 6) {
        const u = px / plotW;
        const wave =
          Math.sin(u * Math.PI * 3.5 - phaseTime * 0.8) * (10 + hrvNorm * 14) +
          (0.5 - hrvNorm) * 42;
        const y = baseLineY - 22 + wave;
        if (px === 0) ctx.moveTo(padX + px, y);
        else ctx.lineTo(padX + px, y);
      }
      ctx.stroke();
      ctx.restore();

      // Primary Heart Rate / Thermal Load Curve
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = isCold ? '#5BB7CA' : '#E26F3D';
      ctx.lineWidth = 2.25;
      const hrNorm = (current.heartRateBpm - 50) / 95; // ~0.08 (cold) to ~0.88 (wet löyly)
      const freq = 2.2 + hrNorm * 4.2;
      const amp = 12 + hrNorm * 22;

      for (let px = 0; px <= plotW; px += 4) {
        const u = px / plotW;
        // Organic cardiac rhythm envelope
        const carrier = Math.sin(u * Math.PI * freq - phaseTime * (1.2 + hrNorm));
        const harmonic = Math.sin(u * Math.PI * freq * 2.0 - phaseTime * 2.4) * 0.28;
        const elevation = (0.65 - hrNorm) * 68;
        const y = baseLineY - 46 + elevation + (carrier + harmonic) * amp;
        if (px === 0) ctx.moveTo(padX + px, y);
        else ctx.lineTo(padX + px, y);
      }
      ctx.stroke();

      // Subtle fill under curve
      ctx.lineTo(padX + plotW, height);
      ctx.lineTo(padX, height);
      ctx.closePath();
      const fillGrad = ctx.createLinearGradient(0, baseLineY - 90, 0, height);
      fillGrad.addColorStop(
        0,
        isCold ? 'rgba(43, 122, 140, 0.24)' : 'rgba(212, 91, 42, 0.22)'
      );
      fillGrad.addColorStop(1, 'rgba(18, 17, 16, 0)');
      ctx.fillStyle = fillGrad;
      ctx.fill();
      ctx.restore();

      // Canvas corner technical labels
      ctx.font = '500 11px "Inconsolata", monospace';
      ctx.fillStyle = 'rgba(246, 242, 235, 0.68)';
      ctx.fillText(
        `CURVE A: HEART RATE ${current.heartRateBpm} BPM`,
        padX,
        24
      );
      ctx.fillStyle = isCold ? '#7BC4D4' : 'rgba(246, 242, 235, 0.52)';
      ctx.fillText(
        `CURVE B: HRV RECOVERY ${current.hrvRecoveryMs} MS`,
        padX,
        40
      );
      ctx.fillStyle = 'rgba(246, 242, 235, 0.58)';
      const stoneText = isCold
        ? 'CHILLER LOOP: 3.8 °C STEADY'
        : `OLIVINE CORE: ${current.stoneCoreTempC} °C`;
      const textWidth = ctx.measureText(stoneText).width;
      ctx.fillText(stoneText, width - padX - textWidth, 24);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let lastTime = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(2.2, Math.max(0.4, (now - lastTime) / 16.67));
      lastTime = now;
      if (isVisible) {
        renderFrame(dt);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    renderFrame(1);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  // Re-paint static frame immediately when slider changes under reduced motion
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Trigger resize observer or simple repaint by dispatching resize event
    window.dispatchEvent(new Event('resize'));
  }, [sliderValue, loylyActive]);

  return (
    <section
      id="thermal-lab"
      aria-labelledby="thermal-lab-heading"
      className="relative z-10 scroll-mt-20 bg-[#F4EFE8] text-[#171615] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Index & Hairline Rule */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <p className="font-mono text-[12px] font-semibold tracking-[0.16em] uppercase text-[#85807A]">
            02 · Thermal Vapor &amp; Contrast Lab
          </p>
          <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#85807A] tabular-nums">
            92.0 °C Dry Cedar ↔ 78.0 °C Löyly ↔ 3.8 °C Plunge
          </p>
        </div>
        <div
          data-reveal="rule-draw"
          className="h-[1px] w-full bg-[#171615]/14 mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Editorial Thesis + Stove Inset Photo + Asymmetric Specs */}
          <div className="lg:col-span-5 space-y-8">
            <h2
              id="thermal-lab-heading"
              data-reveal="mask-rise"
              className="font-display font-normal text-[#171615] tracking-[-0.025em] leading-[1.03] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.6rem)' }}
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--line-i': 0 } as React.CSSProperties}>
                  Ninety-two degrees dries
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--line-i': 1 } as React.CSSProperties}>
                  the timber; <em className="italic font-light">one ladle</em>
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--line-i': 2 } as React.CSSProperties}>
                  wakes the stones.
                </span>
              </span>
            </h2>

            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#171615]/78 max-w-lg">
              Authentic Finnish sauna architecture is calibrated around stone mass and intake
              convection, not scorching metal coils. Pair 240 kg of fractured olivine diabase with a
              constant 3.8 °C marine-grade plunge loop for repeatable autonomic recovery.
            </p>

            {/* Stove Stone Inset Photograph (4:3, photo-wipe) */}
            <div
              data-reveal="photo-wipe"
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1A18]"
            >
              <div className="photo-wipe-inner relative h-full w-full">
                <SiteImage
                  src="/templates/lylyalder/stove-olivine-steam.jpg"
                  alt="Matte-black cylindrical sauna heater filled with dark split olivine stones releasing sunlit steam wisps as water is ladled over them"
                  loading="eager"
                  fallbackTone="charred"
                  className="reveal-img h-full w-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#121110]/85 via-[#121110]/30 to-transparent px-5 py-4 flex items-center justify-between text-[#F6F2EB]">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                    Fig 2.1 · Satakunta Olivine Charge
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#F09A75]">
                    320 °C Surface
                  </span>
                </div>
              </div>
            </div>

            {/* Asymmetric Spec Strip */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-2 border-t border-[#171615]/14">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#85807A]">
                  Thermal Mass
                </p>
                <p className="mt-1 font-display text-2xl sm:text-[26px] text-[#171615] tabular-nums">
                  <CountUpMetric value={240} suffix=" kg" />{' '}
                  <span className="text-base text-[#171615]/70 font-sans">Olivine Stone</span>
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#85807A]">
                  Bench Profile
                </p>
                <p className="mt-1 font-display text-2xl sm:text-[26px] text-[#171615] tabular-nums">
                  42 mm <span className="text-base text-[#171615]/70 font-sans">Thermo-Aspen</span>
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#85807A]">
                  Heater Output
                </p>
                <p className="mt-1 font-display text-2xl sm:text-[26px] text-[#171615] tabular-nums">
                  8.4 kW <span className="text-base text-[#171615]/70 font-sans">Harvia Cilindro</span>
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#85807A]">
                  Contrast Loop
                </p>
                <p className="mt-1 font-display text-2xl sm:text-[26px] text-[#2B7A8C] tabular-nums">
                  <CountUpMetric value={3.8} decimals={1} suffix=" °C" />{' '}
                  <span className="text-base text-[#171615]/70 font-sans">Chiller Loop</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive HTML5 <canvas> Thermal Vapor & Recovery Bench */}
          <div className="lg:col-span-7 bg-[#121110] text-[#F6F2EB] p-6 sm:p-8 lg:p-10 border border-[#171615]/14">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#F6F2EB]/14">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#85807A]">
                  Interactive Contrast Bench
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-light text-[#F6F2EB]">
                  {bench.thermalModeLabel}
                </h3>
              </div>

              {/* 3 Clickable Thermal Presets */}
              <div
                role="tablist"
                aria-label="Thermal cycle presets"
                className="flex flex-wrap items-center gap-1.5 bg-[#1C1A18] p-1 border border-[#F6F2EB]/12"
              >
                {PRESETS.map((preset) => {
                  const active = bench.preset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSliderValue(presetToSliderValue(preset.id))}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-mono tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? preset.id === 'plunge'
                            ? 'bg-[#2B7A8C] text-[#F6F2EB]'
                            : 'bg-[#D45B2A] text-[#F6F2EB]'
                          : 'text-[#F6F2EB]/72 hover:text-[#F6F2EB]'
                      }`}
                    >
                      {preset.id === 'dry' && <Flame className="w-3.5 h-3.5" aria-hidden="true" />}
                      {preset.id === 'loyly' && (
                        <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {preset.id === 'plunge' && (
                        <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Canvas Viewport */}
            <div
              ref={containerRef}
              data-testid="thermal-canvas-stage"
              data-mode={bench.preset}
              className="relative mt-6 h-[290px] sm:h-[340px] w-full overflow-hidden border border-[#F6F2EB]/12 bg-[#141210]"
            >
              <canvas
                ref={canvasRef}
                aria-label="Real-time thermal vapor particle physics and cardiovascular heart-rate recovery chart"
                className="block h-full w-full"
              />
            </div>

            {/* Continuous Ladle-Water / Thermal Cycle Slider */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between font-mono text-[12px] tracking-[0.08em] uppercase">
                <label htmlFor="thermal-cycle-slider" className="text-[#F6F2EB]/85">
                  Scrub Thermal Cycle · Ladle Injection to Plunge
                </label>
                <span
                  data-testid="bench-temp-readout"
                  className={`tabular-nums font-semibold ${
                    bench.preset === 'plunge' ? 'text-[#7BC4D4]' : 'text-[#F09A75]'
                  }`}
                >
                  {bench.chamberTempC.toFixed(1)} °C · {bench.humidityPct}% RH
                </span>
              </div>

              <input
                id="thermal-cycle-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                aria-valuetext={`${bench.chamberTempC.toFixed(1)} degrees Celsius, ${bench.humidityPct} percent relative humidity, ${bench.thermalModeLabel}`}
                className="thermal-slider w-full"
              />

              <div className="flex items-center justify-between font-mono text-[11px] text-[#85807A]">
                <span>92 °C Dry Cedar</span>
                <span>78 °C Wet Löyly</span>
                <span>3.8 °C Cold Plunge</span>
              </div>
            </div>

            {/* Live Physiological & Thermodynamic Readout Row */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#F6F2EB]/14">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                  Chamber Temp
                </p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#F6F2EB]">
                  {bench.chamberTempC.toFixed(1)} °C
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                  Dew Point
                </p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#F6F2EB]">
                  {bench.dewPointC.toFixed(1)} °C
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                  Pulse Load
                </p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#F09A75]">
                  {bench.heartRateBpm} bpm
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                  HRV Rebound
                </p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#7BC4D4]">
                  {bench.hrvRecoveryMs} ms
                </p>
              </div>
            </div>

            <p className="mt-5 text-[13px] leading-[1.6] text-[#F6F2EB]/72">
              {bench.physiologicalNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
