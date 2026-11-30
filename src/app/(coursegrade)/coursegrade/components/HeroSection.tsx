'use client';

import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Crosshair } from 'lucide-react';
import { useMagnetic } from '../hooks/use-magnetic';

interface HeroSectionProps {
  onBookWalk: () => void;
  onSimulateRunoff: () => void;
}

export function HeroSection({ onBookWalk, onSimulateRunoff }: HeroSectionProps) {
  const [elevCount, setElevCount] = useState(4.2);
  const magneticCta = useMagnetic<HTMLButtonElement>(10);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    let rafId = 0;
    const startDelay = 580;
    const duration = 640;
    const t0 = performance.now() + startDelay;

    const tick = (now: number) => {
      if (now < t0) {
        setElevCount(0);
        rafId = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(1, (now - t0) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setElevCount(Number((4.2 * eased).toFixed(1)));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      id="top"
      aria-label="Course & Grade Flagship Overview"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#131714] text-[#F5F3EE]"
    >
      <div className="hero-stage relative flex min-h-[100svh] flex-col justify-between">
        {/* Full-Bleed Terrace Photography with Transit Shutter Unclip + Parallax */}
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
          {/* Measured Multi-Stop Scrim for WCAG AA Contrast at Top Masthead & Bottom Dock */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#131714]/88 via-[#131714]/38 to-[#131714]/92"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#131714]/70 via-[#131714]/20 to-transparent"
          />
        </div>

        {/* Scroll-linked Hero Exit Dimming Veil */}
        <div
          aria-hidden="true"
          className="hero-exit-veil pointer-events-none absolute inset-0 z-10 bg-[#131714]"
        />

        {/* Global [X] Grade Laser Rotary Transit Overlay */}
        <div
          aria-hidden="true"
          className="grade-laser-overlay pointer-events-none absolute inset-0 z-20"
        >
          <div
            className="absolute left-0 right-0 top-[54%] h-[1.5px] bg-[#B8532A] shadow-[0_0_12px_rgba(184,83,42,0.95)]"
            style={{ transform: 'rotate(2.4deg)' }}
          />
          <div className="absolute left-6 sm:left-10 top-[50%] inline-flex items-center gap-2 border border-[#B8532A] bg-[#131714]/90 px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-[#F5F3EE] tabular-nums">
            <Crosshair className="h-3.5 w-3.5 text-[#B8532A]" />
            ROTARY DATUM · 2.4% FOUNDATION-AWAY SLOPE →
          </div>
          <div className="absolute right-6 sm:right-10 top-[58%] border border-[#F5F3EE]/30 bg-[#131714]/85 px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] text-[#E6E4DC] tabular-nums">
            SUBGRADE CUT: -10.5&quot; · 8&quot; WASHED #57 GRANITE
          </div>
        </div>

        {/* Top Masthead Safe-Zone */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 pt-24 sm:px-6 sm:pt-28 lg:px-10 lg:pt-28">
          <p className="hero-dock-enter font-mono text-[11px] sm:text-[12px] tracking-[0.12em] uppercase text-[#E6E4DC]/90 tabular-nums">
            01 · Asheville, NC · Charlottesville, VA — Licensed Hardscape &amp; Storm Grading · NC LGC #84192
          </p>

          <h1 className="mt-4 max-w-[1060px] font-serif text-[clamp(2.4rem,5.2vw,4.95rem)] font-bold leading-[0.98] tracking-[-0.028em] text-[#F5F3EE] [text-wrap:balance]">
            <span className="block overflow-clip pb-1">
              <span className="hero-mask-line" style={{ '--line': 0 } as React.CSSProperties}>
                Yards graded to outlast
              </span>
            </span>
            <span className="block overflow-clip pb-1">
              <span className="hero-mask-line" style={{ '--line': 1 } as React.CSSProperties}>
                the hundred-year rain,
              </span>
            </span>
            <span className="block overflow-clip pb-1">
              <span className="hero-mask-line" style={{ '--line': 2 } as React.CSSProperties}>
                built <em className="font-semibold italic text-[#E6E4DC]">from the stone down.</em>
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom Viewport Dock (2-Column Anchored inside 100svh) */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 pt-10 pb-20 sm:px-6 md:pb-10 lg:px-10 lg:pb-12">
          <div className="hero-dock-enter border-t border-[#F5F3EE]/18 pt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            {/* Left: Value Prop + Primary & Secondary Actions */}
            <div className="lg:col-span-7 space-y-6">
              <p className="max-w-[58ch] text-[15px] sm:text-[17px] leading-[1.58] text-[#E6E4DC]/92">
                Dry-laid Appalachian retaining walls, thermal bluestone terraces, and #57
                open-graded French drains—laser-pitched away from your foundation with zero
                standing water.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookWalk}
                  onMouseMove={magneticCta.onMouseMove}
                  onMouseLeave={magneticCta.onMouseLeave}
                  className="btn-terracotta hero-cta-wipe inline-flex items-center justify-center bg-[#B8532A] px-6 py-3.5 text-[14px] font-semibold tracking-[0.015em] text-[#F5F3EE] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="btn-roll-wrap">
                    <span className="btn-roll-label">
                      Book Laser Site Walk <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="btn-roll-label" aria-hidden="true">
                      Book Laser Site Walk <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onSimulateRunoff}
                  className="inline-flex items-center justify-center gap-2 border border-[#F5F3EE]/35 bg-[#131714]/55 px-5 py-3.5 text-[14px] font-medium text-[#F5F3EE] transition-colors duration-200 hover:border-[#F5F3EE] hover:bg-[#131714]/85 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Simulate Your Yard Runoff
                </button>
              </div>
            </div>

            {/* Right: Subgrade Datum Telemetry Card */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-[440px] border border-[#F5F3EE]/18 bg-[#131714]/78 backdrop-blur-md p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-[#F5F3EE]/14 pb-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-[#E6E4DC]/80">
                  <span>Subgrade Datum Readout</span>
                  <span className="text-[#B8532A]">VA Class A #2705-194032</span>
                </div>
                <dl className="mt-3.5 grid grid-cols-3 gap-3 font-mono tabular-nums">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/65">
                      Elev Benchmark
                    </dt>
                    <dd className="mt-1 text-[15px] sm:text-[16px] font-bold text-[#F5F3EE]">
                      <span className="sr-only">+4.2 FT</span>
                      <span aria-hidden="true">+{elevCount.toFixed(1)} FT</span>
                    </dd>
                  </div>
                  <div className="border-l border-[#F5F3EE]/14 pl-3">
                    <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/65">
                      Foundation Pitch
                    </dt>
                    <dd className="mt-1 text-[15px] sm:text-[16px] font-bold text-[#F5F3EE]">
                      2.4% AWAY
                    </dd>
                  </div>
                  <div className="border-l border-[#F5F3EE]/14 pl-3">
                    <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/65">
                      Open Base
                    </dt>
                    <dd className="mt-1 text-[15px] sm:text-[16px] font-bold text-[#F5F3EE]">
                      8&quot; #57
                    </dd>
                  </div>
                </dl>
                <div className="mt-3.5 flex items-center justify-between border-t border-[#F5F3EE]/14 pt-2.5 font-mono text-[11px] text-[#E6E4DC]/75">
                  <span>Press [X] to project rotary transit plane</span>
                  <button
                    type="button"
                    onClick={onSimulateRunoff}
                    className="inline-flex items-center gap-1 text-[#F5F3EE] hover:text-[#B8532A] transition-colors cursor-pointer"
                  >
                    SCROLL <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
