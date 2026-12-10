'use client';

import React, { useState } from 'react';
import { Plus, ChevronDown, Check } from 'lucide-react';
import EditorialPhoto from './EditorialPhoto';
import {
  FLAGSHIP_PRODUCTS,
  COMPANION_ACCESSORIES,
  type FlagshipProduct,
  type CompanionAccessory,
} from '../lib/catalog-data';
import { formatCurrency } from '../lib/sabine-logic';

interface CatalogSectionProps {
  onAddFlagship: (product: FlagshipProduct) => void;
  onAddAccessory: (accessory: CompanionAccessory) => void;
}

export default function CatalogSection({
  onAddFlagship,
  onAddAccessory,
}: CatalogSectionProps) {
  const [openAccordionId, setOpenAccordionId] = useState<string | null>(null);
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const triggerAddedFeedback = (id: string) => {
    setRecentlyAdded(id);
    window.setTimeout(() => {
      setRecentlyAdded((prev) => (prev === id ? null : prev));
    }, 1100);
  };

  return (
    <section
      id="shop"
      aria-labelledby="catalog-heading"
      className="bg-[#E9E2D4] text-[#121113] py-20 sm:py-24 border-t border-[#121113]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10 pb-5 border-b border-[#121113]/14">
          <div className="space-y-2">
            <p className="font-foundry-mono text-xs tracking-[0.12em] text-[#5A524B]">
              01 · Shop
            </p>
            <h2
              id="catalog-heading"
              data-reveal="mask-rise"
              className="font-serif-display font-semibold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.02em] text-balance"
            >
              <span className="reveal-line">
                One skillet.{' '}
                <em className="italic font-semibold text-[#9E3321]">
                  Built for life.
                </em>
              </span>
            </h2>
          </div>
          <p className="font-foundry-mono text-xs text-[#5A524B]">
            Free US shipping over $150 <span aria-hidden="true">·</span> Ships
            seasoned from Gilmer, TX
          </p>
        </div>

        {/* 3 Flagship Shoppable Cards */}
        <div className="skillet-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FLAGSHIP_PRODUCTS.map((product, idx) => {
            const isExpanded = openAccordionId === product.id;
            const isAdded = recentlyAdded === product.id;

            return (
              <article
                key={product.id}
                data-reveal="cascade-stamp"
                style={{ '--i': idx } as React.CSSProperties}
                onPointerMove={handlePointerMove}
                className="skillet-card flex flex-col bg-[#F5F1E9] border border-[#121113]/14 overflow-hidden"
              >
                <div className="card-spotlight" aria-hidden="true" />

                <EditorialPhoto
                  src={product.image}
                  alt={product.imageAlt}
                  aspectClass="aspect-[4/3]"
                  imgClassName="skillet-photo"
                  revealIndex={idx}
                />

                <div className="relative z-10 flex-1 flex flex-col p-6 gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif-display text-2xl font-semibold leading-tight text-[#121113]">
                        {product.name}
                      </h3>
                      <span className="font-foundry-mono tabular-nums text-lg font-bold text-[#121113] shrink-0">
                        {formatCurrency(product.price)}
                      </span>
                    </div>
                    <p className="text-sm text-[#5A524B] leading-relaxed">
                      {product.summary}
                    </p>
                  </div>

                  {/* Optional Progressive Specs Disclosure */}
                  <div className="border-t border-[#121113]/12 pt-2.5">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`specs-${product.id}`}
                      onClick={() =>
                        setOpenAccordionId(isExpanded ? null : product.id)
                      }
                      className="w-full flex items-center justify-between gap-2 py-1 text-left font-foundry-mono text-xs text-[#5A524B] hover:text-[#121113] transition-colors cursor-pointer"
                    >
                      <span>Specs &amp; Care</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`specs-${product.id}`}
                      data-open={isExpanded}
                      className="accordion-grid"
                    >
                      <div className="accordion-inner">
                        <dl className="pt-2.5 pb-1 space-y-2 text-xs text-[#5A524B] border-t border-[#121113]/10 mt-2">
                          <div>
                            <dt className="font-semibold text-[#121113] inline">
                              Dimensions:{' '}
                            </dt>
                            <dd className="inline">{product.specs.dimensions}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[#121113] inline">
                              Weight:{' '}
                            </dt>
                            <dd className="inline">{product.specs.weight}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[#121113] inline">
                              Surfaces:{' '}
                            </dt>
                            <dd className="inline">{product.specs.surfaces}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[#121113] inline">
                              Care:{' '}
                            </dt>
                            <dd className="inline">{product.specs.care}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddFlagship(product);
                      triggerAddedFeedback(product.id);
                    }}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A1E] ${
                      isAdded
                        ? 'bg-[#234B6E] text-[#F5F1E9]'
                        : 'bg-[#121113] hover:bg-[#9E3321] text-[#F5F1E9]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <span>Add to Bag</span>
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact 4-Up Companion Gear Strip */}
        <div className="mt-14 pt-10 border-t border-[#121113]/14">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="font-serif-display text-2xl font-semibold text-[#121113]">
              Companion Gear
            </h3>
            <span className="font-foundry-mono text-xs text-[#5A524B]">
              American partner shops
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANION_ACCESSORIES.map((acc, idx) => {
              const isAdded = recentlyAdded === acc.id;
              return (
                <article
                  key={acc.id}
                  data-reveal="cascade-stamp"
                  style={{ '--i': idx } as React.CSSProperties}
                  className="group flex flex-col bg-[#F5F1E9] border border-[#121113]/13 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <EditorialPhoto
                    src={acc.image}
                    alt={acc.imageAlt}
                    aspectClass="aspect-square"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                    revealIndex={idx}
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-foundry-mono text-xs text-[#5A524B]">
                        <span>{acc.origin}</span>
                        <span className="tabular-nums font-bold text-[#121113]">
                          {formatCurrency(acc.price)}
                        </span>
                      </div>
                      <h4 className="font-serif-display text-lg font-semibold leading-snug text-[#121113] mt-1">
                        {acc.name}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onAddAccessory(acc);
                        triggerAddedFeedback(acc.id);
                      }}
                      aria-label={`Add ${acc.name} for ${formatCurrency(acc.price)} to bag`}
                      className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold border transition-colors duration-200 cursor-pointer ${
                        isAdded
                          ? 'bg-[#234B6E] text-[#F5F1E9] border-[#234B6E]'
                          : 'bg-transparent text-[#121113] border-[#121113]/25 hover:bg-[#121113] hover:text-[#F5F1E9] hover:border-[#121113]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <span>Add to Bag</span>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
