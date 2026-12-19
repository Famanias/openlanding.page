'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';
import { Logo } from '../components/Logo';
import { CabinId, SpecSheetDocument } from '../lib/thermal-config';

interface CodedFooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectCabinForConfig: (cabinId: CabinId) => void;
  onOpenSpecSheet: (sheetId: SpecSheetDocument['id']) => void;
}

interface WorkshopClocks {
  duluth: string;
  helsinki: string;
}

function getWorkshopClocks(): WorkshopClocks {
  const now = new Date();
  const formatZone = (timeZone: string) => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
    } catch {
      return '08:00:00';
    }
  };

  return {
    duluth: formatZone('America/Chicago'),
    helsinki: formatZone('Europe/Helsinki'),
  };
}

export function CodedFooter({
  onNavigate,
  onSelectCabinForConfig,
  onOpenSpecSheet,
}: CodedFooterProps) {
  const [clocks, setClocks] = useState<WorkshopClocks>({
    duluth: '08:00:00',
    helsinki: '16:00:00',
  });
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [dispatchError, setDispatchError] = useState('');
  const [dispatched, setDispatched] = useState(false);

  useEffect(() => {
    setClocks(getWorkshopClocks());
    const intervalId = window.setInterval(() => {
      setClocks(getWorkshopClocks());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = dispatchEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setDispatchError('Enter a valid email address for the 2026 lookbook.');
      return;
    }
    setDispatchError('');
    setDispatched(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      aria-label="Löyly & Alder Site Footer"
      className="relative bg-[#121110] text-[#F6F2EB] pt-20 sm:pt-24 pb-10 border-t border-[#F6F2EB]/14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top 4-Column Architectural Doormat */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          {/* Col 1: Brand Summary + Coded UL 875 · FSC Nordic Timber Micro-Badge */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <Logo size={28} className="text-[#F6F2EB]" />
              <span className="font-mono text-[13px] font-semibold tracking-[0.22em] uppercase">
                Löyly &amp; Alder
              </span>
            </div>

            <p className="text-[14px] leading-[1.7] text-[#F6F2EB]/72 max-w-sm">
              Panoramic thermowood saunas, cast-stone olivine stoves, and four-season cold-plunge
              decks built in Duluth, Minnesota and designed with our Helsinki hearth studio.
            </p>

            {/* Coded Architectural Certification Micro-Badge (HTML/CSS only) */}
            <div className="inline-grid grid-cols-2 border border-[#F6F2EB]/18 font-mono text-[11px] tracking-[0.12em] uppercase">
              <div className="px-3.5 py-2 border-r border-[#F6F2EB]/18 text-[#F6F2EB]">
                UL 875 Listed
              </div>
              <div className="px-3.5 py-2 text-[#7BC4D4]">FSC Nordic Timber</div>
            </div>
          </div>

          {/* Col 2: Cabins & Plunges */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#85807A]">
              Cabins &amp; Plunges
            </h3>
            <ul className="space-y-3 text-[14px] text-[#F6F2EB]/82">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCabinForConfig('kuru')}
                  className="link-draw hover:text-[#F6F2EB] cursor-pointer"
                >
                  Kuru 2-Person Cube
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCabinForConfig('savu')}
                  className="link-draw hover:text-[#F6F2EB] cursor-pointer"
                >
                  Savu 4-Person Panoramic
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCabinForConfig('sisu')}
                  className="link-draw hover:text-[#F6F2EB] cursor-pointer"
                >
                  Sisu 6P + Cold Plunge
                </button>
              </li>
              <li>
                <a
                  href="#thermal-lab"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('thermal-lab');
                  }}
                  className="link-draw hover:text-[#F6F2EB]"
                >
                  Thermal Contrast Lab
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Site Prep & Specs (Real Spec Sheet Drawers) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#85807A]">
              Site Prep &amp; Specs
            </h3>
            <ul className="space-y-3 text-[14px] text-[#F6F2EB]/82">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSpecSheet('piers')}
                  className="link-draw hover:text-[#F6F2EB] cursor-pointer"
                >
                  Helical Pier Guide (14 cm)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSpecSheet('wiring')}
                  className="link-draw hover:text-[#F6F2EB] cursor-pointer"
                >
                  240V Wiring &amp; Chiller Sheet
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSpecSheet('stove')}
                  className="link-draw hover:text-[#F6F2EB] cursor-pointer"
                >
                  Olivine Stone &amp; Stove Care
                </button>
              </li>
              <li>
                <a
                  href="#installations"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('installations');
                  }}
                  className="link-draw hover:text-[#F6F2EB]"
                >
                  Commissioned Site Dossiers
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Print Lookbook & Dispatch */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#85807A]">
              Print Lookbook &amp; Dispatch
            </h3>
            <p className="text-[13px] leading-[1.6] text-[#F6F2EB]/72">
              Receive the 2026 timber monograph, seasonal build calendar, and Lake Superior open-yard
              dates.
            </p>

            {dispatched ? (
              <div
                data-testid="footer-dispatch-confirmed"
                role="status"
                aria-live="polite"
                className="flex items-center gap-2.5 border border-[#2B7A8C] bg-[#2B7A8C]/18 px-4 py-3 font-mono text-[12px] tracking-[0.1em] uppercase text-[#7BC4D4]"
              >
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Catalog Dispatched</span>
              </div>
            ) : (
              <form onSubmit={handleDispatchSubmit} noValidate className="space-y-2.5">
                <label htmlFor="lookbook-email" className="sr-only">
                  Email address for print lookbook dispatch
                </label>
                <div className="flex border border-[#F6F2EB]/22 focus-within:border-[#D45B2A] transition-colors">
                  <input
                    id="lookbook-email"
                    type="email"
                    placeholder="architect@studio.com"
                    value={dispatchEmail}
                    onChange={(e) => {
                      setDispatchEmail(e.target.value);
                      if (dispatchError) setDispatchError('');
                    }}
                    className="flex-1 min-w-0 bg-[#1C1A18] px-3.5 py-2.5 text-[13px] text-[#F6F2EB] placeholder:text-[#85807A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Request print lookbook dispatch"
                    className="px-4 py-2.5 bg-[#D45B2A] text-[#F6F2EB] hover:bg-[#F6F2EB] hover:text-[#121110] transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                {dispatchError && (
                  <p role="alert" className="text-[12px] text-[#F09A75]">
                    {dispatchError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Middle Telemetry Rule: Live Duluth & Helsinki Clocks + Thermal Cycle Completion */}
        <div className="border-y border-[#F6F2EB]/14 py-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[12px] tracking-[0.12em] uppercase tabular-nums">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#F6F2EB]/82">
            <span>
              <span className="text-[#85807A]">Duluth CST </span>
              <span data-testid="clock-duluth">{clocks.duluth}</span>
            </span>
            <span className="text-[#F6F2EB]/25" aria-hidden="true">
              ·
            </span>
            <span>
              <span className="text-[#85807A]">Helsinki EET </span>
              <span data-testid="clock-helsinki">{clocks.helsinki}</span>
            </span>
          </div>

          <div className="text-[#7BC4D4]">
            Cycle Complete · 3.8 °C Recovery
          </div>
        </div>

        {/* Bottom Oversized Coded Typographic Centerpiece (100% HTML/CSS, Zero Images) */}
        <div className="py-10 sm:py-14 select-none overflow-hidden">
          <div
            aria-label="Löyly & Alder"
            className="font-display font-light text-[#F6F2EB] leading-[0.88] tracking-[-0.03em] hover:tracking-[-0.012em] transition-[letter-spacing] duration-500 text-center whitespace-nowrap"
            style={{ fontSize: 'clamp(2.9rem, 11.4vw, 10.6rem)' }}
          >
            LÖYLY &amp; ALDER
          </div>
        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="pt-6 border-t border-[#F6F2EB]/14 flex flex-wrap items-center justify-between gap-4 text-[12px] font-mono text-[#85807A]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© 2026 Löyly &amp; Alder Architectural Saunas LLC</span>
            <span aria-hidden="true">·</span>
            <span>Duluth Timber Hall · Helsinki Hearth Studio</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-[#F6F2EB]/82 hover:text-[#F6F2EB] tracking-[0.12em] uppercase cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
