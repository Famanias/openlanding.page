'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BOOKING_FORMATS,
  BRAND,
  BookingFormatId,
  InquiryValidationErrors,
  getFormatConfig,
  validateInquiryForm,
} from '../lib/larkmoor-data';
import { AssetFrame } from './AssetFrame';
import { ContourRule, MagneticButton, Reveal } from './Reveal';

interface InquireSectionProps {
  images: Record<string, string>;
  selectedFormat: BookingFormatId;
  selectedDate: string;
  onFormatChange: (formatId: BookingFormatId) => void;
  onDateChange: (isoDate: string) => void;
}

type SubmitPhase = 'idle' | 'submitting' | 'confirmed';

export function InquireSection({
  images,
  selectedFormat,
  selectedDate,
  onFormatChange,
  onDateChange,
}: InquireSectionProps) {
  const [guests, setGuests] = useState('16');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [shakeCount, setShakeCount] = useState(0);
  const [phase, setPhase] = useState<SubmitPhase>('idle');
  const [confirmedSummary, setConfirmedSummary] = useState<{
    formatTitle: string;
    date: string;
    guests: string;
    name: string;
    email: string;
    note: string;
  } | null>(null);

  const submitTimerRef = useRef<number | null>(null);
  const formatCfg = getFormatConfig(selectedFormat);
  const formatIndex = BOOKING_FORMATS.findIndex((f) => f.id === selectedFormat);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  // Re-validate guest count inline if user switches format while an error is already shown
  const handleFormatSwitch = (nextId: BookingFormatId) => {
    onFormatChange(nextId);
    if (phase === 'confirmed') {
      setPhase('idle');
    }
    if (errors.guests) {
      const nextErrs = validateInquiryForm({
        format: nextId,
        date: selectedDate,
        guests,
        name,
        email,
        note,
      });
      setErrors((prev) => ({ ...prev, guests: nextErrs.guests }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateInquiryForm({
      format: selectedFormat,
      date: selectedDate,
      guests,
      name,
      email,
      note,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setShakeCount((c) => c + 1);
      return;
    }

    setErrors({});
    setPhase('submitting');

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    submitTimerRef.current = window.setTimeout(
      () => {
        setConfirmedSummary({
          formatTitle: formatCfg.title,
          date: selectedDate,
          guests,
          name: name.trim(),
          email: email.trim(),
          note: note.trim(),
        });
        setPhase('confirmed');
      },
      reduced ? 10 : 420
    );
  };

  const handleReset = () => {
    setPhase('idle');
    setConfirmedSummary(null);
    setName('');
    setEmail('');
    setNote('');
    setGuests('16');
    setErrors({});
    onDateChange('');
  };

  return (
    <section
      id="inquire"
      aria-labelledby="inquire-heading"
      className="bg-[#F5F2EA] text-[#12231B] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 lg:pr-24">
        <ContourRule tone="light" className="mb-10 sm:mb-12" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 items-stretch">
          {/* Left: 4:5 Arrival Gate Plate + Contact Telemetry Bar */}
          <Reveal className="flex flex-col justify-between gap-4">
            <div className="overflow-hidden border border-[#D7D2C4]">
              <AssetFrame
                filename="inquire-gate.png"
                src={images['inquire-gate.png']}
                alt="Limestone arrival gate to Larkmoor coastal links along Gorse Bluff Road"
                aspect="4/5"
                tone="light"
                plateLabel="ARRIVAL GATE · GORSE BLUFF"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D7D2C4] pt-3.5 font-mono-telemetry text-[11px] text-[#475A50]">
              <span>{BRAND.email}</span>
              <span>{BRAND.phone}</span>
            </div>
          </Reveal>

          {/* Right: Chalk Linen Form Card */}
          <Reveal delayMs={90} className="flex">
            <div
              key={shakeCount}
              className={`flex w-full flex-col justify-between border border-[#D7D2C4] bg-[#FDFCF8] p-6 sm:p-9 lg:p-11 ${
                shakeCount > 0 ? 'animate-form-shake' : ''
              }`}
            >
              <div>
                <p className="font-mono-telemetry mb-3 text-[11px] sm:text-[12px] text-[#7C5A14]">
                  HOLD A DATE
                </p>
                <h2 id="inquire-heading" className="larkmoor-h2 text-[#12231B]">
                  Reserve Larkmoor.
                </h2>
              </div>

              {phase === 'confirmed' && confirmedSummary ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 flex flex-1 flex-col justify-between gap-8"
                >
                  <div className="space-y-6">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1F5C3F] text-[#FDFCF8]">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M5 13l4 4L19 7"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="animate-check-draw"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="font-display text-[28px] leading-tight text-[#12231B]">
                          Hold brief ready.
                        </p>
                        <p className="text-[14px] text-[#475A50]">
                          Preview request prepared locally — no booking was transmitted.
                        </p>
                      </div>
                    </div>

                    <dl className="divide-y divide-[#D7D2C4] border-y border-[#D7D2C4] text-[14px]">
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="font-mono-telemetry text-[11px] text-[#475A50]">Format</dt>
                        <dd className="font-medium text-[#12231B]">{confirmedSummary.formatTitle}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="font-mono-telemetry text-[11px] text-[#475A50]">Date</dt>
                        <dd className="font-mono tabular-nums text-[#12231B]">{confirmedSummary.date}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="font-mono-telemetry text-[11px] text-[#475A50]">Guests</dt>
                        <dd className="font-mono tabular-nums text-[#12231B]">{confirmedSummary.guests} players</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="font-mono-telemetry text-[11px] text-[#475A50]">Host</dt>
                        <dd className="text-[#12231B] text-right">
                          {confirmedSummary.name} · {confirmedSummary.email}
                        </dd>
                      </div>
                      {confirmedSummary.note && (
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="font-mono-telemetry text-[11px] text-[#475A50]">Note</dt>
                          <dd className="text-[#475A50] text-right">{confirmedSummary.note}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="larkmoor-tactile inline-flex items-center gap-2 border border-[#12231B] px-5 py-3 text-[14px] font-medium text-[#12231B] hover:bg-[#12231B] hover:text-[#FDFCF8] cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 flex flex-1 flex-col justify-between gap-6"
                >
                  <div className="space-y-6">
                    {/* Format Segmented Radiogroup with Sliding Active Pill */}
                    <div>
                      <span
                        id="format-group-label"
                        className="mb-2.5 block font-mono-telemetry text-[11px] text-[#475A50]"
                      >
                        FORMAT · MAX {formatCfg.maxGuests} GUESTS
                      </span>
                      <div
                        role="radiogroup"
                        aria-labelledby="format-group-label"
                        className="relative grid grid-cols-3 border border-[#D7D2C4] bg-[#F5F2EA] p-1"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] bg-[#1F5C3F] transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            transform: `translate3d(${formatIndex * 100}%, 0, 0)`,
                          }}
                        />
                        {BOOKING_FORMATS.map((item) => {
                          const checked = selectedFormat === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="radio"
                              aria-checked={checked}
                              onClick={() => handleFormatSwitch(item.id)}
                              className={`relative z-10 px-2 py-2.5 text-center text-[13px] font-medium whitespace-nowrap truncate transition-colors duration-200 cursor-pointer ${
                                checked
                                  ? 'text-[#FDFCF8]'
                                  : 'text-[#475A50] hover:text-[#12231B]'
                              }`}
                            >
                              {item.shortLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preferred Date + Guest Count */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <div className="larkmoor-field-wrap">
                          <label
                            htmlFor="inquire-date"
                            className="larkmoor-field-label mb-1.5 block font-mono-telemetry text-[11px] text-[#475A50] transition-colors"
                          >
                            Preferred Date
                          </label>
                          <input
                            id="inquire-date"
                            name="date"
                            type="date"
                            required
                            value={selectedDate}
                            onChange={(e) => {
                              onDateChange(e.target.value);
                              if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                            }}
                            aria-invalid={Boolean(errors.date)}
                            aria-describedby={errors.date ? 'inquire-date-error' : undefined}
                            className={`w-full border-b bg-transparent py-2.5 font-mono text-[14px] tabular-nums text-[#12231B] focus:outline-none ${
                              errors.date ? 'border-[#B42318]' : 'border-[#D7D2C4]'
                            }`}
                          />
                        </div>
                        {errors.date && (
                          <p
                            id="inquire-date-error"
                            role="alert"
                            className="mt-1.5 text-[13px] text-[#B42318]"
                          >
                            {errors.date}
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="larkmoor-field-wrap">
                          <label
                            htmlFor="inquire-guests"
                            className="larkmoor-field-label mb-1.5 block font-mono-telemetry text-[11px] text-[#475A50] transition-colors"
                          >
                            Guest Count
                          </label>
                          <input
                            id="inquire-guests"
                            name="guests"
                            type="number"
                            min={formatCfg.minGuests}
                            max={formatCfg.maxGuests}
                            required
                            value={guests}
                            onChange={(e) => {
                              setGuests(e.target.value);
                              if (errors.guests) setErrors((p) => ({ ...p, guests: undefined }));
                            }}
                            aria-invalid={Boolean(errors.guests)}
                            aria-describedby={
                              errors.guests ? 'inquire-guests-error' : 'inquire-guests-hint'
                            }
                            className={`w-full border-b bg-transparent py-2.5 font-mono text-[14px] tabular-nums text-[#12231B] focus:outline-none ${
                              errors.guests ? 'border-[#B42318]' : 'border-[#D7D2C4]'
                            }`}
                          />
                        </div>
                        {errors.guests ? (
                          <p
                            id="inquire-guests-error"
                            role="alert"
                            className="mt-1.5 text-[13px] text-[#B42318]"
                          >
                            {errors.guests}
                          </p>
                        ) : (
                          <p
                            id="inquire-guests-hint"
                            className="mt-1.5 text-[12px] text-[#475A50]"
                          >
                            {formatCfg.minGuests}–{formatCfg.maxGuests} guests for {formatCfg.shortLabel}.
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <div className="larkmoor-field-wrap">
                          <label
                            htmlFor="inquire-name"
                            className="larkmoor-field-label mb-1.5 block font-mono-telemetry text-[11px] text-[#475A50] transition-colors"
                          >
                            Name
                          </label>
                          <input
                            id="inquire-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            placeholder="Claire Mercer"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                            }}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'inquire-name-error' : undefined}
                            className={`w-full border-b bg-transparent py-2.5 text-[15px] text-[#12231B] placeholder:text-[#475A50]/55 focus:outline-none ${
                              errors.name ? 'border-[#B42318]' : 'border-[#D7D2C4]'
                            }`}
                          />
                        </div>
                        {errors.name && (
                          <p
                            id="inquire-name-error"
                            role="alert"
                            className="mt-1.5 text-[13px] text-[#B42318]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="larkmoor-field-wrap">
                          <label
                            htmlFor="inquire-email"
                            className="larkmoor-field-label mb-1.5 block font-mono-telemetry text-[11px] text-[#475A50] transition-colors"
                          >
                            Email
                          </label>
                          <input
                            id="inquire-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            placeholder="claire@northmere.example"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                            }}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'inquire-email-error' : undefined}
                            className={`w-full border-b bg-transparent py-2.5 text-[15px] text-[#12231B] placeholder:text-[#475A50]/55 focus:outline-none ${
                              errors.email ? 'border-[#B42318]' : 'border-[#D7D2C4]'
                            }`}
                          />
                        </div>
                        {errors.email && (
                          <p
                            id="inquire-email-error"
                            role="alert"
                            className="mt-1.5 text-[13px] text-[#B42318]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Optional 1-line Note */}
                    <div>
                      <div className="larkmoor-field-wrap">
                        <label
                          htmlFor="inquire-note"
                          className="larkmoor-field-label mb-1.5 block font-mono-telemetry text-[11px] text-[#475A50] transition-colors"
                        >
                          Note (Optional)
                        </label>
                        <input
                          id="inquire-note"
                          name="note"
                          type="text"
                          placeholder="Catering, caddies, or shotgun time"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          className="w-full border-b border-[#D7D2C4] bg-transparent py-2.5 text-[15px] text-[#12231B] placeholder:text-[#475A50]/55 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Primary Submit CTA with 420ms Sheen Shimmer */}
                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      variant="pine"
                      disabled={phase === 'submitting'}
                      className="w-full sm:w-auto min-w-[240px]"
                    >
                      {phase === 'submitting' && (
                        <span
                          aria-hidden="true"
                          className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#FDFCF8]/45 to-transparent"
                        />
                      )}
                      <span>
                        {phase === 'submitting' ? 'Preparing Hold…' : 'Request Course Hold'}
                      </span>
                      <ArrowRight className="cta-arrow h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
