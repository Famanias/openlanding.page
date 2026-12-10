'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import SabineLogo from './SabineLogo';

interface FooterSectionProps {
  onOpenBag: () => void;
}

export default function FooterSection({ onOpenBag }: FooterSectionProps) {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      aria-label="Sabine Pan Co. footer"
      className="bg-[#121113] text-[#F5F1E9] border-t border-[#F5F1E9]/14 pt-14 pb-24 md:pb-12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean 3-Column Navigation & Workshop Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-12 border-b border-[#F5F1E9]/14">
          <div className="space-y-3.5">
            <h3 className="font-foundry-mono text-xs font-bold tracking-[0.12em] uppercase text-[#C88A1E]">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E9E2D4]/85">
              <li>
                <a href="#shop" className="sabine-link hover:text-[#F5F1E9]">
                  The Original 11&quot; Skillet ($225)
                </a>
              </li>
              <li>
                <a href="#shop" className="sabine-link hover:text-[#F5F1E9]">
                  The Original Complete Set ($320)
                </a>
              </li>
              <li>
                <a href="#shop" className="sabine-link hover:text-[#F5F1E9]">
                  Companion Gear
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="sabine-link hover:text-[#F5F1E9] cursor-pointer"
                >
                  Open Bag
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3.5">
            <h3 className="font-foundry-mono text-xs font-bold tracking-[0.12em] uppercase text-[#C88A1E]">
              Workshop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E9E2D4]/85">
              <li>
                <a
                  href="#gilmer-shop"
                  className="sabine-link hover:text-[#F5F1E9]"
                >
                  Gilmer Foundry
                </a>
              </li>
              <li>
                <a
                  href="#field-journal"
                  className="sabine-link hover:text-[#F5F1E9]"
                >
                  Field Journal
                </a>
              </li>
              <li>
                <a href="#order" className="sabine-link hover:text-[#F5F1E9]">
                  Lifetime Guarantee
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3.5">
            <div className="flex items-center gap-2.5">
              <SabineLogo tone="light" className="w-6 h-6 shrink-0" />
              <h3 className="font-foundry-mono text-xs font-bold tracking-[0.12em] uppercase text-[#C88A1E]">
                Gilmer, East Texas
              </h3>
            </div>
            <address className="not-italic space-y-1.5 text-sm text-[#B8AFA5] leading-relaxed">
              <p className="text-[#F5F1E9]">418 Piney Woods Mill Road</p>
              <p>Gilmer, TX 75644</p>
              <p className="font-foundry-mono text-xs text-[#E9E2D4] pt-1">
                forge@sabinepanco.com
              </p>
            </address>
          </div>
        </div>

        {/* Oversized Edge-to-Edge Wordmark in Petrona */}
        <div className="py-10 sm:py-12 border-b border-[#F5F1E9]/14 overflow-hidden">
          <div data-reveal="mask-rise">
            <p
              className="reveal-line font-serif-display font-bold uppercase text-[#F5F1E9] leading-[0.88] tracking-[-0.03em] hover:tracking-[-0.01em] transition-all duration-500 select-none text-center w-full"
              style={{ fontSize: 'clamp(2.6rem, 10.6vw, 9.4rem)' }}
            >
              SABINE PAN CO.
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-foundry-mono text-xs text-[#B8AFA5]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {year} Sabine Pan Co.</span>
            <span aria-hidden="true">·</span>
            <span>American Carbon Steel</span>
            <span aria-hidden="true">·</span>
            <span>Lifetime Guarantee</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#F5F1E9]/22 text-[#F5F1E9] hover:border-[#C88A1E] hover:text-[#C88A1E] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
