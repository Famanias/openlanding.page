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
    rateNote: '$86 / sf',
    min: 100,
    max: 650,
    step: 10,
    defaultQty: 260,
    unitShort: 'sq ft',
  },
  {
    id: 'bluestone-terrace',
    label: 'Bluestone Terrace',
    rateNote: '$48 / sf',
    min: 250,
    max: 1400,
    step: 25,
    defaultQty: 525,
    unitShort: 'sq ft',
  },
  {
    id: 'french-drain',
    label: 'French Drain',
    rateNote: '$42 / lf',
    min: 40,
    max: 220,
    step: 5,
    defaultQty: 115,
    unitShort: 'linear ft',
  },
];

const ACCESS_OPTIONS: { id: SlopeAccessId; label: string }[] = [
  { id: 'flat-yard', label: 'Flat Yard' },
  { id: 'terraced-slope', label: '10%+ Slope' },
  { id: 'narrow-gate', label: '36" Gate' },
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
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Configurator */}
          <div className="lg:col-span-7 space-y-7">
            <h2
              id="estimator-heading"
              data-reveal="mask-rise"
              className="font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.024em] text-[#131714] [text-wrap:balance]"
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  Estimate your build,
                </span>
              </span>
              <span className="block overflow-clip">
                <span
                  className="reveal-line italic font-semibold text-[#B8532A]"
                  style={{ '--i': 1 } as React.CSSProperties}
                >
                  book a site walk.
                </span>
              </span>
            </h2>

            {/* Scope */}
            <fieldset className="space-y-2.5">
              <legend className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#131714]/70">
                Scope
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {SCOPE_OPTIONS.map((opt) => {
                  const selected = scope === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSelectScope(opt.id)}
                      className={`flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 border px-4 py-3 text-left transition-colors duration-200 cursor-pointer ${
                        selected
                          ? 'border-[#131714] bg-[#131714] text-[#F5F3EE]'
                          : 'border-[#131714]/20 bg-[#E6E4DC]/45 text-[#131714] hover:border-[#B8532A]'
                      }`}
                    >
                      <span className="text-[14px] font-semibold">{opt.label}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums whitespace-nowrap ${
                          selected ? 'text-[#E6E4DC]/80' : 'text-[#131714]/65'
                        }`}
                      >
                        {opt.rateNote}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Size Slider */}
            <div className="border-t border-[#131714]/14 pt-6">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="estimator-qty-slider"
                  className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#131714]/70"
                >
                  {scope === 'french-drain' ? 'Trench Length' : 'Finished Area'}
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
                className="grade-slider mt-3.5 w-full"
              />
            </div>

            {/* Access */}
            <div className="border-t border-[#131714]/14 pt-6">
              <fieldset className="space-y-2.5">
                <legend className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#131714]/70">
                  Yard Access
                </legend>
                <div className="grid grid-cols-3 gap-2.5">
                  {ACCESS_OPTIONS.map((opt) => {
                    const selected = slopeAccess === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSlopeAccess(opt.id)}
                        className={`border px-3 py-2.5 text-center text-[13px] font-semibold transition-colors duration-200 cursor-pointer ${
                          selected
                            ? 'border-[#131714] bg-[#131714] text-[#F5F3EE]'
                            : 'border-[#131714]/20 bg-[#F5F3EE] text-[#131714] hover:border-[#B8532A]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            {/* Add-ons */}
            <div className="border-t border-[#131714]/14 pt-6">
              <fieldset className="space-y-2.5">
                <legend className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#131714]/70">
                  Add-Ons
                </legend>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <label className="flex items-center justify-between gap-3 border border-[#131714]/18 bg-[#E6E4DC]/40 px-4 py-3 cursor-pointer hover:border-[#B8532A] transition-colors">
                    <span className="flex items-center gap-2.5 text-[14px] font-medium text-[#131714]">
                      <input
                        type="checkbox"
                        checked={addStepLights}
                        onChange={(e) => setAddStepLights(e.target.checked)}
                        className="h-4 w-4 accent-[#B8532A]"
                      />
                      Brass Step Lights
                    </span>
                    <span className="font-mono text-[12px] text-[#131714]/70 tabular-nums">
                      +$1,450
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-3 border border-[#131714]/18 bg-[#E6E4DC]/40 px-4 py-3 cursor-pointer hover:border-[#B8532A] transition-colors">
                    <span className="flex items-center gap-2.5 text-[14px] font-medium text-[#131714]">
                      <input
                        type="checkbox"
                        checked={addDownspoutTieIn}
                        onChange={(e) => setAddDownspoutTieIn(e.target.checked)}
                        className="h-4 w-4 accent-[#B8532A]"
                      />
                      Downspout Tie-In
                    </span>
                    <span className="font-mono text-[12px] text-[#131714]/70 tabular-nums">
                      +$680
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>
          </div>

          {/* Right Column: Live Estimate + Site Walk Form */}
          <div className="lg:col-span-5 border border-[#131714]/18 bg-[#131714] p-6 sm:p-7 text-[#F5F3EE]">
            <div className="border-b border-[#F5F3EE]/14 pb-5">
              <div className="flex items-center justify-between text-[12px] text-[#E6E4DC]/75">
                <span>Planning Range</span>
                <span className="font-mono text-[11px] text-[#4BA67A] tabular-nums">
                  {estimate.mobilizationDays} business days
                </span>
              </div>
              <p
                data-testid="estimate-range"
                className="mt-2 font-serif text-[34px] sm:text-[38px] font-bold leading-none tracking-[-0.02em] text-[#F5F3EE] tabular-nums"
              >
                {formatUsd(estimate.lowEstimate)} – {formatUsd(estimate.highEstimate)}
              </p>
              {bagSummaryNote && (
                <p className="mt-2.5 font-mono text-[11px] text-[#E8835B]">{bagSummaryNote}</p>
              )}
            </div>

            {submittedTicket ? (
              <div
                data-testid="survey-ticket"
                className="mt-6 space-y-4 border border-[#2B6E4F] bg-[#1E2420] p-5"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#F5F3EE]/14 pb-3.5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4BA67A]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Site Walk Logged
                    </span>
                    <h3 className="mt-1 font-serif text-[24px] font-bold text-[#F5F3EE] tabular-nums">
                      {submittedTicket.ticketCode}
                    </h3>
                  </div>
                  <CalendarCheck className="h-5 w-5 text-[#B8532A] shrink-0" aria-hidden="true" />
                </div>

                <dl className="space-y-2 font-mono text-[12px] tabular-nums">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/65">Owner</dt>
                    <dd className="text-right text-[#F5F3EE]">{submittedTicket.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/65">Address</dt>
                    <dd className="text-right text-[#F5F3EE]">
                      {submittedTicket.propertyAddress}, {submittedTicket.zip}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/65">Scope</dt>
                    <dd className="text-right text-[#F5F3EE]">{submittedTicket.scopeLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#E6E4DC]/65">Range</dt>
                    <dd className="text-right text-[#4BA67A] font-semibold">
                      {submittedTicket.estimateText}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleResetTicket}
                  className="inline-flex items-center gap-2 pt-1 text-[12px] font-medium text-[#E6E4DC] hover:text-[#B8532A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  New Estimate
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[12px] font-medium text-[#E6E4DC]"
                  >
                    Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={formValues.fullName}
                    onChange={(e) =>
                      setFormValues((v) => ({ ...v, fullName: e.target.value }))
                    }
                    placeholder="Clara Henderson"
                    className="mt-1 w-full border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 text-[14px] text-[#F5F3EE] placeholder:text-[#E6E4DC]/55"
                  />
                  {formErrors.fullName && (
                    <p role="alert" className="mt-1 text-[12px] text-[#E8835B]">
                      {formErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-contact"
                    className="block text-[12px] font-medium text-[#E6E4DC]"
                  >
                    Email or Phone
                  </label>
                  <input
                    id="booking-contact"
                    type="text"
                    value={formValues.contact}
                    onChange={(e) =>
                      setFormValues((v) => ({ ...v, contact: e.target.value }))
                    }
                    placeholder="clara@ridgehouse.org"
                    className="mt-1 w-full border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 text-[14px] text-[#F5F3EE] placeholder:text-[#E6E4DC]/55"
                  />
                  {formErrors.contact && (
                    <p role="alert" className="mt-1 text-[12px] text-[#E8835B]">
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
                      Street Address
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={formValues.propertyAddress}
                      onChange={(e) =>
                        setFormValues((v) => ({ ...v, propertyAddress: e.target.value }))
                      }
                      placeholder="412 Kenilworth Rd"
                      className="mt-1 w-full border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 text-[14px] text-[#F5F3EE] placeholder:text-[#E6E4DC]/55"
                    />
                    {formErrors.propertyAddress && (
                      <p role="alert" className="mt-1 text-[12px] text-[#E8835B]">
                        {formErrors.propertyAddress}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-zip"
                      className="block text-[12px] font-medium text-[#E6E4DC]"
                    >
                      Zip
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
                      className="mt-1 w-full border border-[#F5F3EE]/22 bg-[#1E2420] px-3.5 py-2.5 font-mono text-[14px] text-[#F5F3EE] tabular-nums placeholder:text-[#E6E4DC]/55"
                    />
                    {formErrors.zip && (
                      <p role="alert" className="mt-1 text-[12px] text-[#E8835B]">
                        {formErrors.zip}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  onMouseMove={magneticSubmit.onMouseMove}
                  onMouseLeave={magneticSubmit.onMouseLeave}
                  className="btn-terracotta mt-2 flex w-full items-center justify-center bg-[#B8532A] px-5 py-3.5 text-[14px] font-semibold tracking-[0.015em] text-[#F5F3EE] cursor-pointer"
                >
                  <span className="btn-roll-wrap">
                    <span className="btn-roll-label">
                      Book Site Walk <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="btn-roll-label" aria-hidden="true">
                      Book Site Walk <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </button>

                <p className="text-[12px] text-[#E6E4DC]/70">
                  Written line-item quote within 48 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
