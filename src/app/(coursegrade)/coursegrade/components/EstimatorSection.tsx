'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, CalendarCheck, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  calculateEstimateRange,
  validateBookingForm,
  type BookingFormValues,
  type ScopeTypeId,
  type SlopeAccessId,
} from '../lib/estimator';
import { useMagnetic } from '../hooks/use-magnetic';

const SCOPE_OPTIONS: {
  id: ScopeTypeId;
  label: string;
  rateNote: string;
  min: number;
  max: number;
  step: number;
  defaultQty: number;
  unitShort: string;
}[] = [
  {
    id: 'retaining-wall',
    label: 'Retaining Wall',
    rateNote: '$86 / face sq ft base',
    min: 100,
    max: 650,
    step: 10,
    defaultQty: 260,
    unitShort: 'face sq ft',
  },
  {
    id: 'bluestone-terrace',
    label: 'Bluestone Terrace',
    rateNote: '$48 / sq ft base',
    min: 250,
    max: 1400,
    step: 25,
    defaultQty: 525,
    unitShort: 'sq ft',
  },
  {
    id: 'french-drain',
    label: 'French Drain & Grading',
    rateNote: '$42 / linear ft base',
    min: 40,
    max: 220,
    step: 5,
    defaultQty: 115,
    unitShort: 'linear ft',
  },
];

const ACCESS_OPTIONS: { id: SlopeAccessId; label: string; detail: string }[] = [
  { id: 'flat-yard', label: 'Flat Yard', detail: 'Standard mini-skid & material access' },
  { id: 'terraced-slope', label: '10%+ Terraced Slope', detail: 'Steep cut shoring & tracked hauler' },
  { id: 'narrow-gate', label: 'Narrow 36" Gate', detail: 'Micro-excavator & motorized stone buggy' },
];

interface EstimatorSectionProps {
  preselectedScope?: ScopeTypeId;
  bagSummaryNote?: string;
}

export function EstimatorSection({ preselectedScope, bagSummaryNote }: EstimatorSectionProps) {
  const [scope, setScope] = useState<ScopeTypeId>(preselectedScope ?? 'bluestone-terrace');
  const [quantity, setQuantity] = useState<number>(525);
  const [slopeAccess, setSlopeAccess] = useState<SlopeAccessId>('flat-yard');
  const [addStepLights, setAddStepLights] = useState(false);
  const [addDownspoutTieIn, setAddDownspoutTieIn] = useState(true);

  const [formValues, setFormValues] = useState<BookingFormValues>({
    fullName: '',
    contact: '',
    propertyAddress: '',
    zip: '',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>(
    {}
  );
  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketCode: string;
    fullName: string;
    propertyAddress: string;
    zip: string;
    scopeLabel: string;
    estimateText: string;
    mobilizationDays: number;
  } | null>(null);

  const magneticSubmit = useMagnetic<HTMLButtonElement>(8);

  const activeScopeCfg =
    SCOPE_OPTIONS.find((o) => o.id === scope) ?? SCOPE_OPTIONS[1];

  const handleSelectScope = (next: ScopeTypeId) => {
    setScope(next);
    const cfg = SCOPE_OPTIONS.find((o) => o.id === next)!;
    setQuantity(cfg.defaultQty);
  };

  const estimate = useMemo(
    () =>
      calculateEstimateRange({
        scope,
        quantity,
        slopeAccess,
        addStepLights,
        addDownspoutTieIn,
      }),
    [scope, quantity, slopeAccess, addStepLights, addDownspoutTieIn]
  );

  const formatUsd = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(formValues);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }
    setFormErrors({});
    setSubmittedTicket({
      ticketCode: 'CG-2026-419',
      fullName: formValues.fullName.trim(),
      propertyAddress: formValues.propertyAddress.trim(),
      zip: formValues.zip.replace(/\D/g, '').slice(0, 5),
      scopeLabel: `${activeScopeCfg.label} · ${quantity.toLocaleString()} ${activeScopeCfg.unitShort}`,
      estimateText: `${formatUsd(estimate.lowEstimate)} – ${formatUsd(estimate.highEstimate)}`,
      mobilizationDays: estimate.mobilizationDays,
    });
  };

  const handleResetTicket = () => {
    setSubmittedTicket(null);
    setFormValues({
      fullName: '',
      contact: '',
      propertyAddress: '',
      zip: '',
      notes: '',
    });
  };

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="relative z-20 bg-[#F5F3EE] text-[#131714] border-t border-[#131714]/14"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#626961]">
            06 · Instant Hardscape &amp; Drainage Estimator
          </span>
          <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#2B6E4F] tabular-nums">
            Current Crew Mobilization Window · {estimate.mobilizationDays} Business Days
          </span>
        </div>
        <div data-reveal="rule-draw" className="mt-3 h-px w-full bg-[#131714]/16" />

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Configurator */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2
                id="estimator-heading"
                data-reveal="mask-rise"
                className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.04] tracking-[-0.024em] text-[#131714] [text-wrap:balance]"
              >
                <span className="block overflow-clip">
                  <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                    Price your subgrade, then
                  </span>
                </span>
                <span className="block overflow-clip">
                  <span className="reveal-line italic font-semibold text-[#B8532A]" style={{ '--i': 1 } as React.CSSProperties}>
                    lock a laser site walk.
                  </span>
                </span>
              </h2>
              <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.6] text-[#131714]/78">
                Dial in approximate yard dimensions and access width for a real planning range.
                Our lead estimator verifies exact elevation drop on site with a rotary transit.
              </p>
            </div>

            {/* Step 1: Primary Scope */}
            <fieldset className="space-y-3">
              <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#626961]">
                01. Primary Design-Build Scope
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {SCOPE_OPTIONS.map((opt) => {
                  const selected = scope === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSelectScope(opt.id)}
                      className={`flex flex-col items-start border p-4 text-left transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'border-[#B8532A] bg-[#131714] text-[#F5F3EE] -translate-y-0.5'
                          : 'border-[#131714]/18 bg-[#E6E4DC]/45 text-[#131714] hover:-translate-y-0.5 hover:border-[#B8532A]'
                      }`}
                    >
                      <span className="text-[14px] font-semibold">{opt.label}</span>
                      <span
                        className={`mt-1 font-mono text-[11px] tabular-nums ${
                          selected ? 'text-[#E6E4DC]/80' : 'text-[#626961]'
                        }`}
                      >
                        {opt.rateNote}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Area / Length Slider */}
            <div className="border-t border-[#131714]/14 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="estimator-qty-slider"
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#626961]"
                >
                  02. Estimated {scope === 'french-drain' ? 'Trench Length' : 'Finished Area'}
                </label>
                <span
                  data-testid="estimator-qty-readout"
                  className="font-mono text-[18px] font-bold text-[#131714] tabular-nums"
                >
                  {quantity.toLocaleString()} {activeScopeCfg.unitShort}
                </span>
              </div>
              <input
                id="estimator-qty-slider"
                type="range"
                min={activeScopeCfg.min}
                max={activeScopeCfg.max}
                step={activeScopeCfg.step}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="grade-slider mt-4 w-full"
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-[#626961] tabular-nums">
                <span>
                  {activeScopeCfg.min} {activeScopeCfg.unitShort}
                </span>
                <span>
                  {activeScopeCfg.max.toLocaleString()} {activeScopeCfg.unitShort}
                </span>
              </div>
            </div>

            {/* Step 3: Slope Access */}
            <fieldset className="border-t border-[#131714]/14 pt-6 space-y-3">
              <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#626961]">
                03. Yard Grade &amp; Equipment Access
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {ACCESS_OPTIONS.map((opt) => {
                  const selected = slopeAccess === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSlopeAccess(opt.id)}
                      className={`flex flex-col items-start border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'border-[#B8532A] bg-[#131714] text-[#F5F3EE] -translate-y-0.5'
                          : 'border-[#131714]/18 bg-[#F5F3EE] text-[#131714] hover:-translate-y-0.5 hover:border-[#B8532A]'
                      }`}
                    >
                      <span className="text-[13px] font-semibold">{opt.label}</span>
                      <span
                        className={`mt-1 text-[12px] leading-snug ${
                          selected ? 'text-[#E6E4DC]/80' : 'text-[#626961]'
                        }`}
                      >
                        {opt.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 4: Engineering Add-ons */}
            <fieldset className="border-t border-[#131714]/14 pt-6 space-y-3">
              <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#626961]">
                04. Optional Subsurface &amp; Lighting Add-Ons
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex items-start gap-3 border border-[#131714]/18 bg-[#E6E4DC]/40 p-4 cursor-pointer hover:border-[#B8532A] transition-colors">
                  <input
                    type="checkbox"
                    checked={addStepLights}
                    onChange={(e) => setAddStepLights(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#B8532A]"
                  />
                  <span>
                    <span className="block text-[14px] font-semibold text-[#131714]">
                      Low-Voltage Brass Step Lights
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] text-[#626961] tabular-nums">
                      +$1,450 · Under-coping solid brass LEDs &amp; transformer
                    </span>
                  </span>
                </label>

                <label className="flex items-start gap-3 border border-[#131714]/18 bg-[#E6E4DC]/40 p-4 cursor-pointer hover:border-[#B8532A] transition-colors">
                  <input
                    type="checkbox"
                    checked={addDownspoutTieIn}
                    onChange={(e) => setAddDownspoutTieIn(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#B8532A]"
                  />
                  <span>
                    <span className="block text-[14px] font-semibold text-[#131714]">
                      Downspout Buried Tie-In
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] text-[#626961] tabular-nums">
                      +$680 · Dedicated solid SDR-35 trunk past root zone
                    </span>
                  </span>
                </label>
              </div>
            </fieldset>
          </div>

          {/* Right Column: Live Estimate Summary + Validated Walk Booking Form / Stamped Ticket */}
          <div className="lg:col-span-5 border border-[#131714]/18 bg-[#131714] p-6 sm:p-8 text-[#F5F3EE]">
            {/* Live Planning Range Header */}
            <div className="border-b border-[#F5F3EE]/14 pb-5">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-[#E6E4DC]/70">
                <span>Turnkey Build Planning Range</span>
                <span className="text-[#4BA67A] tabular-nums">
                  {estimate.mobilizationDays} Business Days
                </span>
              </div>
              <p
                data-testid="estimate-range"
                className="mt-2 font-serif text-[34px] sm:text-[40px] font-bold leading-none tracking-[-0.02em] text-[#F5F3EE] tabular-nums"
              >
                {formatUsd(estimate.lowEstimate)} – {formatUsd(estimate.highEstimate)}
              </p>
              <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-[#E6E4DC]/75">
                Spec: {estimate.subgradeSpecNote}
              </p>
              {bagSummaryNote && (
                <p className="mt-2 font-mono text-[11px] text-[#B8532A]">{bagSummaryNote}</p>
              )}
            </div>

            {submittedTicket ? (
              /* Stamped Laser Survey Ticket Confirmation */
              <div
                data-testid="survey-ticket"
                className="mt-6 space-y-5 border border-[#2B6E4F] bg-[#1E2420] p-5"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#F5F3EE]/14 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4BA67A]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Laser Survey Ticket Logged
                    </span>
                    <h3 className="mt-1.5 font-serif text-[26px] font-bold tracking-[-0.01em] text-[#F5F3EE] tabular-nums">
                      {submittedTicket.ticketCode}
                    </h3>
                  </div>
                  <CalendarCheck className="h-6 w-6 text-[#B8532A] shrink-0" aria-hidden="true" />
                </div>

                <dl className="space-y-2.5 font-mono text-[12px] tabular-nums">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/60">Owner</dt>
                    <dd className="text-right text-[#F5F3EE]">{submittedTicket.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/60">Site Address</dt>
                    <dd className="text-right text-[#F5F3EE]">
                      {submittedTicket.propertyAddress}, {submittedTicket.zip}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/60">Configured Scope</dt>
                    <dd className="text-right text-[#F5F3EE]">{submittedTicket.scopeLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/60">Planning Range</dt>
                    <dd className="text-right text-[#4BA67A] font-semibold">
                      {submittedTicket.estimateText}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/60">Mobilization Est.</dt>
                    <dd className="text-right text-[#F5F3EE]">
                      {submittedTicket.mobilizationDays} Business Days
                    </dd>
                  </div>
                </dl>

                <p className="border-t border-[#F5F3EE]/12 pt-3 text-[13px] leading-relaxed text-[#E6E4DC]/80">
                  Our field estimator will confirm your rotary-laser walk window within 1 business
                  day with your local watershed elevation packet.
                </p>

                <button
                  type="button"
                  onClick={handleResetTicket}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#E6E4DC] hover:text-[#B8532A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Configure Another Property
                </button>
              </div>
            ) : (
              /* Validated Walk Booking Form */
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#B8532A]">
                  Book Your On-Site Rotary Laser Walk
                </p>

                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[12px] font-medium text-[#E6E4DC]"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={formValues.fullName}
                    onChange={(e) =>
                      setFormValues((v) => ({ ...v, fullName: e.target.value }))
                    }
                    placeholder="Clara Henderson"
                    className="mt-1.5 w-full border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 text-[14px] text-[#F5F3EE] placeholder:text-[#E6E4DC]/35"
                  />
                  {formErrors.fullName && (
                    <p role="alert" className="mt-1 font-mono text-[11px] text-[#E8835B]">
                      {formErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-contact"
                    className="block text-[12px] font-medium text-[#E6E4DC]"
                  >
                    Email or Direct Phone
                  </label>
                  <input
                    id="booking-contact"
                    type="text"
                    value={formValues.contact}
                    onChange={(e) =>
                      setFormValues((v) => ({ ...v, contact: e.target.value }))
                    }
                    placeholder="clara@ridgehouse.org or (828) 555-0142"
                    className="mt-1.5 w-full border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 text-[14px] text-[#F5F3EE] placeholder:text-[#E6E4DC]/35"
                  />
                  {formErrors.contact && (
                    <p role="alert" className="mt-1 font-mono text-[11px] text-[#E8835B]">
                      {formErrors.contact}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-address"
                      className="block text-[12px] font-medium text-[#E6E4DC]"
                    >
                      Property Street Address
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={formValues.propertyAddress}
                      onChange={(e) =>
                        setFormValues((v) => ({ ...v, propertyAddress: e.target.value }))
                      }
                      placeholder="412 Kenilworth Rd"
                      className="mt-1.5 w-full border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 text-[14px] text-[#F5F3EE] placeholder:text-[#E6E4DC]/35"
                    />
                    {formErrors.propertyAddress && (
                      <p role="alert" className="mt-1 font-mono text-[11px] text-[#E8835B]">
                        {formErrors.propertyAddress}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-zip"
                      className="block text-[12px] font-medium text-[#E6E4DC]"
                    >
                      Zip Code
                    </label>
                    <input
                      id="booking-zip"
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      value={formValues.zip}
                      onChange={(e) =>
                        setFormValues((v) => ({ ...v, zip: e.target.value }))
                      }
                      placeholder="28801"
                      className="mt-1.5 w-full border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 font-mono text-[14px] text-[#F5F3EE] tabular-nums placeholder:text-[#E6E4DC]/35"
                    />
                    {formErrors.zip && (
                      <p role="alert" className="mt-1 font-mono text-[11px] text-[#E8835B]">
                        {formErrors.zip}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  onMouseMove={magneticSubmit.onMouseMove}
                  onMouseLeave={magneticSubmit.onMouseLeave}
                  className="btn-terracotta mt-2 flex w-full items-center justify-center bg-[#B8532A] px-5 py-3.5 text-[14px] font-semibold tracking-[0.02em] text-[#F5F3EE] cursor-pointer"
                >
                  <span className="btn-roll-wrap">
                    <span className="btn-roll-label">
                      Request Laser Site Walk <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="btn-roll-label" aria-hidden="true">
                      Request Laser Site Walk <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </button>

                <p className="font-mono text-[10px] leading-relaxed text-[#E6E4DC]/60">
                  Zero-obligation elevation shoot · Written subgrade line-item quote delivered
                  within 48 hours of site walk.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
