'use client';

import React, { useState } from 'react';
import { ChevronDown, MapPin, Package, Plus, Check } from 'lucide-react';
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

  return (
    <section
      id="scopes"
      aria-labelledby="scopes-heading"
      className="relative z-20 bg-[#131714] text-[#F5F3EE] border-t border-[#F5F3EE]/12"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        {/* Header Row */}
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#E6E4DC]/70">
            03 · Flat-Rate Design-Build Scopes &amp; Local Watershed Coverage
          </span>
          <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#B8532A] tabular-nums">
            Blue Ridge NC &amp; Piedmont VA Crew Dispatch
          </span>
        </div>
        <div data-reveal="rule-draw" className="mt-3 h-px w-full bg-[#F5F3EE]/14" />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="scopes-heading"
              data-reveal="mask-rise"
              className="font-serif text-[clamp(2rem,3.8vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.024em] text-[#F5F3EE] [text-wrap:balance]"
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  Transparent square-foot masonry,
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line italic font-semibold text-[#E6E4DC]" style={{ '--i': 1 } as React.CSSProperties}>
                  spec&apos;d for Appalachian clay.
                </span>
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-[1.62] text-[#E6E4DC]/80">
            Every scope includes full clay excavation, Mirafi separation fabric, compacted ASTM
            #57 angular granite, and rotary-laser pitch verification—never hidden line-item
            surcharges after demo begins.
          </p>
        </div>

        {/* Live Zip-Code Soil & Watershed Checker */}
        <div className="mt-10 border border-[#F5F3EE]/14 bg-[#1E2420] p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8532A]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Zip-Code Soil &amp; Watershed Checker</span>
              </div>
              <form onSubmit={handleZipSubmit} className="flex items-stretch gap-2">
                <label htmlFor="watershed-zip-input" className="sr-only">
                  Enter 5-digit zip code
                </label>
                <input
                  id="watershed-zip-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={zipInput}
                  onChange={(e) => setZipInput(e.target.value)}
                  placeholder="28801"
                  className="w-36 border border-[#F5F3EE]/24 bg-[#131714] px-3.5 py-2 font-mono text-[14px] text-[#F5F3EE] tabular-nums placeholder:text-[#E6E4DC]/40"
                />
                <button
                  type="submit"
                  className="border border-[#B8532A] bg-[#B8532A] px-4 py-2 text-[13px] font-semibold text-[#F5F3EE] transition-colors hover:bg-[#9A411E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Check Soil &amp; Slot
                </button>
              </form>
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#E6E4DC]/60 mr-1">
                  Active Zones:
                </span>
                {QUICK_ZIPS.map((z) => {
                  const active = zipResult.record?.zip === z;
                  return (
                    <button
                      key={z}
                      type="button"
                      onClick={() => handleZipCheck(z)}
                      className={`border px-2.5 py-1 font-mono text-[11px] tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'border-[#B8532A] bg-[#B8532A]/20 text-[#F5F3EE]'
                          : 'border-[#F5F3EE]/16 text-[#E6E4DC]/75 hover:border-[#F5F3EE]/50 hover:text-[#F5F3EE]'
                      }`}
                    >
                      {z}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Checker Result Readout */}
            <div
              data-testid="watershed-result"
              className="lg:col-span-7 border-t border-[#F5F3EE]/12 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"
            >
              {zipResult.record ? (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-serif text-[20px] font-semibold text-[#F5F3EE]">
                      {zipResult.record.city}
                    </p>
                    <span className="font-mono text-[11px] font-semibold text-[#4BA67A] tabular-nums">
                      NEXT LASER SURVEY: {zipResult.record.nextLaserSlot}
                    </span>
                  </div>
                  <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-mono text-[11px] tabular-nums">
                    <div>
                      <dt className="uppercase tracking-[0.06em] text-[#E6E4DC]/55">
                        Native Soil &amp; Clay Percolation
                      </dt>
                      <dd className="mt-1 text-[#E6E4DC]">
                        {zipResult.record.soilProfile} ({zipResult.record.clayPercolationInHr} in/hr)
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.06em] text-[#E6E4DC]/55">
                        Municipal Stormwater Rule
                      </dt>
                      <dd className="mt-1 text-[#E6E4DC]">{zipResult.record.stormwaterRule}</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <p className="font-mono text-[12px] text-[#E6E4DC]/85">{zipResult.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* 3 Architectural Scope Cards with Sibling Dimming & Pointer Spotlight */}
        <div className="scope-grid mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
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

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3 font-mono text-[11px] tracking-[0.08em] text-[#E6E4DC]/70 tabular-nums">
                      <span>SCOPE {scope.index}</span>
                      <span className="text-[#E6E4DC] font-semibold">{scope.rateLabel}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-[25px] font-bold leading-tight tracking-[-0.015em] text-[#F5F3EE]">
                      {scope.title}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#E6E4DC]/82">
                      {scope.summary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-[#F5F3EE]/12 pt-4">
                    {/* Expandable Subgrade Spec Accordion (grid-template-rows) */}
                    <button
                      type="button"
                      onClick={() => toggleSpec(scope.id)}
                      aria-expanded={isOpen}
                      aria-controls={`spec-drawer-${scope.id}`}
                      className="flex w-full items-center justify-between py-1 text-left font-mono text-[11px] uppercase tracking-[0.08em] text-[#E6E4DC] hover:text-[#B8532A] transition-colors cursor-pointer"
                    >
                      <span>Subgrade Layers &amp; Warranty Spec</span>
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
                      className="accordion-grid"
                    >
                      <div className="accordion-inner">
                        <div className="space-y-2.5 pb-3 pt-2 text-[13px] text-[#E6E4DC]/85">
                          <ul className="space-y-1.5 border-l border-[#B8532A]/60 pl-3">
                            {scope.subgradeLayers.map((layer) => (
                              <li key={layer} className="leading-[1.48]">
                                {layer}
                              </li>
                            ))}
                          </ul>
                          <p className="font-mono text-[10px] tracking-[0.05em] text-[#4BA67A]">
                            {scope.warrantySpec}
                          </p>
                          <p className="font-mono text-[10px] tracking-[0.05em] text-[#E6E4DC]/60">
                            {scope.astmStandard}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddScopeToBag(scope)}
                      className="flex w-full items-center justify-between border border-[#F5F3EE]/26 bg-[#131714] px-4 py-3 text-[13px] font-semibold text-[#F5F3EE] transition-colors duration-200 hover:border-[#B8532A] hover:bg-[#B8532A] cursor-pointer"
                    >
                      <span>Add Scope to Bag</span>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Horizontal Credited Architectural Stone Sample Box Bar */}
        <div className="mt-10 border border-[#B8532A]/45 bg-[#1E2420] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em]">
                <span className="inline-flex items-center gap-1.5 text-[#B8532A]">
                  <Package className="h-3.5 w-3.5" aria-hidden="true" />
                  Credited Material Kit
                </span>
                <span className="text-[#E6E4DC]/40" aria-hidden="true">·</span>
                <span className="text-[#4BA67A] tabular-nums">
                  $65 — 100% Credited to Any Build
                </span>
              </div>

              <h3 className="font-serif text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#F5F3EE]">
                {SAMPLE_BOX_SPEC.title}
              </h3>

              <p className="text-[14px] leading-[1.6] text-[#E6E4DC]/82 max-w-[66ch]">
                Feel the thermal cleft grain of Pennsylvania bluestone against wet Piedmont rain
                before you break ground. Shipped in a rigid timber-fiber crate with washed #57
                and #89 aggregate vials.
              </p>

              <ul className="grid grid-cols-1 gap-1.5 pt-1 sm:grid-cols-2 font-mono text-[11px] text-[#E6E4DC]/75">
                {SAMPLE_BOX_SPEC.contents.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#B8532A]" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3">
              <div className="font-mono text-left lg:text-right tabular-nums">
                <span className="block text-[30px] font-bold text-[#F5F3EE]">$65</span>
                <span className="text-[11px] text-[#E6E4DC]/70">
                  Ships in 48 hrs · Credited at contract
                </span>
              </div>
              <button
                type="button"
                onClick={onAddSampleBoxToBag}
                className="btn-terracotta inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#B8532A] px-6 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-[#F5F3EE] whitespace-nowrap cursor-pointer"
              >
                {sampleBoxInBag ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Add Another Sample Box — $65</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add Stone Sample Box — $65</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
