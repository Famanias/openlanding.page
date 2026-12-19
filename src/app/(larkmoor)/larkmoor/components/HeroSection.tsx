'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useMediaQuery } from '../hooks/use-media-query';
import { AssetFrame } from './AssetFrame';
import { MagneticButton } from './Reveal';

interface HeroSectionProps {
  heroImageSrc?: string;
  heroVideoSrc?: string;
  onReserveClick: () => void;
  onExploreClick: () => void;
}

export function HeroSection({
  heroImageSrc,
  heroVideoSrc,
  onReserveClick,
  onExploreClick,
}: HeroSectionProps) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false);
  const allowVideo = Boolean(heroVideoSrc && !reducedMotion);

  return (
    <section
      id="hero"
      aria-label="Larkmoor Coastal Links"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0E241C] text-[#F4F1E8]"
    >
      {/* Full-bleed Backdrop Media + Parallax Layer */}
      <div
        data-parallax="hero"
        className="pointer-events-none absolute inset-0 h-[108%] w-full will-change-transform"
      >
        <div className="animate-hero-photo h-full w-full">
          <AssetFrame
            filename="hero-fairway.png"
            src={heroImageSrc}
            alt="Larkmoor 18-hole private coastal links fairway sweeping across Northmere Coast at dawn"
            aspect="fill"
            tone="dark"
            priority
            plateLabel="HOLE 01 · NORTHMERE LINKS"
            filenamePlacement="hero-top"
            sizes="100vw"
            className="h-full w-full"
          />
          {allowVideo && heroVideoSrc && (
            <video
              src={heroVideoSrc}
              poster={heroImageSrc}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      {/* Dual Contrast Scrims (exact specification) */}
      <div
        aria-hidden="true"
        className="animate-hero-scrim pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(14,36,28,0.56) 0%, transparent 26%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-hero-scrim pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(15deg, rgba(14,36,28,0.86) 0%, rgba(14,36,28,0.28) 54%, transparent 100%)',
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col justify-end px-5 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="animate-fade-rise-eyebrow font-mono-telemetry mb-5 text-[11px] sm:text-[12px] text-[#C99A3B]">
              NORTHMERE COAST · 18 HOLES · PAR 72
            </p>

            <h1 className="larkmoor-h1 text-[#F4F1E8]">
              <span className="block overflow-hidden pb-1">
                <span className="animate-masked-rise-1 block">The whole course.</span>
              </span>
              <span className="block overflow-hidden pb-4 -mb-2">
                <span className="animate-masked-rise-2 block italic font-medium text-[#F4F1E8]">
                  Yours for the day.
                </span>
              </span>
            </h1>

            <div className="animate-fade-rise-cta mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton variant="brass" onClick={onReserveClick}>
                <span>Reserve the Course</span>
                <ArrowRight className="cta-arrow h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton variant="ghost" onClick={onExploreClick}>
                <span>Explore Holes</span>
              </MagneticButton>
            </div>
          </div>

          {/* Bottom-right Scroll Cue: Vertical Tee-to-Ball Drop Pulse */}
          <a
            href="#formats"
            aria-label="Scroll to tee off — jump to formats"
            className="animate-fade-rise-cue group inline-flex items-center gap-3.5 self-start lg:self-end text-[#A9BDB2] hover:text-[#F4F1E8] transition-colors"
          >
            <div
              aria-hidden="true"
              className="relative flex h-11 w-5 flex-col items-center justify-start pt-1"
            >
              {/* Tee head */}
              <span className="h-[1.5px] w-2.5 bg-[#C99A3B]" />
              {/* Vertical track */}
              <span className="h-8 w-px bg-[#A9BDB2]/35" />
              {/* Dropping golf ball pulse */}
              <span className="animate-tee-ball absolute top-1.5 h-2 w-2 rounded-full bg-[#F4F1E8] shadow-[0_0_8px_rgba(201,154,59,0.55)]" />
            </div>
            <span className="font-mono-telemetry text-[11px] whitespace-nowrap">
              Scroll to tee off
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
