'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, Check, Send } from 'lucide-react';
import { Logo } from './Logo';
import { validateWashoutContact } from '../lib/estimator';

interface FooterSectionProps {
  onNavigate: (href: string) => void;
  onOpenSampleBag: () => void;
}

export function FooterSection({ onNavigate, onOpenSampleBag }: FooterSectionProps) {
  const [estClock, setEstClock] = useState('--:--:-- EST');
  const [currentYear, setCurrentYear] = useState(2026);
  const [washoutContact, setWashoutContact] = useState('');
  const [washoutError, setWashoutError] = useState('');
  const [washoutLogged, setWashoutLogged] = useState(false);

  useEffect(() => {
    const formatEst = () => {
      try {
        const now = new Date();
        setCurrentYear(now.getFullYear());
        const str = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/New_York',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setEstClock(`${str} EST`);
      } catch {
        setEstClock('09:42:00 EST');
      }
    };
    const initId = window.setTimeout(formatEst, 0);
    const id = window.setInterval(formatEst, 1000);
    return () => {
      window.clearTimeout(initId);
      window.clearInterval(id);
    };
  }, []);

  const handleWashoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateWashoutContact(washoutContact);
    if (!res.valid) {
      setWashoutError(res.error || 'Enter a valid phone or email.');
      return;
    }
    setWashoutError('');
    setWashoutLogged(true);
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      aria-label="Course & Grade Footer"
      className="relative z-20 bg-[#131714] text-[#F5F3EE] border-t border-[#F5F3EE]/14 pb-20 md:pb-0"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-10 sm:px-6 lg:px-10 lg:pt-20">
        {/* Top 4-Column Architectural Doormat */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand Summary + Coded License Micro-Badge */}
          <div className="lg:col-span-4 space-y-5">
            <Logo tone="light" showWordmark />
            <p className="max-w-[38ch] text-[14px] leading-[1.64] text-[#E6E4DC]/78">
              Architectural dry-stone retaining walls, thermal Pennsylvania bluestone terraces,
              and #57 open-graded storm drainage across Western North Carolina and Central
              Virginia.
            </p>
            <div className="border-t border-[#F5F3EE]/14 pt-3 font-mono text-[10px] tracking-[0.09em] uppercase text-[#E6E4DC]/80 tabular-nums">
              NC LGC #84192 · VA CLASS A #2705-194032 · ICPI PERMEABLE
            </div>
          </div>

          {/* Col 2: Design-Build Scopes */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E6E4DC]/60">
              Design-Build Scopes
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#E6E4DC]/85">
              <li>
                <a
                  href="#scopes"
                  onClick={(e) => handleLink(e, '#scopes')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  Dry-Stone Retaining Walls
                </a>
              </li>
              <li>
                <a
                  href="#scopes"
                  onClick={(e) => handleLink(e, '#scopes')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  Thermal Bluestone Patios
                </a>
              </li>
              <li>
                <a
                  href="#scopes"
                  onClick={(e) => handleLink(e, '#scopes')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  French Drains &amp; Swales
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSampleBag}
                  className="link-datum inline-block text-left hover:text-[#F5F3EE] cursor-pointer"
                >
                  $65 Stone Sample Box
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Subgrade Specs */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E6E4DC]/60">
              Subgrade Specs
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#E6E4DC]/85">
              <li>
                <a
                  href="#runoff-lab"
                  onClick={(e) => handleLink(e, '#runoff-lab')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  #57 Open-Base Standard
                </a>
              </li>
              <li>
                <a
                  href="#masonry"
                  onClick={(e) => handleLink(e, '#masonry')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  2.4% Grade Guide
                </a>
              </li>
              <li>
                <a
                  href="#surveys"
                  onClick={(e) => handleLink(e, '#surveys')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  15-Yr Settling Bond
                </a>
              </li>
              <li>
                <a
                  href="#estimator"
                  onClick={(e) => handleLink(e, '#estimator')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  Instant Yard Estimator
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Storm Washout Priority Callback */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B8532A]">
              Storm Washout Priority
            </h3>
            <p className="text-[13px] leading-[1.6] text-[#E6E4DC]/78">
              Active wall bulge, foundation seepage, or post-storm hillside washout? Leave a
              direct phone or email for rapid field triage.
            </p>

            {washoutLogged ? (
              <div
                data-testid="washout-confirmed"
                className="inline-flex items-center gap-2 border border-[#2B6E4F] bg-[#2B6E4F]/20 px-4 py-2.5 font-mono text-[12px] font-semibold tracking-[0.08em] text-[#4BA67A]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>SURVEY LOGGED · PRIORITY DISPATCH</span>
              </div>
            ) : (
              <form onSubmit={handleWashoutSubmit} noValidate className="space-y-2">
                <div className="flex items-stretch gap-2">
                  <label htmlFor="washout-contact-input" className="sr-only">
                    Phone or email for emergency washout callback
                  </label>
                  <input
                    id="washout-contact-input"
                    type="text"
                    value={washoutContact}
                    onChange={(e) => {
                      setWashoutContact(e.target.value);
                      if (washoutError) setWashoutError('');
                    }}
                    placeholder="Phone or email for callback"
                    className="min-w-0 flex-1 border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 text-[13px] text-[#F5F3EE] placeholder:text-[#E6E4DC]/40"
                  />
                  <button
                    type="submit"
                    aria-label="Log priority storm washout callback"
                    className="inline-flex items-center gap-1.5 border border-[#B8532A] bg-[#B8532A] px-4 py-2.5 text-[12px] font-semibold text-[#F5F3EE] transition-colors hover:bg-[#9A411E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Log</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                {washoutError && (
                  <p role="alert" className="font-mono text-[11px] text-[#E8835B]">
                    {washoutError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Middle Telemetry Rule: Live Client-Computed EST Clocks + Infiltration Readout */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-y border-[#F5F3EE]/14 py-4 font-mono text-[11px] tracking-[0.07em] uppercase text-[#E6E4DC]/80 tabular-nums">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>ASHEVILLE · {estClock}</span>
            <span className="text-[#F5F3EE]/25" aria-hidden="true">|</span>
            <span>CHARLOTTESVILLE · {estClock}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#4BA67A]">
            <span>PERCOLATION · 14.8 IN/HR VERIFIED</span>
            <span className="text-[#F5F3EE]/25" aria-hidden="true">·</span>
            <span>0.0 IN PONDING</span>
          </div>
        </div>

        {/* Bottom Oversized Coded Typographic Centerpiece (100% HTML/CSS, ZERO Images) */}
        <div className="mt-10 overflow-hidden">
          <p
            aria-hidden="true"
            className="group select-none font-serif text-[clamp(2.15rem,9.1vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.03em] text-[#F5F3EE] transition-[letter-spacing] duration-500 hover:tracking-[-0.015em] text-center whitespace-nowrap"
          >
            COURSE &amp; GRADE
          </p>
        </div>

        {/* Legal & Back to Top Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/14 pt-6 font-mono text-[11px] text-[#E6E4DC]/65">
          <p>© {currentYear} Course &amp; Grade Masonry &amp; Grading LLC · Asheville, NC &amp; Charlottesville, VA</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[#F5F3EE] hover:text-[#B8532A] transition-colors uppercase tracking-[0.08em] cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
