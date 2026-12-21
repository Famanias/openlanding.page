'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';
import { BaroLogo, PressureDialGauge } from './BaroLogo';
import { MagneticButton } from './MagneticButton';
import { validateEmail } from '../lib/cart';
import { ScrollTelemetry } from '../lib/extraction';

interface FooterSectionProps {
  telemetry: ScrollTelemetry;
  configuredTotal: number;
}

export function FooterSection({ telemetry, configuredTotal }: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setErrorMsg('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bottomBar = telemetry.pressureBar > 8.5 ? 9.0 : telemetry.pressureBar;
  const bottomTimer = telemetry.timerSec > 25 ? 28.0 : telemetry.timerSec;
  const bottomYield = telemetry.yieldGrams > 33 ? 36.0 : telemetry.yieldGrams;

  return (
    <footer className="relative bg-[#2C0E16] text-[#FAF6EE] pb-16 sm:pb-0">
      {/* Pre-Footer Conversion Band (#171110 Espresso) */}
      <div className="bg-[#171110] border-t border-b border-[#FAF6EE]/12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-18 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs tracking-[0.1em] text-[#B98332] mb-2">
              BATCH 04 · SEATTLE BENCH-CALIBRATED
            </p>
            <h2
              className="font-display text-[#FAF6EE] leading-[1.04] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
            >
              Ready for effortless <span className="italic">6:30 AM shots?</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#FAF6EE]/70">
              Free White-Glove Delivery · 60-Day Home Trial · 5-Year Parts &amp; Labor Warranty
            </p>
          </div>

          <div className="shrink-0">
            <MagneticButton
              href="#configure"
              variant="primary"
              hoverLabel={
                <>
                  <span>Reserve Batch 04 — ${configuredTotal.toLocaleString()}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </>
              }
            >
              <span>Configure Baro Model 01</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Main 4-Column Coded Footer Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#FAF6EE]/14">
          {/* Col 1: Brand & Assembly Credentials */}
          <div className="lg:col-span-4 space-y-5">
            <BaroLogo size={32} />
            <p className="text-sm text-[#FAF6EE]/75 leading-relaxed max-w-xs">
              Baro Thermal Inc. builds commercial-grade rotary dual-boiler espresso instruments
              sized for architectural residential kitchens.
            </p>
            <div className="font-mono text-[11px] text-[#B98332] tracking-[0.06em] space-y-1">
              <p>SEATTLE WORKSHOP · MILANESE HYDRAULICS</p>
              <p className="text-[#FAF6EE]/55">NSF / UL CERTIFIED · 316L STAINLESS</p>
            </div>
          </div>

          {/* Col 2: Hardware */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs tracking-[0.08em] text-[#FAF6EE]/55 mb-4">
              HARDWARE
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6EE]/85">
              <li>
                <a href="#configure" className="baro-link hover:text-[#B98332]">
                  Model 01 Dual-Boiler
                </a>
              </li>
              <li>
                <a href="#configure" className="baro-link hover:text-[#B98332]">
                  64mm Flat-Burr Grinder
                </a>
              </li>
              <li>
                <a href="#configure" className="baro-link hover:text-[#B98332]">
                  Bottomless Walnut Kit
                </a>
              </li>
              <li>
                <a href="#faq" className="baro-link hover:text-[#B98332]">
                  Water Filter Cartridges
                </a>
              </li>
              <li>
                <a href="#compare" className="baro-link hover:text-[#B98332]">
                  Compare Models
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Ownership */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs tracking-[0.08em] text-[#FAF6EE]/55 mb-4">
              OWNERSHIP
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6EE]/85">
              <li>
                <a href="#faq" className="baro-link hover:text-[#B98332]">
                  60-Day Home Trial
                </a>
              </li>
              <li>
                <a href="#faq" className="baro-link hover:text-[#B98332]">
                  5-Year Warranty
                </a>
              </li>
              <li>
                <a href="#shot-profiler" className="baro-link hover:text-[#B98332]">
                  Dial-In &amp; Recipe Guides
                </a>
              </li>
              <li>
                <a href="#faq" className="baro-link hover:text-[#B98332]">
                  Descaling &amp; Care
                </a>
              </li>
              <li>
                <a href="#reviews" className="baro-link hover:text-[#B98332]">
                  Owner Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Showrooms, Support & Dispatch Signup */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="font-mono text-xs tracking-[0.08em] text-[#FAF6EE]/55 mb-4">
                SHOWROOMS &amp; SUPPORT
              </h3>
              <div className="space-y-1.5 text-sm text-[#FAF6EE]/85">
                <p>
                  <a
                    href="mailto:concierge@barothermal.example"
                    className="baro-link hover:text-[#B98332]"
                  >
                    concierge@barothermal.example
                  </a>
                </p>
                <p className="font-mono text-xs text-[#FAF6EE]/75 tabular-nums">(206) 555-0148</p>
                <p className="text-xs text-[#FAF6EE]/65 pt-1">
                  514 E Pine St, Seattle, WA · Via Solferino 18, Milan
                </p>
              </div>
            </div>

            {/* Barista Dial-In Dispatch Inline Signup */}
            <div className="pt-4 border-t border-[#FAF6EE]/12">
              <label
                htmlFor="dispatch-email"
                className="block font-mono text-[11px] tracking-[0.06em] text-[#B98332] mb-2.5"
              >
                BARISTA DIAL-IN FIELD GUIDE &amp; ROAST DISPATCH
              </label>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-3 px-4 bg-[#2A5E4B] text-[#FAF6EE] font-mono text-xs tracking-[0.06em] flex items-center gap-2.5"
                >
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>DIAL-IN FIELD GUIDE SENT</span>
                </div>
              ) : (
                <form onSubmit={handleDispatchSubmit} noValidate className="space-y-2">
                  <div className="flex items-stretch border border-[#FAF6EE]/24 bg-[#1D090F] focus-within:border-[#B98332]">
                    <input
                      id="dispatch-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="your@email.com"
                      aria-invalid={Boolean(errorMsg)}
                      aria-describedby={errorMsg ? 'dispatch-email-error' : undefined}
                      className="flex-1 min-w-0 bg-transparent px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#FAF6EE]/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-[#FAF6EE] text-[#171110] hover:bg-[#B98332] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      Send Guide
                    </button>
                  </div>
                  {errorMsg && (
                    <p
                      id="dispatch-email-error"
                      role="alert"
                      className="text-xs text-[#F48C7E]"
                    >
                      {errorMsg}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Oversized Coded Architectural BARO Wordmark */}
        <div className="py-10 sm:py-12 border-b border-[#FAF6EE]/14 overflow-hidden select-none">
          <div className="flex items-baseline justify-between gap-4">
            <span
              className="font-display text-[#FAF6EE] leading-[0.84] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(4.5rem, 15.5vw, 13.5rem)' }}
            >
              BARO
            </span>
            <span className="hidden md:block font-mono text-xs text-[#FAF6EE]/45 tracking-[0.1em] text-right">
              MODEL 01 · ROTARY DUAL-BOILER
              <br />
              HAND-CALIBRATED TO 9.0 BAR
            </span>
          </div>
        </div>

        {/* Bottom Extraction Readout + Copyright + Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF6EE]/65">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono tabular-nums">
            <span className="inline-flex items-center gap-2 text-[#FAF6EE]">
              <PressureDialGauge pressureBar={bottomBar} size={18} />
              <span>{bottomBar.toFixed(1)} BAR</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>93.0 °C</span>
            <span aria-hidden="true">·</span>
            <span>{bottomTimer.toFixed(1)} s</span>
            <span aria-hidden="true">·</span>
            <span>{bottomYield.toFixed(1)} g</span>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-6">
            <span>© {year} Baro Thermal Inc.</span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="baro-link inline-flex items-center gap-1.5 text-[#FAF6EE] hover:text-[#B98332] font-mono text-xs cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
