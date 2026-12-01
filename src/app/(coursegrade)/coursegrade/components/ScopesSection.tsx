'use client';

import React, { useState } from 'react';
import { ChevronDown, MapPin, Plus, Check } from 'lucide-react';
import { ArchitecturalImage } from './ArchitecturalImage';
import { SAMPLE_BOX_SPEC, TRADE_SCOPES, type TradeScopeItem } from '../lib/data';
import { lookupWatershedZip, type ZipLookupResult } from '../lib/estimator';

const QUICK_ZIPS = ['28801', '28804', '22901', '22903', '28711'];

interface ScopesSectionProps {
  onAddScopeToBag: (scope: TradeScopeItem) => void;
  onAddSampleBoxToBag: () => void;
  sampleBoxInBag: boolean;
}

export function ScopesSection({
  onAddScopeToBag,
  onAddSampleBoxToBag,
  sampleBoxInBag,
}: ScopesSectionProps) {
  const [zipInput, setZipInput] = useState('28801');
  const [zipResult, setZipResult] = useState<ZipLookupResult>(() => lookupWatershedZip('28801'));
  const [openSpecs, setOpenSpecs] = useState<Record<string, boolean>>({});

  const handleZipCheck = (targetZip: string) => {
    setZipInput(targetZip);
    setZipResult(lookupWatershedZip(targetZip));
  };

  const handleZipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setZipResult(lookupWatershedZip(zipInput));
  };

  const toggleSpec = (id: string) => {
    setOpenSpecs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const shortCity = zipResult.record
    ? zipResult.record.city.split(' (')[0]
    : '';
  const shortSlot = zipResult.record
    ? zipResult.record.nextLaserSlot.split(' · ')[0]
    : '';

  return (
    <section
      id="scopes"
      aria-labelledby="scopes-heading"
      className="relative z-20 bg-[#131714] text-[#F5F3EE] border-t border-[#F5F3EE]/12"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <h2
          id="scopes-heading"
          data-reveal="mask-rise"
          className="font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.024em] text-[#F5F3EE] [text-wrap:balance]"
        >
          <span className="block overflow-clip">
            <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
              Flat-rate masonry,
            </span>
          </span>
          <span className="block overflow-clip">
            <span
              className="reveal-line italic font-semibold text-[#E6E4DC]"
              style={{ '--i': 1 } as React.CSSProperties}
            >
              spec&apos;d for Appalachian clay.
            </span>
          </span>
        </h2>

        {/* Slim Single-Row Zip & Watershed Strip */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[#F5F3EE]/14 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <form onSubmit={handleZipSubmit} className="inline-flex items-stretch">
              <label htmlFor="watershed-zip-input" className="sr-only">
                Enter 5-digit zip code
              </label>
              <span className="inline-flex items-center border border-r-0 border-[#F5F3EE]/24 bg-[#1E2420] pl-2.5 pr-1.5 text-[#B8532A]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <input
                id="watershed-zip-input"
                type="text"
                inputMode="numeric"
                maxLength={5}
                value={zipInput}
                onChange={(e) => setZipInput(e.target.value)}
                placeholder="28801"
                className="w-20 border border-l-0 border-[#F5F3EE]/24 bg-[#1E2420] px-2 py-1.5 font-mono text-[13px] text-[#F5F3EE] tabular-nums placeholder:text-[#E6E4DC]/55"
              />
              <button
                type="submit"
                className="border border-l-0 border-[#B8532A] bg-[#B8532A] px-3 py-1.5 text-[12px] font-semibold text-[#F5F3EE] transition-colors hover:bg-[#9A411E] whitespace-nowrap cursor-pointer"
              >
                Check Zip
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-1">
              {QUICK_ZIPS.map((z) => {
                const active = zipResult.record?.zip === z;
                return (
                  <button
                    key={z}
                    type="button"
                    onClick={() => handleZipCheck(z)}
                    className={`border px-2 py-1 font-mono text-[11px] tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'border-[#B8532A] bg-[#B8532A]/20 text-[#F5F3EE]'
                        : 'border-[#F5F3EE]/16 text-[#E6E4DC]/75 hover:border-[#F5F3EE]/45 hover:text-[#F5F3EE]'
                    }`}
                  >
                    {z}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="watershed-result"
            className="text-[13px] text-[#E6E4DC]/88 lg:text-right"
          >
            {zipResult.record ? (
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 lg:justify-end">
                <span className="font-semibold text-[#F5F3EE]">{shortCity}</span>
                <span className="text-[#F5F3EE]/30" aria-hidden="true">·</span>
                <span className="font-mono text-[12px] tabular-nums text-[#E6E4DC]/80">
                  {zipResult.record.clayPercolationInHr} in/hr clay
                </span>
                <span className="text-[#F5F3EE]/30" aria-hidden="true">·</span>
                <span className="font-mono text-[12px] font-medium tabular-nums text-[#4BA67A]">
                  Next walk {shortSlot}
                </span>
              </p>
            ) : (
              <p className="text-[#E6E4DC]/80">{zipResult.message}</p>
            )}
          </div>
        </div>

        {/* 3 Scope Cards */}
        <div className="scope-grid mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TRADE_SCOPES.map((scope, idx) => {
            const isOpen = !!openSpecs[scope.id];
            return (
              <article
                key={scope.id}
                data-reveal="cascade-snap"
                style={{ '--i': idx } as React.CSSProperties}
                onMouseMove={handleCardPointerMove}
                className="scope-card flex flex-col border border-[#F5F3EE]/14 bg-[#1E2420]"
              >
                <div className="overflow-hidden">
                  <ArchitecturalImage
                    src={scope.imageSrc}
                    alt={scope.imageAlt}
                    prompt={scope.imagePrompt}
                    aspectClass="aspect-[4/5]"
                    imgClassName="scope-card-img"
                    laserDatumLabel={scope.laserDatumLabel}
                    laserDepthLabel={scope.laserDepthLabel}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-[23px] font-bold leading-tight tracking-[-0.015em] text-[#F5F3EE]">
                        {scope.title}
                      </h3>
                      <span className="font-mono text-[12px] font-semibold text-[#E6E4DC] tabular-nums whitespace-nowrap">
                        {scope.rateLabel}
                      </span>
                    </div>

                    <p className="mt-2 text-[14px] leading-[1.55] text-[#E6E4DC]/80">
                      {scope.summary}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-[#F5F3EE]/12 pt-3.5">
                    <button
                      type="button"
                      onClick={() => toggleSpec(scope.id)}
                      aria-expanded={isOpen}
                      aria-controls={`spec-drawer-${scope.id}`}
                      className="flex w-full items-center justify-between py-1 text-left text-[12px] font-medium text-[#E6E4DC]/85 hover:text-[#F5F3EE] transition-colors cursor-pointer"
                    >
                      <span>Subgrade Spec</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#B8532A]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`spec-drawer-${scope.id}`}
                      data-open={isOpen ? 'true' : 'false'}
                      aria-hidden={!isOpen}
                      className="accordion-grid"
                    >
                      <div className="accordion-inner">
                        <div className="space-y-2 pb-2.5 pt-1 text-[13px] text-[#E6E4DC]/82">
                          <ul className="space-y-1.5 border-l border-[#B8532A]/60 pl-3">
                            {scope.subgradeLayers.map((layer) => (
                              <li key={layer} className="leading-[1.45]">
                                {layer}
                              </li>
                            ))}
                          </ul>
                          <p className="font-mono text-[11px] text-[#4BA67A]">
                            {scope.warrantySpec} · {scope.astmStandard}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddScopeToBag(scope)}
                      className="flex w-full items-center justify-between border border-[#F5F3EE]/26 bg-[#131714] px-4 py-2.5 text-[13px] font-semibold text-[#F5F3EE] transition-colors duration-200 hover:border-[#B8532A] hover:bg-[#B8532A] cursor-pointer"
                    >
                      <span>Add to Bag</span>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Slim Single-Row Stone Sample Box Strip */}
        <div className="mt-10 flex flex-col gap-4 border-y border-[#F5F3EE]/16 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h3 className="font-serif text-[22px] font-bold tracking-[-0.015em] text-[#F5F3EE]">
              {SAMPLE_BOX_SPEC.title}
            </h3>
            <p className="text-[14px] text-[#E6E4DC]/80">
              {SAMPLE_BOX_SPEC.summary}{' '}
              <span className="text-[#4BA67A]">100% credited to any build.</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onAddSampleBoxToBag}
            className="btn-terracotta inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#B8532A] px-5 py-3 text-[13px] font-semibold tracking-[0.015em] text-[#F5F3EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {sampleBoxInBag ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Add Another — $65</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Order Sample Box — $65</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
