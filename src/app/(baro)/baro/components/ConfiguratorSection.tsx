'use client';

import React from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import {
  AddonId,
  ADDONS,
  calculateConfigTotal,
  FinishId,
  FINISHES,
  MACHINE_BASE_PRICE,
} from '../lib/cart';
import { MagneticButton } from './MagneticButton';

interface ConfiguratorSectionProps {
  selectedFinish: FinishId;
  onSelectFinish: (finish: FinishId) => void;
  selectedAddons: AddonId[];
  onToggleAddon: (addon: AddonId) => void;
  appliedShotProfile: string | null;
  onAddToBag: () => void;
}

export function ConfiguratorSection({
  selectedFinish,
  onSelectFinish,
  selectedAddons,
  onToggleAddon,
  appliedShotProfile,
  onAddToBag,
}: ConfiguratorSectionProps) {
  const finish = FINISHES.find((f) => f.id === selectedFinish) ?? FINISHES[0];
  const pricing = calculateConfigTotal(selectedAddons);
  const hasGrinder = selectedAddons.includes('grinder');
  const hasWalnutKit = selectedAddons.includes('walnut-kit');

  const handleCardPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="configure"
      className="bg-limestone-grain text-[#171110] py-20 sm:py-28 lg:py-32 border-b border-[#171110]/12"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#171110]/12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.1em] text-[#665B53] mb-3">
              04 · CONFIGURE YOUR MACHINE
            </p>
            <h2
              data-reveal="mask-rise"
              className="vel-title font-display text-[#171110] tracking-[-0.02em] leading-[1.02] text-balance"
              style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.6rem)' }}
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  Four powder-coated &amp; brushed finishes.
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line italic" style={{ '--i': 1 } as React.CSSProperties}>
                  Ships calibrated to 9.0 bar.
                </span>
              </span>
            </h2>
          </div>

          <div className="font-mono text-xs text-[#2A5E4B] tabular-nums">
            {finish.shippingNote} · SKU {finish.sku}
          </div>
        </div>

        {/* Sticky Studio Preview Left + Contiguous Purchase Module Right */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Dynamic Multi-Finish Studio SVG Machine Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div
              data-reveal="clip-wipe"
              className="bg-[#ECE6DA] border border-[#171110]/12 p-6 sm:p-10 relative"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#665B53] mb-4">
                <span>BARO MODEL 01 · {finish.name.toUpperCase()}</span>
                <span className="tabular-nums">9.0 BAR BENCH-CALIBRATED</span>
              </div>

              <svg
                viewBox="0 0 540 420"
                fill="none"
                role="img"
                aria-label={`Baro Model 01 studio preview in ${finish.name}${hasGrinder ? ' with paired 64mm flat-burr grinder' : ''}`}
                className="w-full h-auto block"
              >
                <defs>
                  <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={finish.bodyHighlight} />
                    <stop offset="55%" stopColor={finish.bodyFill} />
                    <stop offset="100%" stopColor={finish.bodyShadow} />
                  </linearGradient>
                  <linearGradient id="inoxFace" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E7E3DA" />
                    <stop offset="50%" stopColor="#D1CCC2" />
                    <stop offset="100%" stopColor="#B8B2A6" />
                  </linearGradient>
                  <linearGradient id="brassMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D7A453" />
                    <stop offset="55%" stopColor="#B98332" />
                    <stop offset="100%" stopColor="#8A5D1D" />
                  </linearGradient>
                </defs>

                {/* Honed Limestone Countertop Plinth */}
                <path d="M24 352 H516 L502 388 H38 Z" fill="#DCD4C5" />
                <line x1="24" y1="352" x2="516" y2="352" stroke="#171110" strokeOpacity="0.18" />

                {/* Soft grounding shadow */}
                <ellipse cx={hasGrinder ? 228 : 270} cy="354" rx="142" ry="12" fill="#171110" fillOpacity="0.16" />

                {/* Main Model 01 Machine Group (shifts slightly left when grinder is paired) */}
                <g
                  style={{
                    transform: hasGrinder ? 'translateX(-42px)' : 'translateX(0px)',
                    transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {/* Top Brass Cup Rail */}
                  <path
                    d="M150 74 V56 H390 V74"
                    stroke="url(#brassMetal)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Main Anodized / Powder-Coated Chassis Body */}
                  <rect
                    x="136"
                    y="74"
                    width="268"
                    height="258"
                    rx="6"
                    fill="url(#chassisGrad)"
                    stroke="#171110"
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                    style={{ transition: 'fill 320ms ease' }}
                  />

                  {/* Brushed 304 Stainless Front Recessed Faceplate */}
                  <rect
                    x="162"
                    y="88"
                    width="216"
                    height="208"
                    rx="3"
                    fill="url(#inoxFace)"
                    stroke="#171110"
                    strokeOpacity="0.16"
                    strokeWidth="1.2"
                  />

                  {/* Left Walnut Steam Knob + Cool-Touch Wand */}
                  <circle cx="196" cy="126" r="15" fill="#5A3724" stroke="#2C180E" strokeWidth="1.5" />
                  <circle cx="196" cy="126" r="5" fill="url(#brassMetal)" />
                  <path
                    d="M196 142 V208 L182 268"
                    stroke="#A39E95"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Right Walnut Hot Water Valve */}
                  <circle cx="344" cy="126" r="15" fill="#5A3724" stroke="#2C180E" strokeWidth="1.5" />
                  <circle cx="344" cy="126" r="5" fill="url(#brassMetal)" />
                  <path d="M344 142 V196" stroke="#A39E95" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Central Saturated Brass Grouphead Housing */}
                  <path
                    d="M238 98 H302 V186 H232 V114 Z"
                    fill="url(#brassMetal)"
                    stroke="#6F4A15"
                    strokeWidth="1.2"
                  />

                  {/* Analog 9-Bar Pressure Gauge Dial */}
                  <circle cx="270" cy="134" r="21" fill="#FAF6EE" stroke="#6F4A15" strokeWidth="2.5" />
                  <path
                    d="M258 144 A15 15 0 1 1 282 144"
                    stroke="#171110"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                  {/* 9-bar brass optimal arc */}
                  <path
                    d="M280 122 A15 15 0 0 1 284 137"
                    stroke="#2A5E4B"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  {/* Needle locked at 9.0 bar */}
                  <line x1="270" y1="134" x2="282" y2="127" stroke="#C23B2B" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="270" cy="134" r="2.5" fill="#171110" />

                  {/* Portafilter Basket + Walnut Handle (Bottomless if Walnut Kit selected) */}
                  <rect x="242" y="186" width="56" height="20" rx="2" fill="#2A2422" />
                  {hasWalnutKit ? (
                    /* Naked bottomless ring showing golden pour */
                    <path d="M258 206 Q270 218 270 256" stroke="#B98332" strokeWidth="4.5" strokeLinecap="round" />
                  ) : (
                    /* Dual spout chrome nozzle */
                    <path d="M256 206 V218 M284 206 V218" stroke="#A39E95" strokeWidth="4" strokeLinecap="round" />
                  )}
                  <path
                    d="M242 196 L176 210"
                    stroke="#68412A"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <circle cx="176" cy="210" r="5" fill="url(#brassMetal)" />

                  {/* Ribbed Borosilicate Demitasse Cup */}
                  <path
                    d="M249 254 H291 L286 294 H254 Z"
                    fill="#FAF6EE"
                    fillOpacity="0.72"
                    stroke="#171110"
                    strokeOpacity="0.35"
                    strokeWidth="1.4"
                  />
                  {/* Golden espresso & crema inside glass */}
                  <path d="M252 268 H288 L286 292 H254 Z" fill="#3D1A12" />
                  <rect x="252" y="266" width="36" height="8" fill="#C48935" />

                  {/* Brushed Stainless Drip Tray */}
                  <rect
                    x="136"
                    y="296"
                    width="268"
                    height="40"
                    rx="2"
                    fill="url(#inoxFace)"
                    stroke="#171110"
                    strokeOpacity="0.22"
                    strokeWidth="1.4"
                  />
                  <line x1="154" y1="304" x2="386" y2="304" stroke="#171110" strokeOpacity="0.24" strokeDasharray="8 6" strokeWidth="2" />

                  {/* Machined Brass Feet */}
                  <rect x="156" y="336" width="24" height="16" rx="2" fill="url(#brassMetal)" />
                  <rect x="360" y="336" width="24" height="16" rx="2" fill="url(#brassMetal)" />

                  {/* Subtle Engraved Brass Nameplate */}
                  <rect x="316" y="266" width="46" height="16" rx="1" fill="url(#brassMetal)" />
                  <text
                    x="339"
                    y="277"
                    textAnchor="middle"
                    fill="#171110"
                    fontSize="7.5"
                    fontFamily="var(--font-mono)"
                    fontWeight="600"
                  >
                    BARO
                  </text>
                </g>

                {/* Paired 64mm Flat-Burr Grinder (Smoothly appears on right when toggled) */}
                <g
                  data-ol-static-keep="true"
                  aria-hidden={!hasGrinder}
                  style={{
                    opacity: hasGrinder ? 1 : 0,
                    transform: hasGrinder ? 'translateX(0px)' : 'translateX(28px)',
                    transition: 'opacity 360ms ease, transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
                    pointerEvents: 'none',
                  }}
                >
                  <ellipse cx="436" cy="354" rx="46" ry="8" fill="#171110" fillOpacity="0.16" />
                  {/* Single-dose walnut hopper lid */}
                  <rect x="408" y="128" width="56" height="12" rx="2" fill="#5A3724" />
                  <rect x="412" y="140" width="48" height="36" fill="#171110" fillOpacity="0.14" stroke="#171110" strokeOpacity="0.25" />
                  {/* Grinder column matched to chassis finish */}
                  <rect
                    x="398"
                    y="176"
                    width="76"
                    height="168"
                    rx="4"
                    fill="url(#chassisGrad)"
                    stroke="#171110"
                    strokeOpacity="0.24"
                    strokeWidth="1.4"
                  />
                  {/* Micrometer brass grind dial */}
                  <rect x="404" y="192" width="64" height="14" rx="2" fill="url(#brassMetal)" />
                  {/* Dosing chute & magnetic cup */}
                  <path d="M424 226 H448 L442 254 H430 Z" fill="#171110" fillOpacity="0.82" />
                  <rect x="418" y="286" width="36" height="44" rx="3" fill="#D1CCC2" stroke="#171110" strokeOpacity="0.22" />
                  <rect x="392" y="344" width="88" height="8" rx="1" fill="#171110" />
                </g>
              </svg>

              {/* Specs Footnote Strip */}
              <div className="mt-5 pt-4 border-t border-[#171110]/12 flex flex-wrap items-center justify-between gap-3 text-xs text-[#665B53]">
                <span className="font-mono tabular-nums">
                  11.8&quot; W × 16.4&quot; D × 14.2&quot; H · 38 lbs
                </span>
                <span>{finish.description}</span>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-6 space-y-8">
            {/* Step 1: Chassis Finish Swatches */}
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-mono text-xs tracking-[0.06em] text-[#665B53]">
                  01 · SELECT CHASSIS FINISH
                </span>
                <span className="text-sm font-semibold text-[#171110]">{finish.name}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {FINISHES.map((opt) => {
                  const isSelected = opt.id === selectedFinish;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelectFinish(opt.id)}
                      className={`group flex flex-col items-start p-3.5 border text-left cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? 'border-[#B98332] bg-[#FAF6EE] ring-1 ring-[#B98332]'
                          : 'border-[#171110]/14 bg-transparent hover:border-[#171110]/38'
                      }`}
                    >
                      <span
                        className="w-8 h-8 rounded-full border border-[#171110]/20 mb-3 block transition-transform duration-200 group-hover:scale-108"
                        style={{ backgroundColor: opt.swatchHex }}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold text-[#171110] leading-tight">
                        {opt.shortName}
                      </span>
                      <span className="font-mono text-[10px] text-[#665B53] mt-0.5 tabular-nums">
                        Included
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Optional Countertop Pairings (Spotlight + Sibling Dimming) */}
            <div className="pt-7 border-t border-[#171110]/12">
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-mono text-xs tracking-[0.06em] text-[#665B53]">
                  02 · OPTIONAL COUNTERTOP PAIRINGS
                </span>
                <span className="text-xs text-[#665B53]">Ships together in one crate</span>
              </div>

              <div className="addon-grid grid grid-cols-1 gap-3.5">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggleAddon(addon.id)}
                      onPointerMove={handleCardPointerMove}
                      className={`addon-card w-full text-left p-5 border cursor-pointer flex items-start justify-between gap-4 ${
                        active
                          ? 'bg-[#FAF6EE] border-[#2A5E4B]'
                          : 'bg-[#FAF6EE]/65 border-[#171110]/14 hover:border-[#B98332]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <span className="text-base font-semibold text-[#171110]">
                            {addon.name}
                          </span>
                          {addon.savingsBadge && (
                            <span className="font-mono text-[11px] text-[#2A5E4B]">
                              · {addon.savingsBadge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs font-mono text-[#665B53]">{addon.spec}</p>
                        <p className="mt-2 text-sm text-[#665B53] leading-relaxed">
                          {addon.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <div className="text-right font-mono tabular-nums">
                          <span className="text-sm font-semibold text-[#171110]">
                            +${addon.price}
                          </span>
                          {addon.compareAtPrice && (
                            <span className="block text-[11px] text-[#665B53] line-through">
                              ${addon.compareAtPrice}
                            </span>
                          )}
                        </div>
                        <span
                          aria-hidden="true"
                          className={`w-7 h-7 flex items-center justify-center border transition-colors ${
                            active
                              ? 'bg-[#2A5E4B] border-[#2A5E4B] text-[#FAF6EE]'
                              : 'border-[#171110]/25 text-[#171110]'
                          }`}
                        >
                          {active ? (
                            <Check className="w-4 h-4" strokeWidth={2} />
                          ) : (
                            <Plus className="w-4 h-4" strokeWidth={1.8} />
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Applied Shot Profile Confirmation Line (if user came from Section 2) */}
            {appliedShotProfile && (
              <div className="px-4 py-3 bg-[#ECE6DA] border border-[#171110]/12 flex items-center justify-between gap-3 text-xs">
                <span className="font-mono text-[#665B53]">PRE-CALIBRATED FACTORY RECIPE</span>
                <span className="font-mono text-[#171110] font-medium">{appliedShotProfile}</span>
              </div>
            )}

            {/* Dynamic Summary & Primary Add to Bag CTA */}
            <div className="pt-7 border-t border-[#171110]/14 space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#665B53]">
                    BARO MODEL 01 ({finish.shortName.toUpperCase()})
                    {selectedAddons.length > 0
                      ? ` + ${selectedAddons.length} PAIRING${selectedAddons.length > 1 ? 'S' : ''}`
                      : ''}
                  </p>
                  <p className="text-xs text-[#665B53] mt-1">
                    Or <span className="font-mono tabular-nums text-[#171110]">${pricing.monthlyApr}/mo</span> for 12 mo at 0% APR
                    {pricing.savings > 0 && (
                      <span className="text-[#2A5E4B] font-mono"> · Saving ${pricing.savings}</span>
                    )}
                  </p>
                </div>

                <div className="text-right font-mono tabular-nums">
                  <span className="text-3xl sm:text-4xl text-[#171110]">
                    ${pricing.total.toLocaleString()}
                  </span>
                  <span className="block text-[11px] text-[#2A5E4B]">
                    Free White-Glove Delivery
                  </span>
                </div>
              </div>

              <MagneticButton
                variant="oxblood"
                onClick={onAddToBag}
                className="w-full py-4 text-sm sm:text-base"
                hoverLabel={
                  <>
                    <span>Add Configuration to Bag</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </>
                }
              >
                <span>
                  Add {finish.shortName} — ${pricing.total.toLocaleString()}
                </span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </MagneticButton>

              <p className="text-xs text-[#665B53] flex flex-wrap items-center justify-between gap-2">
                <span>Base Model 01 ${MACHINE_BASE_PRICE.toLocaleString()} · 60-Day Home Trial</span>
                <span>5-Year Seattle Workshop Warranty</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
