'use client';

import React, { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { BASE_PRICES, type BasePanOption } from '../lib/sabine-logic';

interface HeroSectionProps {
  onAddHeroBundle: (bundle: BasePanOption) => void;
}

export default function HeroSection({ onAddHeroBundle }: HeroSectionProps) {
  const [selectedBundle, setSelectedBundle] =
    useState<BasePanOption>('original-11');

  const currentPrice = BASE_PRICES[selectedBundle];
  const ctaLabel =
    selectedBundle === 'original-11'
      ? `Add Original 11" · $${currentPrice}`
      : `Add Complete Set · $${currentPrice}`;

  return (
    <section
      id="top"
      aria-label="Sabine Pan Co. Flagship Carbon Steel Skillet"
      className="relative min-h-[100svh] w-full bg-[#121113] text-[#F5F1E9] overflow-hidden flex flex-col justify-between"
    >
      {/* Full-bleed hearth skillet photography */}
      <div className="hero-exit-shell absolute inset-0 z-0">
        <div className="hero-photo-enter w-full h-full">
          <img
            src="/templates/sabinepanco/hero-sabine-hearth.jpg"
            alt="Seasoned 11-inch Sabine Pan Co. carbon steel skillet with twin solid copper rivets searing a rosemary ribeye over live gas flames on dark soapstone"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            className="hero-parallax-img w-full h-[108%] object-cover object-[65%_center] sm:object-center"
          />
        </div>

        {/* Measured upper-left & bottom contrast scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#121113]/92 via-[#121113]/48 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121113]/92 via-transparent to-[#121113]/52"
        />
      </div>

      {/* Upper-Left Headline Area */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36">
        <div className="max-w-2xl space-y-5">
          <p className="font-foundry-mono text-xs tracking-[0.12em] text-[#E9E2D4]/80">
            Gilmer, Texas <span aria-hidden="true">·</span> 12-Gauge US Carbon
            Steel
          </p>

          <h1
            className="font-serif-display font-semibold text-[#F5F1E9] text-balance"
            style={{
              fontSize: 'clamp(2.65rem, 5.2vw, 4.95rem)',
              lineHeight: 0.98,
              letterSpacing: '-0.025em',
            }}
          >
            <span className="block overflow-clip pb-1">
              <span
                className="hero-line-enter"
                style={{ '--line-i': 0 } as React.CSSProperties}
              >
                Pressed once in East Texas.
              </span>
            </span>
            <span className="block overflow-clip pb-1">
              <span
                className="hero-line-enter"
                style={{ '--line-i': 1 } as React.CSSProperties}
              >
                <em className="italic font-semibold text-[#E9E2D4]">
                  Seasoned
                </em>{' '}
                for a century.
              </span>
            </span>
          </h1>

          <p className="max-w-lg text-base sm:text-lg text-[#E9E2D4]/86 leading-relaxed">
            Hand-riveted American carbon steel, pre-seasoned at 500 °F for gas,
            induction, and open fire.
          </p>
        </div>
      </div>

      {/* Compact Lower-Pinned Buy Dock */}
      <div className="hero-dock-enter relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-10 pt-10">
        <div className="bg-[#121113]/88 backdrop-blur-md border border-[#F5F1E9]/16 p-4 sm:p-5 lg:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* Bundle Switcher + Crisp Shipping Line */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div
                role="radiogroup"
                aria-label="Choose flagship skillet configuration"
                className="inline-grid grid-cols-2 bg-[#211D1B] border border-[#F5F1E9]/14 p-1 w-full sm:w-auto shrink-0"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedBundle === 'original-11'}
                  onClick={() => setSelectedBundle('original-11')}
                  className={`px-4 py-2 text-left transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    selectedBundle === 'original-11'
                      ? 'bg-[#F5F1E9] text-[#121113]'
                      : 'text-[#F5F1E9]/80 hover:text-[#F5F1E9]'
                  }`}
                >
                  <span className="block text-xs font-semibold">
                    Original 11&quot;
                  </span>
                  <span className="block font-foundry-mono tabular-nums text-xs font-bold mt-0.5">
                    $225
                  </span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedBundle === 'complete-set'}
                  onClick={() => setSelectedBundle('complete-set')}
                  className={`px-4 py-2 text-left transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    selectedBundle === 'complete-set'
                      ? 'bg-[#F5F1E9] text-[#121113]'
                      : 'text-[#F5F1E9]/80 hover:text-[#F5F1E9]'
                  }`}
                >
                  <span className="block text-xs font-semibold">
                    Complete Set
                  </span>
                  <span className="block font-foundry-mono tabular-nums text-xs font-bold mt-0.5">
                    $320
                  </span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#E9E2D4]/80 whitespace-nowrap">
                {selectedBundle === 'original-11'
                  ? 'Pre-seasoned · Free US shipping'
                  : 'Skillet + 4 accessories · Free US shipping'}
              </p>
            </div>

            {/* Primary CTA + Shop Anchor */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-end gap-5">
              <div className="hero-cta-wipe flex-1 sm:flex-initial">
                <MagneticButton
                  label={ctaLabel}
                  hoverLabel="Add to Bag"
                  onClick={() => onAddHeroBundle(selectedBundle)}
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  className="w-full sm:w-auto"
                />
              </div>

              <a
                href="#shop"
                className="sabine-link inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#E9E2D4]/88 hover:text-[#F5F1E9] whitespace-nowrap shrink-0 py-2"
              >
                <span>Shop All</span>
                <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
