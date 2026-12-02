'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, X } from 'lucide-react';
import {
  HERO_SEASON_OPTIONS,
  SANCTUARIES,
  STAY_FORMATS,
  generateInquiryReference,
  validateReservationInquiry,
  type HeroSeasonOption,
  type ReservationFormValues,
  type ReservationReceipt,
  type ReservationValidationErrors,
  type StayFormat,
} from '../lib/solway';
import { EDITORIAL_EASE } from './EditorialPrimitives';

export interface ReservationPreset {
  stayFormat?: StayFormat;
  sanctuaryId?: string;
  season?: HeroSeasonOption;
}

export default function ReservationModal({
  open,
  preset,
  sessionKey,
  onClose,
}: {
  open: boolean;
  preset: ReservationPreset;
  sessionKey: number;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <ReservationModalDialog
          key={sessionKey}
          preset={preset}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function ReservationModalDialog({
  preset,
  onClose,
}: {
  preset: ReservationPreset;
  onClose: () => void;
}) {
  const [values, setValues] = useState<ReservationFormValues>(() => ({
    stayFormat: preset.stayFormat ?? 'Private Stay',
    sanctuaryId: preset.sanctuaryId ?? SANCTUARIES[0].id,
    season: preset.season ?? 'Autumn Mist',
    guests: 2,
    fullName: '',
    email: '',
    notes: '',
  }));
  const [errors, setErrors] = useState<ReservationValidationErrors>({});
  const [receipt, setReceipt] = useState<ReservationReceipt | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateReservationInquiry(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const sanctuary =
      SANCTUARIES.find((item) => item.id === values.sanctuaryId) ?? SANCTUARIES[0];
    const reference = generateInquiryReference(
      values.sanctuaryId,
      values.stayFormat,
      values.email
    );

    setErrors({});
    setReceipt({
      reference,
      stayFormat: values.stayFormat,
      sanctuaryName:
        values.stayFormat === 'Keyholder Fellowship'
          ? 'All 8 North Atlantic Sanctuaries'
          : sanctuary.name,
      season: values.season,
      guests: values.guests,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      notes: values.notes.trim(),
      submittedAt: '2026–2027 Ledger',
    });
  };

  return (
    <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060706]/82 p-4 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#101210] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#101210]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#72766D] uppercase">
                  {receipt ? 'Confirmation Dossier' : 'Reservation & Residency Desk'}
                </p>
                <h2
                  id="reservation-modal-title"
                  className="mt-0.5 font-serif text-2xl font-normal text-[#F4F2EC]"
                >
                  {receipt
                    ? 'Your inquiry is lodged.'
                    : 'Request dates or fellowship access.'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reservation dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#F4F2EC] transition-colors hover:bg-white/[0.1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {receipt ? (
                  <motion.div
                    key="receipt"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    data-testid="reservation-receipt"
                    className="space-y-6"
                  >
                    <div className="flex items-start gap-4 rounded-xl border border-[#7D856E]/35 bg-[#141714] p-5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2EFE9] text-[#0D0E0D]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.14em] text-[#A3A69E] uppercase">
                          Dossier Reference
                        </p>
                        <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#F4F2EC]">
                          {receipt.reference}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#A3A69E]">
                          Our house stewards will reply to{' '}
                          <span className="text-[#F4F2EC]">{receipt.email}</span>{' '}
                          within 24 hours with ferry timetables and exact date
                          holds.
                        </p>
                      </div>
                    </div>

                    <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08] text-sm">
                      <div className="flex items-baseline justify-between gap-4 py-3.5">
                        <dt className="font-mono text-xs text-[#72766D]">Format</dt>
                        <dd className="text-[#F4F2EC]">{receipt.stayFormat}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-3.5">
                        <dt className="font-mono text-xs text-[#72766D]">
                          Sanctuary
                        </dt>
                        <dd className="text-[#F4F2EC]">{receipt.sanctuaryName}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-3.5">
                        <dt className="font-mono text-xs text-[#72766D]">Season</dt>
                        <dd className="text-[#F4F2EC]">{receipt.season}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-3.5">
                        <dt className="font-mono text-xs text-[#72766D]">
                          Party Size
                        </dt>
                        <dd className="font-mono tabular-nums text-[#F4F2EC]">
                          {receipt.guests}{' '}
                          {receipt.guests === 1 ? 'Guest' : 'Guests'}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-3.5">
                        <dt className="font-mono text-xs text-[#72766D]">
                          Primary Guest
                        </dt>
                        <dd className="text-[#F4F2EC]">{receipt.fullName}</dd>
                      </div>
                      {receipt.notes ? (
                        <div className="flex flex-col gap-1.5 py-3.5">
                          <dt className="font-mono text-xs text-[#72766D]">
                            Studio &amp; Larder Notes
                          </dt>
                          <dd className="text-[#C6C9C1]">{receipt.notes}</dd>
                        </div>
                      ) : null}
                    </dl>

                    <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setReceipt(null)}
                        className="rounded-full border border-white/[0.12] bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-[#E6E3DC] transition-colors hover:bg-white/[0.1] cursor-pointer"
                      >
                        Modify Inquiry
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full bg-[#F2EFE9] px-6 py-2.5 text-xs font-medium text-[#0D0E0D] transition-colors hover:bg-white cursor-pointer"
                      >
                        Return to Solway
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    {/* Stay Format Segmented Selector */}
                    <div>
                      <span className="mb-2 block font-mono text-[11px] tracking-[0.12em] text-[#A3A69E] uppercase">
                        Stay Format
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Stay format"
                        className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                      >
                        {STAY_FORMATS.map((format) => {
                          const active = values.stayFormat === format;
                          return (
                            <button
                              key={format}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() =>
                                setValues((prev) => ({
                                  ...prev,
                                  stayFormat: format,
                                }))
                              }
                              className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#F2EFE9] bg-[#F2EFE9] text-[#0D0E0D]'
                                  : 'border-white/[0.12] bg-[#141714] text-[#C6C9C1] hover:border-white/[0.24] hover:text-white'
                              }`}
                            >
                              {format}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Sanctuary, Season, Guests */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-1">
                        <label
                          htmlFor="modal-sanctuary"
                          className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                        >
                          Sanctuary
                        </label>
                        <div className="relative">
                          <select
                            id="modal-sanctuary"
                            value={values.sanctuaryId}
                            disabled={values.stayFormat === 'Keyholder Fellowship'}
                            onChange={(e) =>
                              setValues((prev) => ({
                                ...prev,
                                sanctuaryId: e.target.value,
                              }))
                            }
                            className="w-full appearance-none rounded-xl border border-white/[0.12] bg-[#141714] px-3.5 py-2.5 pr-9 text-sm text-[#F4F2EC] focus:border-[#7D856E] focus:outline-none disabled:opacity-50"
                          >
                            {SANCTUARIES.map((item) => (
                              <option
                                key={item.id}
                                value={item.id}
                                className="bg-[#111311]"
                              >
                                {item.name}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A69E]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="modal-season"
                          className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                        >
                          Target Season
                        </label>
                        <div className="relative">
                          <select
                            id="modal-season"
                            value={values.season}
                            onChange={(e) =>
                              setValues((prev) => ({
                                ...prev,
                                season: e.target.value as HeroSeasonOption,
                              }))
                            }
                            className="w-full appearance-none rounded-xl border border-white/[0.12] bg-[#141714] px-3.5 py-2.5 pr-9 text-sm text-[#F4F2EC] focus:border-[#7D856E] focus:outline-none"
                          >
                            {HERO_SEASON_OPTIONS.map((season) => (
                              <option
                                key={season}
                                value={season}
                                className="bg-[#111311]"
                              >
                                {season}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A69E]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="modal-guests"
                          className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                        >
                          Guests
                        </label>
                        <input
                          id="modal-guests"
                          type="number"
                          min={1}
                          max={6}
                          value={values.guests}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              guests: Number.parseInt(e.target.value, 10) || 1,
                            }))
                          }
                          className="w-full rounded-xl border border-white/[0.12] bg-[#141714] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#F4F2EC] focus:border-[#7D856E] focus:outline-none"
                        />
                        {errors.guests && (
                          <p className="mt-1 font-mono text-[11px] text-[#C9B39B]">
                            {errors.guests}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Name & Email */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="modal-fullname"
                          className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                        >
                          Full Name
                        </label>
                        <input
                          id="modal-fullname"
                          type="text"
                          value={values.fullName}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }));
                            if (errors.fullName) {
                              setErrors((prev) => ({ ...prev, fullName: undefined }));
                            }
                          }}
                          placeholder="Elena Vance"
                          aria-invalid={Boolean(errors.fullName)}
                          className="w-full rounded-xl border border-white/[0.12] bg-[#141714] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#72766D] focus:border-[#7D856E] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p
                            role="alert"
                            className="mt-1.5 font-mono text-[11px] text-[#C9B39B]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="modal-email"
                          className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                        >
                          Email Address
                        </label>
                        <input
                          id="modal-email"
                          type="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }));
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="elena@studio.co.uk"
                          aria-invalid={Boolean(errors.email)}
                          className="w-full rounded-xl border border-white/[0.12] bg-[#141714] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#72766D] focus:border-[#7D856E] focus:outline-none"
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1.5 font-mono text-[11px] text-[#C9B39B]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Optional Studio / Dietary Notes */}
                    <div>
                      <label
                        htmlFor="modal-notes"
                        className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                      >
                        Studio, Larder or Transfer Notes{' '}
                        <span className="text-[#72766D]">(Optional)</span>
                      </label>
                      <textarea
                        id="modal-notes"
                        rows={3}
                        value={values.notes}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder="Dietary preferences, darkroom or acoustic room staging, preferred arrival port..."
                        className="w-full rounded-xl border border-white/[0.12] bg-[#141714] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#72766D] focus:border-[#7D856E] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                      <span className="font-mono text-[11px] text-[#72766D]">
                        No deposit required upon inquiry.
                      </span>
                      <button
                        type="submit"
                        className="rounded-full bg-[#F2EFE9] px-7 py-3 text-sm font-medium text-[#0D0E0D] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F2EC]/70 cursor-pointer"
                      >
                        Submit Inquiry Dossier
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
    </motion.div>
  );
}
