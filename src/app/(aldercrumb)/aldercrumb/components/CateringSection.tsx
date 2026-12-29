'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { CATERING_PACKAGES } from '../lib/bakery-data';
import {
  estimateCateringRange,
  validateCateringInquiry,
  type CateringFormInput,
} from '../lib/bakery';

interface CateringSectionProps {
  prefillNote?: string;
  prefillPackage?: 'pastries' | 'sourdough' | 'coffee';
  prefillCounter?: number;
  endpoint?: string;
}

interface SubmissionReceipt {
  reference: string;
  name: string;
  email: string;
  eventDate: string;
  guestCount: number;
  eventType: string;
  selections: Array<'pastries' | 'sourdough' | 'coffee'>;
  estimate: { min: number; max: number };
  localDemo?: boolean;
}

const EVENT_TYPES = [
  'Office Breakfast',
  'Weekend Brunch',
  'Private Celebration',
  'Wedding Pastry Table',
  'Other Gathering',
];

const RECEIPT_STORAGE_KEY = 'alder_crumb_last_catering_receipt';
const emptySubscribe = () => () => {};

function readStoredReceipt(defaultLocalDemo: boolean): SubmissionReceipt | null {
  try {
    const saved = window.localStorage.getItem(RECEIPT_STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved) as SubmissionReceipt;
    if (!parsed || !parsed.reference) return null;
    return {
      ...parsed,
      localDemo: typeof parsed.localDemo === 'boolean' ? parsed.localDemo : defaultLocalDemo,
    };
  } catch {
    return null;
  }
}

export default function CateringSection({
  prefillNote,
  prefillPackage,
  prefillCounter = 0,
  endpoint,
}: CateringSectionProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const todayIso = isClient ? new Date().toISOString().slice(0, 10) : '2026-01-01';

  const [form, setForm] = useState<CateringFormInput>(() => {
    const baseSelections: Array<'pastries' | 'sourdough' | 'coffee'> = [
      'pastries',
      'coffee',
    ];
    if (prefillPackage && !baseSelections.includes(prefillPackage)) {
      baseSelections.push(prefillPackage);
    }
    return {
      name: '',
      email: '',
      phone: '',
      eventDate: '',
      guestCount: '24',
      eventType: 'Office Breakfast',
      selections: baseSelections,
      message: prefillNote ?? '',
    };
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CateringFormInput | 'selections', string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [localReceipt, setLocalReceipt] = useState<SubmissionReceipt | null>(null);
  const [dismissedStoredReceipt, setDismissedStoredReceipt] = useState(false);

  const hasConfiguredEndpoint = Boolean(
    endpoint?.trim() ||
      (isClient &&
        (
          window as unknown as {
            __alderCrumbCateringEndpoint?: string;
          }
        ).__alderCrumbCateringEndpoint?.trim())
  );

  const storedReceipt =
    isClient && prefillCounter === 0 && !dismissedStoredReceipt
      ? readStoredReceipt(!hasConfiguredEndpoint)
      : null;
  const receipt = localReceipt ?? storedReceipt;

  const setReceipt = (next: SubmissionReceipt | null) => {
    setLocalReceipt(next);
    if (next === null) {
      setDismissedStoredReceipt(true);
    }
  };

  const estimate = useMemo(
    () => estimateCateringRange(form.selections, Number(form.guestCount)),
    [form.selections, form.guestCount]
  );

  const estimateLabel =
    estimate.max > 0
      ? `$${estimate.min.toLocaleString()} – $${estimate.max.toLocaleString()}`
      : 'Select packages';

  const toggleSelection = (id: 'pastries' | 'sourdough' | 'coffee') => {
    setForm((prev) => {
      const exists = prev.selections.includes(id);
      return {
        ...prev,
        selections: exists
          ? prev.selections.filter((item) => item !== id)
          : [...prev.selections, id],
      };
    });
    setErrors((prev) => ({ ...prev, selections: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateCateringInquiry(form, todayIso);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const resolvedEndpoint =
      endpoint?.trim() ||
      (typeof window !== 'undefined'
        ? (
            window as unknown as {
              __alderCrumbCateringEndpoint?: string;
            }
          ).__alderCrumbCateringEndpoint?.trim()
        : undefined);

    try {
      let nextReceipt: SubmissionReceipt;
      if (resolvedEndpoint) {
        const response = await fetch(resolvedEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            guestCount: Number(form.guestCount),
          }),
        });

        const data = await response.json();
        if (!response.ok || !data.ok) {
          if (data.errors) {
            setErrors(data.errors);
          }
          setServerError(
            data.message || 'Unable to submit your inquiry. Please try again.'
          );
          return;
        }

        nextReceipt = {
          reference: data.reference,
          name: data.summary.name,
          email: data.summary.email,
          eventDate: data.summary.eventDate,
          guestCount: data.summary.guestCount,
          eventType: data.summary.eventType,
          selections: data.summary.selections,
          estimate: data.summary.estimate,
          localDemo: false,
        };
      } else {
        const guestCount = Number(form.guestCount);
        const receiptEstimate = estimateCateringRange(
          form.selections,
          guestCount
        );
        const suffix = String(Date.now() % 10000).padStart(4, '0');
        nextReceipt = {
          reference: `AC-${todayIso.slice(0, 4)}-${suffix}`,
          name: form.name.trim(),
          email: form.email.trim(),
          eventDate: form.eventDate,
          guestCount,
          eventType: form.eventType,
          selections: [...form.selections],
          estimate: receiptEstimate,
          localDemo: true,
        };
      }
      setReceipt(nextReceipt);
      try {
        window.localStorage.setItem(
          RECEIPT_STORAGE_KEY,
          JSON.stringify(nextReceipt)
        );
      } catch {
        // Ignore storage write errors
      }
    } catch {
      setServerError(
        'Could not reach the bakery server. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartNew = () => {
    setReceipt(null);
    setServerError(null);
    setErrors({});
    try {
      window.localStorage.removeItem(RECEIPT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="catering"
      className="scroll-mt-20 border-t border-rule bg-linen py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Distilled Editorial Intro */}
          <EditorialReveal className="lg:col-span-5">
            <p className="text-sm font-medium text-sage">Catering</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-tight text-ink [text-wrap:balance]">
              Warm pastry tables &amp; coffee service.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Custom bakes with 48 hours notice, allergen-labeled for pickup or Seattle delivery.
            </p>

            {/* Transparent Package Pricing */}
            <div className="mt-8 border-t border-rule">
              <dl className="divide-y divide-rule">
                {CATERING_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="py-4 transition-colors hover:bg-canvas/40 sm:px-1"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-display text-base font-medium text-ink">
                        {pkg.label}
                      </dt>
                      <dd className="shrink-0 text-sm font-semibold tabular-nums text-sage">
                        ${pkg.perGuestMin}–${pkg.perGuestMax} / guest
                      </dd>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {pkg.detail}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          </EditorialReveal>

          {/* Right Form or Confirmation Receipt */}
          <EditorialReveal delay={0.08} className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-rule bg-canvas p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {receipt ? (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    data-testid="catering-confirmation"
                  >
                    <div className="flex items-center gap-3 text-sage">
                      <motion.span
                        initial={{ scale: 0.4, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={TACTILE_SPRING}
                      >
                        <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                      </motion.span>
                      <h3 className="font-display text-2xl font-medium text-ink">
                        {receipt.localDemo ? 'Local demo estimate' : 'Inquiry received'}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {receipt.localDemo ? (
                        <>
                          Thanks, <span className="font-semibold">{receipt.name}</span>. This
                          summary is an unsent local demo saved only in your browser — nothing
                          was sent to a server or emailed.
                        </>
                      ) : (
                        <>
                          Thanks, <span className="font-semibold">{receipt.name}</span>. We&apos;ll
                          reply to <span className="font-medium">{receipt.email}</span> within one
                          business day.
                        </>
                      )}
                    </p>

                    <dl className="mt-6 divide-y divide-rule border-y border-rule text-sm">
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">Reference number</dt>
                        <dd className="font-semibold tabular-nums text-ink">
                          {receipt.reference}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">Event date</dt>
                        <dd className="tabular-nums text-ink">{receipt.eventDate}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">Event type</dt>
                        <dd className="text-ink">{receipt.eventType}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">Estimated guests</dt>
                        <dd className="tabular-nums text-ink">{receipt.guestCount}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">Estimated budget range</dt>
                        <dd className="font-semibold tabular-nums text-sage">
                          ${receipt.estimate.min.toLocaleString()} – $
                          {receipt.estimate.max.toLocaleString()}
                        </dd>
                      </div>
                    </dl>

                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleStartNew}
                      className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-md border border-rule px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-linen focus-visible:outline-2 focus-visible:outline-sage"
                    >
                      Submit another inquiry
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="catering-name"
                          className="mb-1.5 block text-sm font-medium text-ink"
                        >
                          Full name
                        </label>
                        <input
                          id="catering-name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'err-name' : undefined}
                          placeholder="Claire Sato"
                          className={`min-h-[44px] w-full rounded-md border bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-muted/65 transition-colors focus:border-sage focus:outline-none ${
                            errors.name ? 'border-rust' : 'border-rule'
                          }`}
                        />
                        <AnimatePresence>
                          {errors.name && (
                            <motion.p
                              id="err-name"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="mt-1 text-xs font-medium text-rust"
                            >
                              {errors.name}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label
                          htmlFor="catering-email"
                          className="mb-1.5 block text-sm font-medium text-ink"
                        >
                          Email address
                        </label>
                        <input
                          id="catering-email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'err-email' : undefined}
                          placeholder="claire@company.com"
                          className={`min-h-[44px] w-full rounded-md border bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-muted/65 transition-colors focus:border-sage focus:outline-none ${
                            errors.email ? 'border-rust' : 'border-rule'
                          }`}
                        />
                        <AnimatePresence>
                          {errors.email && (
                            <motion.p
                              id="err-email"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="mt-1 text-xs font-medium text-rust"
                            >
                              {errors.email}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="catering-date"
                          className="mb-1.5 block text-sm font-medium text-ink"
                        >
                          Event date
                        </label>
                        <input
                          id="catering-date"
                          type="date"
                          min={todayIso}
                          value={form.eventDate}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, eventDate: e.target.value }));
                            setErrors((prev) => ({ ...prev, eventDate: undefined }));
                          }}
                          aria-invalid={Boolean(errors.eventDate)}
                          aria-describedby={errors.eventDate ? 'err-date' : undefined}
                          className={`min-h-[44px] w-full rounded-md border bg-canvas px-3 py-2 text-sm tabular-nums text-ink transition-colors focus:border-sage focus:outline-none ${
                            errors.eventDate ? 'border-rust' : 'border-rule'
                          }`}
                        />
                        <AnimatePresence>
                          {errors.eventDate && (
                            <motion.p
                              id="err-date"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="mt-1 text-xs font-medium text-rust"
                            >
                              {errors.eventDate}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label
                          htmlFor="catering-guests"
                          className="mb-1.5 block text-sm font-medium text-ink"
                        >
                          Guests
                        </label>
                        <input
                          id="catering-guests"
                          type="number"
                          min={8}
                          max={300}
                          value={form.guestCount}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, guestCount: e.target.value }));
                            setErrors((prev) => ({ ...prev, guestCount: undefined }));
                          }}
                          aria-invalid={Boolean(errors.guestCount)}
                          aria-describedby={errors.guestCount ? 'err-guests' : undefined}
                          className={`min-h-[44px] w-full rounded-md border bg-canvas px-3.5 py-2 text-sm tabular-nums text-ink transition-colors focus:border-sage focus:outline-none ${
                            errors.guestCount ? 'border-rust' : 'border-rule'
                          }`}
                        />
                        <AnimatePresence>
                          {errors.guestCount && (
                            <motion.p
                              id="err-guests"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="mt-1 text-xs font-medium text-rust"
                            >
                              {errors.guestCount}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label
                          htmlFor="catering-type"
                          className="mb-1.5 block text-sm font-medium text-ink"
                        >
                          Event type
                        </label>
                        <select
                          id="catering-type"
                          value={form.eventType}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, eventType: e.target.value }))
                          }
                          className="min-h-[44px] w-full rounded-md border border-rule bg-canvas px-3 py-2 text-sm text-ink transition-colors focus:border-sage focus:outline-none"
                        >
                          {EVENT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Tactile Package Selections */}
                    <fieldset>
                      <legend className="mb-2 text-sm font-medium text-ink">
                        Include
                      </legend>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {CATERING_PACKAGES.map((pkg) => {
                          const checked = form.selections.includes(pkg.id);
                          return (
                            <motion.label
                              key={pkg.id}
                              whileHover={{ y: -1 }}
                              whileTap={{ scale: 0.97 }}
                              transition={{ duration: 0.14 }}
                              className={`flex min-h-[46px] cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2.5 text-sm transition-colors ${
                                checked
                                  ? 'border-sage bg-sage-soft/75 text-ink'
                                  : 'border-rule bg-canvas text-ink-soft hover:bg-linen/50'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleSelection(pkg.id)}
                                className="mt-0.5 h-4 w-4 accent-sage"
                              />
                              <span className="leading-snug font-medium">
                                {pkg.id === 'pastries'
                                  ? 'Pastry Boxes'
                                  : pkg.id === 'sourdough'
                                  ? 'Sourdough Loaves'
                                  : 'Coffee Carafes'}
                              </span>
                            </motion.label>
                          );
                        })}
                      </div>
                      <AnimatePresence>
                        {errors.selections && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="mt-1.5 text-xs font-medium text-rust"
                          >
                            {errors.selections}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </fieldset>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="catering-phone"
                          className="mb-1.5 block text-sm font-medium text-ink"
                        >
                          Phone <span className="font-normal text-muted">(optional)</span>
                        </label>
                        <input
                          id="catering-phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="(206) 555-0148"
                          className="min-h-[44px] w-full rounded-md border border-rule bg-canvas px-3.5 py-2 text-sm tabular-nums text-ink placeholder:text-muted/65 transition-colors focus:border-sage focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col justify-end overflow-hidden rounded-md bg-linen/75 px-4 py-2.5">
                        <span className="text-xs text-muted">Estimated range</span>
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={estimateLabel}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                            className="font-display text-lg font-medium tabular-nums text-ink"
                          >
                            {estimateLabel}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="catering-notes"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Notes &amp; dietary requests
                      </label>
                      <textarea
                        id="catering-notes"
                        rows={2}
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Delivery time, vegan/nut-free counts, or favorite loaves..."
                        className="w-full rounded-md border border-rule bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-muted/65 transition-colors focus:border-sage focus:outline-none"
                      />
                    </div>

                    {serverError && (
                      <p
                        role="alert"
                        className="rounded-md border border-rust/30 bg-rust/10 px-4 py-2.5 text-sm text-rust"
                      >
                        {serverError}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-sage px-6 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-sage-hover disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage sm:w-auto"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending inquiry...
                        </>
                      ) : (
                        'Request catering quote'
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
