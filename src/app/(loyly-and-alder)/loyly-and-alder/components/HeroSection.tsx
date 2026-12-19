'use client';

import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SiteImage } from '../components/SiteImage';

interface HeroSectionProps {
  loylyActive: boolean;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ loylyActive, onNavigate }: HeroSectionProps) {
  const [heroTemp, setHeroTemp] = useState(92.0);

  // Step 4 of choreographed load sequence: 20.0 °C -> 92.0 °C tick starting at 580ms
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setHeroTemp(92.0);
      return;
    }

    setHeroTemp(20.0);
    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const start = performance.now();
      const duration = 900;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = 20.0 + (92.0 - 20.0) * eased;
        setHeroTemp(Math.round(val * 10) / 10);
        if (p < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, 580);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const displayedTemp = loylyActive ? Math.max(78.0, heroTemp - 14.0) : heroTemp;

  return (
    <section
      id="hero"
      aria-label="Löyly & Alder Architectural Saunas"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#121110] text-[#F6F2EB] flex flex-col justify-between"
    >
      {/* Full-bleed dusk architectural photograph with shuttered iris load + scroll parallax exit */}
      <div className="hero-scroll-stage absolute inset-0 overflow-hidden">
        <div className="hero-iris-frame absolute inset-0">
          <div className="hero-parallax-media absolute inset-0 h-[108%] w-full">
            <SiteImage
              src="/templates/lylyalder/hero-sauna-dusk.jpg"
              alt="Charred-spruce panoramic glass outdoor Nordic sauna glowing with warm 2400K cedar light on dark basalt beside a misty northern lake at blue-hour dusk"
              loading="eager"
              fallbackTone="charred"
              className="h-full w-full object-cover object-[64%_50%]"
            />
          </div>
        </div>

        {/* Multi-stop directional dark scrim for WCAG AA legibility in safe zones */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(108deg, rgba(18,17,16,0.88) 0%, rgba(18,17,16,0.56) 44%, rgba(18,17,16,0.18) 76%, rgba(18,17,16,0.42) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(18,17,16,0.92) 0%, rgba(18,17,16,0.28) 34%, rgba(18,17,16,0.52) 100%)',
          }}
        />

        {/* Ambient subtle hearth warmth drift (1 of 2 allowed ambient loops) */}
        <div
          aria-hidden="true"
          className="ambient-ember-drift pointer-events-none absolute -bottom-24 left-[30%] h-[420px] w-[560px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(212,91,42,0.24) 0%, rgba(212,91,42,0.06) 52%, transparent 74%)',
          }}
        />

        {/* [L] Löyly Steam Atmospheric Shift Overlay */}
        <div
          aria-hidden="true"
          data-loyly={loylyActive ? 'active' : 'off'}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
            loylyActive ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="loyly-steam-layer absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 55% at 58% 62%, rgba(244,239,232,0.18) 0%, rgba(212,91,42,0.14) 44%, rgba(18,17,16,0.05) 78%)',
            }}
          />
        </div>
      </div>

      {/* Top Safe Zone Eyebrow */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F6F2EB]/18 pt-4">
          <p className="font-mono text-[12px] tracking-[0.16em] uppercase text-[#F6F2EB]/82">
            01 · Duluth, MN · Helsinki — Architectural Saunas
          </p>
          <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#F6F2EB]/68 tabular-nums">
            {loylyActive
              ? 'Löyly Steam Active · 44% RH Dew Point Shift'
              : 'Olivine Hearth · 320 °C Core Stone Mass'}
          </p>
        </div>
      </div>

      {/* Lower Safe Zone Headline, Subcopy, Primary CTA & Thermal Anchor */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10 lg:gap-8">
          <div className="lg:col-span-8 max-w-3xl">
            <h1
              className="font-display font-light text-[#F6F2EB] tracking-[-0.025em] leading-[0.98] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.85rem, 6vw, 6.25rem)' }}
            >
              <span className="block overflow-clip pb-[0.12em] -mb-[0.12em]">
                <span className="hero-mask-line" style={{ '--line-i': 0 } as React.CSSProperties}>
                  Fire, cedar, and
                </span>
              </span>
              <span className="block overflow-clip pb-[0.12em] -mb-[0.12em]">
                <span
                  className="hero-mask-line italic font-light text-[#F4EFE8]"
                  style={{ '--line-i': 1 } as React.CSSProperties}
                >
                  three-degree water.
                </span>
              </span>
            </h1>

            <p className="hero-sub-lift mt-6 max-w-xl text-[15px] sm:text-[17px] leading-[1.65] text-[#F6F2EB]/86 font-normal tracking-[0.01em]">
              Pre-assembled charred-spruce saunas and cold-plunge decks built for four-season
              northern yards—shipped crane-ready in six weeks.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="hero-cta-wipe">
                <MagneticButton
                  href="#configure"
                  onClick={() => onNavigate('configure')}
                  ariaLabel="Configure Your Cabin"
                >
                  <span>Configure Your Cabin</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticButton>
              </div>

              <a
                href="#installations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('installations');
                }}
                className="hero-sub-lift link-draw text-[14px] font-medium text-[#F6F2EB]/90 hover:text-[#F6F2EB] py-2 whitespace-nowrap shrink-0"
              >
                Book a Yard Check
              </a>
            </div>
          </div>

          {/* Bottom-Right Live Thermal Anchor */}
          <div className="lg:col-span-4 flex flex-col lg:items-end justify-end gap-3 border-t lg:border-t-0 border-[#F6F2EB]/14 pt-6 lg:pt-0">
            <div className="font-mono text-[12px] tracking-[0.14em] uppercase text-[#F6F2EB]/70">
              Hearth Cycle Telemetry
            </div>
            <div className="flex items-baseline gap-3 font-mono tabular-nums">
              <span className="text-2xl sm:text-3xl font-semibold text-[#F6F2EB]">
                {displayedTemp.toFixed(1)} °C
              </span>
              <span className="text-[#85807A]">→</span>
              <span className="text-lg sm:text-xl font-medium text-[#7BC4D4]">
                3.8 °C Plunge
              </span>
            </div>
            <a
              href="#thermal-lab"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('thermal-lab');
              }}
              className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.12em] uppercase text-[#F6F2EB]/75 hover:text-[#F6F2EB] transition-colors mt-1"
            >
              <span>Scroll to Thermal Lab</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
