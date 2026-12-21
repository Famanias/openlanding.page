'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { PressureDialGauge } from './BaroLogo';
import { ScrollTelemetry } from '../lib/extraction';

interface HeroSectionProps {
  telemetry: ScrollTelemetry;
  configuredTotal: number;
}

export function HeroSection({ telemetry, configuredTotal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const [imgError, setImgError] = useState(false);

  // Pause subtle ambient steam & crema shimmer when hero scrolls off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const heroBarDisplay = telemetry.pressureBar > 0.2 ? telemetry.pressureBar : 9.0;
  const heroYieldDisplay = telemetry.yieldGrams > 0.5 ? telemetry.yieldGrams : 36.0;

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`relative min-h-[100svh] w-full bg-[#2C0E16] text-[#FAF6EE] overflow-hidden flex flex-col justify-between ${
        inView ? '' : 'hero-paused'
      }`}
    >
      {/* Full-Bleed Architectural Countertop Scene with Shutter Unclip & Parallax */}
      <div className="hero-shutter absolute inset-0 z-0 overflow-hidden">
        <div className="hero-parallax-media absolute inset-0">
          {!imgError ? (
            <Image
              src="/templates/baro/hero_baro_countertop.jpg"
              alt="Baro Model 01 dual-boiler espresso machine in Venetian Oxblood and brushed stainless steel pulling golden espresso crema on a sunlit travertine limestone countertop"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="object-cover object-[72%_center] sm:object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#2C0E16] via-[#3A1620] to-[#171110]" />
          )}

          {/* Subtle ambient rising steam wisps over preheated cup rail (paused off-screen) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 180"
            className="ambient-steam hidden md:block absolute right-[24%] top-[16%] w-40 h-36 pointer-events-none opacity-35"
          >
            <path
              d="M60 160 C46 120, 74 88, 58 44 C50 22, 68 12, 62 2"
              stroke="#FAF6EE"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              strokeOpacity="0.45"
            />
            <path
              d="M112 168 C126 125, 96 92, 114 52 C122 30, 106 16, 112 4"
              stroke="#FAF6EE"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              strokeOpacity="0.35"
            />
          </svg>

          {/* Subtle golden crema highlight shimmer over demitasse cup area */}
          <div
            aria-hidden="true"
            className="ambient-crema hidden md:block absolute right-[35%] bottom-[26%] w-24 h-8 rounded-full bg-gradient-to-r from-transparent via-[#B98332]/40 to-transparent blur-md pointer-events-none"
          />
        </div>

        {/* Calibrated Left-Safe-Zone Venetian Oxblood Contrast Scrim (AA+ legibility) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2C0E16]/94 via-[#2C0E16]/76 md:via-[#2C0E16]/52 to-[#171110]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171110]/78 via-transparent to-[#2C0E16]/45"
        />
      </div>

      {/* Main Hero Safe-Zone Copy & Controls */}
      <div className="hero-shell-compress relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-28 sm:pt-36 pb-10 flex-1 flex flex-col justify-between">
        <div className="max-w-xl lg:max-w-2xl my-auto py-8">
          <p className="hero-glide font-mono text-xs tracking-[0.12em] text-[#B98332] mb-5">
            MODEL 01 · ROTARY DUAL-BOILER · SEATTLE &amp; MILAN
          </p>

          <h1
            className="font-display text-[#FAF6EE] tracking-[-0.025em] leading-[0.94] text-balance"
            style={{ fontSize: 'clamp(3.1rem, 6.4vw, 6.2rem)' }}
          >
            <span className="block overflow-clip">
              <span
                className="hero-line-inner"
                style={{ '--line-i': 0 } as React.CSSProperties}
              >
                Nine bars of
              </span>
            </span>
            <span className="block overflow-clip">
              <span
                className="hero-line-inner italic text-[#FAF6EE] pr-2"
                style={{ '--line-i': 1 } as React.CSSProperties}
              >
                stillness.
              </span>
            </span>
          </h1>

          <p className="hero-glide mt-7 text-base sm:text-lg leading-[1.65] text-[#FAF6EE]/88 max-w-[46ch] tracking-[0.008em]">
            Dual PID stainless boilers, a whisper-quiet rotary pump, and a 180-second thermal
            warmup—engineered for effortless café extraction on your kitchen counter.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <div className="hero-cta-wipe">
              <MagneticButton
                href="#configure"
                variant="primary"
                hoverLabel={
                  <>
                    <span>Select Finish &amp; Kit</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </>
                }
              >
                <span>Configure Model 01 — ${configuredTotal.toLocaleString()}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </MagneticButton>
            </div>

            <a
              href="#shot-profiler"
              className="hero-glide baro-link text-sm font-medium text-[#FAF6EE]/92 hover:text-[#B98332] transition-colors py-2 gap-2"
            >
              <span>Dial a 28s Shot</span>
              <ArrowDown className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Trust Assurance Row + Right Extraction Telemetry Plinth */}
        <div className="pt-6 border-t border-[#FAF6EE]/16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="hero-glide flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#FAF6EE]/85">
            <span>60-Day Home Trial</span>
            <span aria-hidden="true" className="text-[#B98332]">·</span>
            <span>5-Year Parts &amp; Labor</span>
            <span aria-hidden="true" className="text-[#B98332]">·</span>
            <span>0% APR Financing Available</span>
            <span aria-hidden="true" className="text-[#B98332]">·</span>
            <span className="font-mono text-xs text-[#FAF6EE]">In Stock · Batch 04</span>
          </div>

          <div className="hero-plinth-enter bg-[#171110]/78 backdrop-blur-md border border-[#FAF6EE]/16 px-4 py-3 flex items-center gap-4 self-start md:self-auto">
            <PressureDialGauge pressureBar={heroBarDisplay} size={28} />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] sm:text-xs tabular-nums">
              <div>
                <span className="text-[#FAF6EE]/55 block text-[10px]">PRESSURE</span>
                <span className="text-[#B98332]">{heroBarDisplay.toFixed(1)} BAR</span>
              </div>
              <div className="h-6 w-px bg-[#FAF6EE]/14" aria-hidden="true" />
              <div>
                <span className="text-[#FAF6EE]/55 block text-[10px]">PID BOILER</span>
                <span className="text-[#FAF6EE]">93.0 °C</span>
              </div>
              <div className="h-6 w-px bg-[#FAF6EE]/14" aria-hidden="true" />
              <div>
                <span className="text-[#FAF6EE]/55 block text-[10px]">TARGET YIELD</span>
                <span className="text-[#FAF6EE]">{heroYieldDisplay.toFixed(1)} g</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Burnished Brass Architectural Edge */}
      <div aria-hidden="true" className="relative z-10 h-[2px] w-full bg-[#B98332]/65" />
    </section>
  );
}
