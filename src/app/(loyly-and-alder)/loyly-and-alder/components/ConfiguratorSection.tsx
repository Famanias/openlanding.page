'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Plus, ShieldCheck, Zap } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import {
  CABIN_MODELS,
  CabinId,
  calculateConfiguration,
  CEDAR_CLADDING_DELTA,
  CladdingId,
  ConfiguratorSelection,
  formatCurrency,
  generateBuildTicketCode,
  getCabinById,
  PLUNGE_DECK_PRICE,
  ReservationFormInput,
  StoveId,
  validateReservationForm,
  WOOD_STOVE_DELTA,
} from '../lib/thermal-config';

interface ConfiguratorSectionProps {
  selectedCabinId: CabinId;
  onSelectCabinId: (id: CabinId) => void;
  onAddConfiguredToBag: (selection: ConfiguratorSelection) => void;
}

const SITE_ACCESS_OPTIONS = [
  'Driveway crane access (≤ 25 m reach)',
  'Long-boom crane or alley clearance (25–45 m)',
  'Remote wooded trail / telehandler or barge',
  'Unsure — include satellite yard check',
];

export function ConfiguratorSection({
  selectedCabinId,
  onSelectCabinId,
  onAddConfiguredToBag,
}: ConfiguratorSectionProps) {
  const [cladding, setCladding] = useState<CladdingId>('charred-spruce');
  const [stove, setStove] = useState<StoveId>('electric-9kw');
  const [includePlungeDeck, setIncludePlungeDeck] = useState<boolean>(false);

  const [formInput, setFormInput] = useState<ReservationFormInput>({
    fullName: '',
    email: '',
    postalCode: '',
    siteAccess: SITE_ACCESS_OPTIONS[0],
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof ReservationFormInput, string>>
  >({});
  const [submittedTicket, setSubmittedTicket] = useState<{
    code: string;
    totalPrice: number;
    ampDraw: string;
    cabinName: string;
    ownerName: string;
    postalCode: string;
    claddingLabel: string;
    stoveLabel: string;
    hasPlunge: boolean;
  } | null>(null);

  // When switching to Sisu, reflect its built-in plunge deck
  useEffect(() => {
    if (selectedCabinId === 'sisu') {
      setIncludePlungeDeck(true);
    }
  }, [selectedCabinId]);

  const cabin = getCabinById(selectedCabinId);
  const selection: ConfiguratorSelection = {
    cabinId: selectedCabinId,
    cladding,
    stove,
    includePlungeDeck: cabin.includesPlunge ? true : includePlungeDeck,
  };
  const summary = calculateConfiguration(selection);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateReservationForm(formInput);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    const code = generateBuildTicketCode(selectedCabinId, formInput.postalCode);
    setSubmittedTicket({
      code,
      totalPrice: summary.totalPrice,
      ampDraw: summary.ampDrawLabel,
      cabinName: cabin.name,
      ownerName: formInput.fullName.trim(),
      postalCode: formInput.postalCode.trim(),
      claddingLabel:
        cladding === 'charred-spruce' ? 'Charred Spruce (Shou Sugi Ban)' : 'Natural Western Red Cedar',
      stoveLabel:
        stove === 'electric-9kw' ? '9.0 kW Wi-Fi Electric (Harvia)' : 'Harvia Wood-Fired Hearth',
      hasPlunge: Boolean(cabin.includesPlunge || includePlungeDeck),
    });
  };

  return (
    <section
      id="configure"
      aria-labelledby="configure-heading"
      className="relative bg-[#F4EFE8] text-[#171615] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <p className="font-mono text-[12px] font-semibold tracking-[0.16em] uppercase text-[#85807A]">
            06 · Yard Footprint &amp; Site-Check Configurator
          </p>
          <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#85807A] tabular-nums">
            Live Amp-Draw &amp; Build Slot Estimate
          </p>
        </div>
        <div
          data-reveal="rule-draw"
          className="h-[1px] w-full bg-[#171615]/14 mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (7 cols): Interactive Architectural Specifications */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2
                id="configure-heading"
                data-reveal="mask-rise"
                className="font-display font-normal text-[#171615] tracking-[-0.025em] leading-[1.02] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.6rem)' }}
              >
                <span className="block overflow-clip">
                  <span className="reveal-line" style={{ '--line-i': 0 } as React.CSSProperties}>
                    Specify your cabin &amp;
                  </span>
                </span>
                <span className="block overflow-clip">
                  <span
                    className="reveal-line italic font-light text-[#171615]/80"
                    style={{ '--line-i': 1 } as React.CSSProperties}
                  >
                    reserve a Duluth build slot.
                  </span>
                </span>
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#171615]/74 max-w-xl">
                Select footprint, exterior timber finish, stove fuel, and optional cold-plunge
                chiller deck. Electrical requirements and crane weight recalculate immediately.
              </p>
            </div>

            {/* Step 1: Cabin Model */}
            <fieldset className="space-y-4">
              <legend className="font-mono text-[12px] font-semibold tracking-[0.14em] uppercase text-[#171615]">
                01. Cabin Footprint
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {CABIN_MODELS.map((m) => {
                  const active = m.id === selectedCabinId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onSelectCabinId(m.id)}
                      className={`text-left p-4 border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                        active
                          ? 'bg-[#171615] text-[#F6F2EB] border-[#D45B2A]'
                          : 'bg-[#FAF7F2] text-[#171615] border-[#171615]/16 hover:border-[#D45B2A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                        <span className={active ? 'text-[#F09A75]' : 'text-[#85807A]'}>
                          {m.capacity}
                        </span>
                        <span className="tabular-nums">{m.footprint}</span>
                      </div>
                      <p className="mt-2 font-display text-xl font-normal leading-tight">
                        {m.name.split(' ')[0]}{' '}
                        <span className="text-base opacity-80">
                          {m.id === 'kuru' ? '2P' : m.id === 'savu' ? '4P' : '6P'}
                        </span>
                      </p>
                      <p
                        className={`mt-2 font-mono text-[13px] font-semibold tabular-nums ${
                          active ? 'text-[#F6F2EB]' : 'text-[#171615]'
                        }`}
                      >
                        {formatCurrency(m.basePrice)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Exterior Cladding */}
            <fieldset className="space-y-4">
              <legend className="font-mono text-[12px] font-semibold tracking-[0.14em] uppercase text-[#171615]">
                02. Exterior Timber Cladding
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  aria-pressed={cladding === 'charred-spruce'}
                  onClick={() => setCladding('charred-spruce')}
                  className={`text-left p-5 border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                    cladding === 'charred-spruce'
                      ? 'bg-[#171615] text-[#F6F2EB] border-[#D45B2A]'
                      : 'bg-[#FAF7F2] text-[#171615] border-[#171615]/16 hover:border-[#D45B2A]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-[15px]">Charred Spruce</span>
                    <span className="font-mono text-[12px] tabular-nums opacity-75">Included</span>
                  </div>
                  <p className="mt-1.5 text-[13px] opacity-72">
                    Shou Sugi Ban kiln-carbonized Nordic spruce sealed with cold-pressed tung oil.
                  </p>
                </button>

                <button
                  type="button"
                  aria-pressed={cladding === 'western-red-cedar'}
                  onClick={() => setCladding('western-red-cedar')}
                  className={`text-left p-5 border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                    cladding === 'western-red-cedar'
                      ? 'bg-[#171615] text-[#F6F2EB] border-[#D45B2A]'
                      : 'bg-[#FAF7F2] text-[#171615] border-[#171615]/16 hover:border-[#D45B2A]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-[15px]">Natural Cedar</span>
                    <span className="font-mono text-[12px] tabular-nums text-[#D45B2A]">
                      +{formatCurrency(CEDAR_CLADDING_DELTA)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] opacity-72">
                    Clear vertical-grain Western Red Cedar that weathers to a silver coastal patina.
                  </p>
                </button>
              </div>
            </fieldset>

            {/* Step 3: Stove Fuel & Electrical Mode */}
            <fieldset className="space-y-4">
              <legend className="font-mono text-[12px] font-semibold tracking-[0.14em] uppercase text-[#171615]">
                03. Hearth Stove Assembly
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  aria-pressed={stove === 'electric-9kw'}
                  onClick={() => setStove('electric-9kw')}
                  className={`text-left p-5 border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                    stove === 'electric-9kw'
                      ? 'bg-[#171615] text-[#F6F2EB] border-[#D45B2A]'
                      : 'bg-[#FAF7F2] text-[#171615] border-[#171615]/16 hover:border-[#D45B2A]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-[15px]">9.0 kW Wi-Fi Electric</span>
                    <span className="font-mono text-[12px] tabular-nums opacity-75">Included</span>
                  </div>
                  <p className="mt-1.5 text-[13px] opacity-72">
                    Harvia Cilindro pillar heater with remote pre-heat scheduling &amp; 240V feed.
                  </p>
                </button>

                <button
                  type="button"
                  aria-pressed={stove === 'harvia-wood'}
                  onClick={() => setStove('harvia-wood')}
                  className={`text-left p-5 border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                    stove === 'harvia-wood'
                      ? 'bg-[#171615] text-[#F6F2EB] border-[#D45B2A]'
                      : 'bg-[#FAF7F2] text-[#171615] border-[#171615]/16 hover:border-[#D45B2A]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-[15px]">Harvia Wood-Fired</span>
                    <span className="font-mono text-[12px] tabular-nums text-[#D45B2A]">
                      +{formatCurrency(WOOD_STOVE_DELTA)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] opacity-72">
                    Cast-iron firebox with double-wall Class-A roof chimney for off-grid yards.
                  </p>
                </button>
              </div>
            </fieldset>

            {/* Step 4: Cold-Plunge Chiller Deck Toggle */}
            <div className="pt-2">
              <button
                type="button"
                aria-pressed={Boolean(cabin.includesPlunge || includePlungeDeck)}
                disabled={Boolean(cabin.includesPlunge)}
                onClick={() => setIncludePlungeDeck((prev) => !prev)}
                className={`w-full text-left p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 ${
                  cabin.includesPlunge
                    ? 'bg-[#171615] text-[#F6F2EB] border-[#2B7A8C] cursor-default'
                    : includePlungeDeck
                    ? 'bg-[#171615] text-[#F6F2EB] border-[#2B7A8C] cursor-pointer'
                    : 'bg-[#FAF7F2] text-[#171615] border-[#171615]/16 hover:border-[#2B7A8C] cursor-pointer'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-medium text-[15px]">
                      Cold-Plunge Chiller Deck (3.8 °C Stainless Loop)
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] opacity-75">
                    Recessed 316L basin, cedar apron deck, ozone sanitation, and 1.5 HP four-season
                    chiller.
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 font-mono text-[13px] tabular-nums">
                  <span
                    className={
                      cabin.includesPlunge || includePlungeDeck
                        ? 'text-[#7BC4D4] font-semibold'
                        : 'text-[#2B7A8C] font-semibold'
                    }
                  >
                    {cabin.includesPlunge
                      ? 'Included in Sisu'
                      : `+${formatCurrency(PLUNGE_DECK_PRICE)}`}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 border flex items-center justify-center ${
                      cabin.includesPlunge || includePlungeDeck
                        ? 'border-[#2B7A8C] bg-[#2B7A8C] text-[#F6F2EB]'
                        : 'border-current/30'
                    }`}
                  >
                    {(cabin.includesPlunge || includePlungeDeck) && <Check className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column (5 cols): Live Build Summary + Validated Reservation Form / Stamped Ticket */}
          <div className="lg:col-span-5 bg-[#121110] text-[#F6F2EB] p-6 sm:p-8 lg:p-9 border border-[#171615]/14">
            {/* Live Tabular Pricing & Amp-Draw Header */}
            <div className="pb-6 border-b border-[#F6F2EB]/14">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#85807A]">
                <span>Estimated Turnkey Build</span>
                <span className="tabular-nums">{summary.estimatedLeadWeeks}-Week Dispatch</span>
              </div>

              <div className="mt-2 flex items-baseline justify-between gap-4">
                <p
                  data-testid="configurator-total-price"
                  className="font-display text-4xl sm:text-5xl font-light text-[#F6F2EB] tabular-nums"
                >
                  {formatCurrency(summary.totalPrice)}
                </p>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold text-[#F09A75] tabular-nums">
                    <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span data-testid="configurator-amp-draw">{summary.ampDrawLabel}</span>
                  </div>
                </div>
              </div>

              <p className="mt-2 font-mono text-[12px] text-[#F6F2EB]/72">
                {summary.breakerSpec}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onAddConfiguredToBag(selection)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#F6F2EB]/24 text-[13px] font-medium text-[#F6F2EB] hover:border-[#F6F2EB] hover:bg-[#F6F2EB]/10 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Add This Configuration to Build Bag</span>
                </button>
              </div>
            </div>

            {/* Form OR Stamped Build Ticket */}
            {submittedTicket ? (
              <div
                data-testid="stamped-build-ticket"
                role="status"
                aria-live="polite"
                className="pt-7 space-y-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#7BC4D4]">
                      Site Check &amp; Build Slot Reserved
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-light text-[#F6F2EB]">
                      Ticket {submittedTicket.code}
                    </h3>
                  </div>
                  <div className="border border-[#D45B2A] px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#F09A75] shrink-0">
                    Stamped
                  </div>
                </div>

                <dl className="space-y-3 border-y border-[#F6F2EB]/14 py-5 font-mono text-[12px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#85807A]">Owner</dt>
                    <dd className="text-[#F6F2EB] text-right">{submittedTicket.ownerName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#85807A]">Cabin</dt>
                    <dd className="text-[#F6F2EB] text-right">{submittedTicket.cabinName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#85807A]">Cladding</dt>
                    <dd className="text-[#F6F2EB] text-right">{submittedTicket.claddingLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#85807A]">Stove</dt>
                    <dd className="text-[#F6F2EB] text-right">{submittedTicket.stoveLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#85807A]">Electrical</dt>
                    <dd className="text-[#F09A75] text-right tabular-nums">
                      {submittedTicket.ampDraw}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#85807A]">Postal / Frost Zone</dt>
                    <dd className="text-[#F6F2EB] text-right tabular-nums">
                      {submittedTicket.postalCode}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 pt-2 border-t border-[#F6F2EB]/10">
                    <dt className="text-[#85807A]">Build Estimate</dt>
                    <dd className="text-[#F6F2EB] font-semibold tabular-nums">
                      {formatCurrency(submittedTicket.totalPrice)}
                    </dd>
                  </div>
                </dl>

                <p className="text-[13px] leading-[1.6] text-[#F6F2EB]/75">
                  Our Duluth site engineer will email your helical pier CAD sheet and crane swing
                  diagram within one business day. No deposit is charged until yard check sign-off.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmittedTicket(null)}
                  className="font-mono text-[12px] tracking-[0.1em] uppercase text-[#F6F2EB]/75 hover:text-[#F6F2EB] underline underline-offset-4 cursor-pointer"
                >
                  Modify Configuration
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="pt-7 space-y-5">
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#85807A]">
                  Request Engineering Yard Check &amp; Slot Hold
                </p>

                <div>
                  <label
                    htmlFor="res-full-name"
                    className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[#F6F2EB]/80 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Soren Lindqvist"
                    value={formInput.fullName}
                    onChange={(e) => {
                      setFormInput((prev) => ({ ...prev, fullName: e.target.value }));
                      if (formErrors.fullName) {
                        setFormErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    className="w-full bg-[#1C1A18] border border-[#F6F2EB]/20 px-3.5 py-2.5 text-[14px] text-[#F6F2EB] placeholder:text-[#85807A] focus:border-[#D45B2A] focus:outline-none"
                  />
                  {formErrors.fullName && (
                    <p role="alert" className="mt-1.5 text-[12px] text-[#F09A75]">
                      {formErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-email"
                      className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[#F6F2EB]/80 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="owner@domain.com"
                      value={formInput.email}
                      onChange={(e) => {
                        setFormInput((prev) => ({ ...prev, email: e.target.value }));
                        if (formErrors.email) {
                          setFormErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      className="w-full bg-[#1C1A18] border border-[#F6F2EB]/20 px-3.5 py-2.5 text-[14px] text-[#F6F2EB] placeholder:text-[#85807A] focus:border-[#D45B2A] focus:outline-none"
                    />
                    {formErrors.email && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#F09A75]">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-postal"
                      className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[#F6F2EB]/80 mb-1.5"
                    >
                      ZIP / Postal Code
                    </label>
                    <input
                      id="res-postal"
                      name="postalCode"
                      type="text"
                      autoComplete="postal-code"
                      placeholder="55804"
                      value={formInput.postalCode}
                      onChange={(e) => {
                        setFormInput((prev) => ({ ...prev, postalCode: e.target.value }));
                        if (formErrors.postalCode) {
                          setFormErrors((prev) => ({ ...prev, postalCode: undefined }));
                        }
                      }}
                      className="w-full bg-[#1C1A18] border border-[#F6F2EB]/20 px-3.5 py-2.5 text-[14px] font-mono text-[#F6F2EB] placeholder:text-[#85807A] focus:border-[#D45B2A] focus:outline-none"
                    />
                    {formErrors.postalCode && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#F09A75]">
                        {formErrors.postalCode}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-access"
                    className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[#F6F2EB]/80 mb-1.5"
                  >
                    Yard &amp; Crane Access
                  </label>
                  <select
                    id="res-access"
                    name="siteAccess"
                    value={formInput.siteAccess}
                    onChange={(e) =>
                      setFormInput((prev) => ({ ...prev, siteAccess: e.target.value }))
                    }
                    className="w-full bg-[#1C1A18] border border-[#F6F2EB]/20 px-3.5 py-2.5 text-[14px] text-[#F6F2EB] focus:border-[#D45B2A] focus:outline-none"
                  >
                    {SITE_ACCESS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#1C1A18] text-[#F6F2EB]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2">
                  <MagneticButton type="submit" className="w-full">
                    <span>Issue Build Ticket &amp; Yard Check</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </MagneticButton>
                </div>

                <div className="flex items-center gap-2 text-[12px] text-[#85807A]">
                  <ShieldCheck className="w-4 h-4 text-[#7BC4D4] shrink-0" aria-hidden="true" />
                  <span>Zero obligation · Includes frost-line footing CAD packet</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
