'use client';

import React, { useState } from 'react';
import { ArrowUp, Check, Send } from 'lucide-react';
import { Logo } from './Logo';
import { validateWashoutContact } from '../lib/estimator';

interface FooterSectionProps {
  onNavigate: (href: string) => void;
  onOpenSampleBag: () => void;
}

export function FooterSection({ onNavigate, onOpenSampleBag }: FooterSectionProps) {
  const [washoutContact, setWashoutContact] = useState('');
  const [washoutError, setWashoutError] = useState('');
  const [washoutLogged, setWashoutLogged] = useState(false);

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
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-10 sm:px-6 lg:px-10 lg:pt-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Brand & Licenses */}
          <div className="md:col-span-4 space-y-3">
            <Logo tone="light" showWordmark />
            <p className="text-[14px] text-[#E6E4DC]/80">
              Asheville, NC &amp; Charlottesville, VA
            </p>
            <p className="font-mono text-[11px] text-[#E6E4DC]/65 tabular-nums">
              NC LGC #84192 · VA Class A #2705-194032
            </p>
          </div>

          {/* Single Consolidated Navigation Grid */}
          <nav aria-label="Footer navigation" className="md:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px] text-[#E6E4DC]/85">
              <li>
                <a
                  href="#runoff-lab"
                  onClick={(e) => handleLink(e, '#runoff-lab')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  Runoff Lab
                </a>
              </li>
              <li>
                <a
                  href="#scopes"
                  onClick={(e) => handleLink(e, '#scopes')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  Scopes
                </a>
              </li>
              <li>
                <a
                  href="#masonry"
                  onClick={(e) => handleLink(e, '#masonry')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  Craft
                </a>
              </li>
              <li>
                <a
                  href="#surveys"
                  onClick={(e) => handleLink(e, '#surveys')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  Field Surveys
                </a>
              </li>
              <li>
                <a
                  href="#estimator"
                  onClick={(e) => handleLink(e, '#estimator')}
                  className="link-datum inline-block hover:text-[#F5F3EE]"
                >
                  Estimator
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSampleBag}
                  className="link-datum inline-block text-left hover:text-[#F5F3EE] cursor-pointer"
                >
                  Sample Box ($65)
                </button>
              </li>
            </ul>
          </nav>

          {/* Urgent Storm Washout Callback */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-[13px] font-medium text-[#E6E4DC]">
              Active wall bulge or storm washout?
            </p>

            {washoutLogged ? (
              <div
                data-testid="washout-confirmed"
                className="inline-flex items-center gap-2 border border-[#2B6E4F] bg-[#2B6E4F]/20 px-4 py-2 font-mono text-[12px] font-semibold text-[#4BA67A]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Priority callback logged</span>
              </div>
            ) : (
              <form onSubmit={handleWashoutSubmit} noValidate className="space-y-1.5">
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
                    placeholder="Phone or email"
                    className="min-w-0 flex-1 border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2 text-[13px] text-[#F5F3EE] placeholder:text-[#E6E4DC]/55"
                  />
                  <button
                    type="submit"
                    aria-label="Log priority storm washout callback"
                    className="inline-flex items-center gap-1.5 border border-[#B8532A] bg-[#B8532A] px-4 py-2 text-[12px] font-semibold text-[#F5F3EE] transition-colors hover:bg-[#9A411E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Send</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                {washoutError && (
                  <p role="alert" className="text-[12px] text-[#E8835B]">
                    {washoutError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Monumental Typographic Centerpiece */}
        <div className="mt-12 overflow-hidden border-t border-[#F5F3EE]/14 pt-10">
          <p
            aria-hidden="true"
            className="select-none font-serif text-[clamp(2.15rem,9.1vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.03em] text-[#F5F3EE] transition-[letter-spacing] duration-500 hover:tracking-[-0.015em] text-center whitespace-nowrap"
          >
            COURSE &amp; GRADE
          </p>
        </div>

        {/* Legal & Back to Top */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/14 pt-5 text-[12px] text-[#E6E4DC]/70">
          <p>© 2026 Course &amp; Grade LLC</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 font-medium text-[#F5F3EE] hover:text-[#B8532A] transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
