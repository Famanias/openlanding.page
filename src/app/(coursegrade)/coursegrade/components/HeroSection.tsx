'use client';

import React from 'react';
import { ArrowRight, Crosshair } from 'lucide-react';
import { useMagnetic } from '../hooks/use-magnetic';

interface HeroSectionProps {
  onBookWalk: () => void;
  onSimulateRunoff: () => void;
}

export function HeroSection({ onBookWalk, onSimulateRunoff }: HeroSectionProps) {
  const magneticCta = useMagnetic<HTMLButtonElement>(10);

  return (
    <section
      id="top"
      aria-label="Course & Grade Overview"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#131714] text-[#F5F3EE]"
    >
      <div className="hero-stage relative flex min-h-[100svh] flex-col justify-between">
        {/* Full-Bleed Terrace Photography */}
        <div className="hero-bg-media hero-shutter pointer-events-none absolute inset-0 z-0">
          <img
            src="/templates/coursegrade/hero-bluestone-terrace.jpg"
            alt="Pennsylvania thermal bluestone terrace stepped into a wooded Appalachian hillside with dry-laid fieldstone retaining walls at dusk"
            data-prompt="Wide architectural photograph at golden blue-hour dusk of a hand-laid Pennsylvania thermal bluestone terrace stepped into a hillside with a low dry-stacked Appalachian fieldstone retaining wall."
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#131714]/82 via-[#131714]/28 to-[#131714]/90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#131714]/64 via-[#131714]/18 to-transparent"
          />
        </div>

        <div
          aria-hidden="true"
          className="hero-exit-veil pointer-events-none absolute inset-0 z-10 bg-[#131714]"
        />

        {/* Global [X] Grade Laser Overlay */}
        <div
          aria-hidden="true"
          className="grade-laser-overlay pointer-events-none absolute inset-0 z-20"
        >
          <div
            className="absolute left-0 right-0 top-[54%] h-[1.5px] bg-[#B8532A] shadow-[0_0_12px_rgba(184,83,42,0.95)]"
            style={{ transform: 'rotate(2.4deg)' }}
          />
          <div className="absolute left-6 sm:left-10 top-[50%] inline-flex items-center gap-2 border border-[#B8532A] bg-[#131714]/90 px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] text-[#F5F3EE] tabular-nums">
            <Crosshair className="h-3.5 w-3.5 text-[#B8532A]" />
            2.4% PITCH AWAY →
          </div>
          <div className="absolute right-6 sm:right-10 top-[58%] border border-[#F5F3EE]/30 bg-[#131714]/85 px-2.5 py-1 font-mono text-[11px] tracking-[0.05em] text-[#E6E4DC] tabular-nums">
            -10.5&quot; CUT · 8&quot; #57 GRANITE
          </div>
        </div>

        {/* Display Headline */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 pt-28 sm:px-6 sm:pt-32 lg:px-10 lg:pt-36">
          <h1 className="max-w-[960px] font-serif text-[clamp(2.75rem,6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.028em] text-[#F5F3EE] [text-wrap:balance]">
            <span className="block overflow-clip pb-1">
              <span className="hero-mask-line" style={{ '--line': 0 } as React.CSSProperties}>
                Graded to outlast
              </span>
            </span>
            <span className="block overflow-clip pb-1">
              <span className="hero-mask-line" style={{ '--line': 1 } as React.CSSProperties}>
                <em className="font-semibold italic text-[#E6E4DC]">the hundred-year rain.</em>
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom Dock */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 pt-10 pb-24 sm:px-6 md:pb-12 lg:px-10 lg:pb-14">
          <div className="hero-dock-enter flex flex-col gap-6 border-t border-[#F5F3EE]/18 pt-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <p className="max-w-[44ch] text-[16px] sm:text-[18px] leading-[1.5] text-[#F5F3EE]/92">
                Dry-stone walls, thermal bluestone terraces, and permeable storm grading.
              </p>
              <p className="text-[13px] text-[#E6E4DC]/75">
                Asheville, NC &amp; Charlottesville, VA
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBookWalk}
                onMouseMove={magneticCta.onMouseMove}
                onMouseLeave={magneticCta.onMouseLeave}
                className="btn-terracotta hero-cta-wipe inline-flex items-center justify-center bg-[#B8532A] px-6 py-3.5 text-[14px] font-semibold tracking-[0.015em] text-[#F5F3EE] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="btn-roll-wrap">
                  <span className="btn-roll-label">
                    Book Site Walk <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="btn-roll-label" aria-hidden="true">
                    Book Site Walk <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={onSimulateRunoff}
                className="inline-flex items-center justify-center border border-[#F5F3EE]/35 bg-[#131714]/55 px-5 py-3.5 text-[14px] font-medium text-[#F5F3EE] transition-colors duration-200 hover:border-[#F5F3EE] hover:bg-[#131714]/85 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Test Runoff
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
