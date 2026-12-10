'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { BASE_PRICES, type BasePanOption } from '../lib/sabine-logic';

interface FinalCtaSectionProps {
  onAddBundle: (bundle: BasePanOption) => void;
}

export default function FinalCtaSection({ onAddBundle }: FinalCtaSectionProps) {
  const [selectedBundle, setSelectedBundle] =
    useState<BasePanOption>('original-11');

  const currentPrice = BASE_PRICES[selectedBundle];
  const ctaLabel =
    selectedBundle === 'original-11'
      ? `Add Original 11" · $${currentPrice}`
      : `Add Complete Set · $${currentPrice}`;

  return (
    <section
      id="order"
      aria-labelledby="final-cta-heading"
      className="bg-[#121113] text-[#F5F1E9] py-20 sm:py-28 border-t border-[#F5F1E9]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#F5F1E9]/14 bg-[#211D1B] overflow-hidden">
          {/* Left Visual Anchor: Switches cleanly with selected configuration */}
          <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[420px] lg:min-h-full bg-[#121113] overflow-hidden">
            <img
              src="/templates/sabinepanco/sku-original-11.jpg"
              alt="The Original 11-inch Sabine Pan Co. carbon steel skillet"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                selectedBundle === 'original-11' ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <img
              src="/templates/sabinepanco/sku-complete-set.jpg"
              alt="The Original Complete Set with skillet, waxed canvas bag, saddle leather handle cover, chainmail, and seasoning tin"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                selectedBundle === 'complete-set' ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#121113]/50 via-transparent to-transparent"
            />
          </div>

          {/* Right Purchase Conversion Column */}
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-14 flex flex-col justify-center gap-7">
            <div className="space-y-4">
              <p className="font-foundry-mono text-xs tracking-[0.12em] text-[#C88A1E]">
                Serialized Lifetime Guarantee <span aria-hidden="true">·</span>{' '}
                Gilmer, TX
              </p>

              <h2
                id="final-cta-heading"
                data-reveal="mask-rise"
                className="font-serif-display font-semibold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.02em] text-[#F5F1E9] text-balance"
              >
                <span className="reveal-line">
                  Buy one skillet.{' '}
                  <em className="italic font-semibold text-[#C88A1E]">
                    Cook on it for life.
                  </em>
                </span>
              </h2>

              <p className="text-base text-[#E9E2D4]/82 leading-relaxed max-w-lg">
                Arrives pre-seasoned at 500 °F and ready for your first sear—backed
                by our transferable lifetime guarantee.
              </p>
            </div>

            {/* Bundle Selector */}
            <div className="space-y-3">
              <div
                role="radiogroup"
                aria-label="Select skillet or complete set"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedBundle === 'original-11'}
                  onClick={() => setSelectedBundle('original-11')}
                  className={`p-4 text-left border transition-colors duration-200 cursor-pointer ${
                    selectedBundle === 'original-11'
                      ? 'bg-[#F5F1E9] text-[#121113] border-[#F5F1E9]'
                      : 'bg-[#121113]/60 text-[#F5F1E9] border-[#F5F1E9]/18 hover:border-[#C88A1E]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif-display text-lg font-semibold">
                      Original 11&quot;
                    </span>
                    <span className="font-foundry-mono tabular-nums text-base font-bold">
                      $225
                    </span>
                  </div>
                  <span
                    className={`block text-xs mt-1 ${
                      selectedBundle === 'original-11'
                        ? 'text-[#5A524B]'
                        : 'text-[#B8AFA5]'
                    }`}
                  >
                    Pre-seasoned 12-gauge skillet
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedBundle === 'complete-set'}
                  onClick={() => setSelectedBundle('complete-set')}
                  className={`p-4 text-left border transition-colors duration-200 cursor-pointer ${
                    selectedBundle === 'complete-set'
                      ? 'bg-[#F5F1E9] text-[#121113] border-[#F5F1E9]'
                      : 'bg-[#121113]/60 text-[#F5F1E9] border-[#F5F1E9]/18 hover:border-[#C88A1E]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif-display text-lg font-semibold">
                      Complete Set
                    </span>
                    <span className="font-foundry-mono tabular-nums text-base font-bold">
                      $320
                    </span>
                  </div>
                  <span
                    className={`block text-xs mt-1 ${
                      selectedBundle === 'complete-set'
                        ? 'text-[#5A524B]'
                        : 'text-[#B8AFA5]'
                    }`}
                  >
                    Skillet + all 4 accessories (save $10)
                  </span>
                </button>
              </div>
            </div>

            {/* Primary Conversion Action */}
            <div className="space-y-4">
              <MagneticButton
                label={ctaLabel}
                hoverLabel="Add to Bag"
                onClick={() => onAddBundle(selectedBundle)}
                icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                className="w-full"
              />

              <p className="font-foundry-mono text-xs text-[#B8AFA5] leading-relaxed">
                Free US shipping <span aria-hidden="true">·</span> 20% Military
                &amp; First Responder in bag <span aria-hidden="true">·</span>{' '}
                Zero PFOA/PTFE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
