'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../lib/larkmoor-data';
import { ContourRule } from './Reveal';
import { FooterGolfGame } from './FooterGolfGame';

export function FooterSection() {
  const scrollToHero = () => {
    const hero = document.getElementById('hero');
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="footer"
      className="bg-[#0E241C] text-[#F4F1E8] pt-16 pb-12 sm:pt-24 sm:pb-14 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 lg:pr-24">
        <ContourRule tone="dark" className="mb-12 sm:mb-16" />

        {/* Full 3D Three.js Coastal Par-3 Golf Experience inline above the LARKMOOR wordmark */}
        <FooterGolfGame />

        {/* Oversized Wordmark settling cleanly via GPU transform + opacity (never letter-spacing) */}
        <div className="py-6 sm:py-10">
          <p
            data-parallax="footer-wordmark"
            className="font-display font-medium uppercase leading-[0.88] text-[#F4F1E8] tracking-[0.06em] select-none will-change-transform"
            style={{
              fontSize: 'clamp(3.2rem, 11vw, 9.5rem)',
            }}
          >
            {BRAND.name}
          </p>
        </div>

        {/* Single Utility Row */}
        <div className="mt-10 flex flex-col gap-6 border-t border-[#244839] pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-telemetry text-[11px] text-[#A9BDB2]">
            <span>{BRAND.address}</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${BRAND.email}`}
              className="larkmoor-link text-[#F4F1E8] hover:text-[#C99A3B] transition-colors"
            >
              {BRAND.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>{BRAND.phone}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="larkmoor-link text-[13px] text-[#A9BDB2] hover:text-[#F4F1E8] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={scrollToHero}
              className="larkmoor-tactile inline-flex items-center gap-2 border border-[#244839] bg-[#163529] px-3.5 py-2 font-mono-telemetry text-[11px] text-[#C99A3B] hover:border-[#C99A3B] hover:text-[#F4F1E8] whitespace-nowrap cursor-pointer"
            >
              <span>Back to Hole 01</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
