'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GATHERING_TYPES, SEASONS } from '../data/laAlamosaData';
import {
  validateEmailField,
  validateFullName,
  validateGuestCount,
} from '../lib/estateLogic';
import {
  GALLERY_EASE,
  MagneticButton,
  ShakeOnError,
} from './MotionPrimitives';

interface FormValues {
  fullName: string;
  email: string;
  gatheringType: string;
  preferredSeason: string;
  estimatedGuests: string;
  notes: string;
}

interface FormTouched {
  fullName: boolean;
  email: boolean;
  estimatedGuests: boolean;
}

export function InquiryForm() {
  const shouldReduce = useReducedMotion() ?? false;
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    gatheringType: GATHERING_TYPES[0],
    preferredSeason: SEASONS[1].label,
    estimatedGuests: '',
    notes: '',
  });

  const [touched, setTouched] = useState<FormTouched>({
    fullName: false,
    email: false,
    estimatedGuests: false,
  });

  const [shakeKey, setShakeKey] = useState(0);
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);

  const errors = {
    fullName: touched.fullName ? validateFullName(values.fullName) : '',
    email: touched.email ? validateEmailField(values.email) : '',
    estimatedGuests: touched.estimatedGuests ? validateGuestCount(values.estimatedGuests) : '',
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ fullName: true, email: true, estimatedGuests: true });

    const nameErr = validateFullName(values.fullName);
    const emailErr = validateEmailField(values.email);
    const guestsErr = validateGuestCount(values.estimatedGuests);

    if (nameErr || emailErr || guestsErr) {
      setSubmittedSummary(null);
      setShakeKey((k) => k + 1);
      return;
    }

    setSubmittedSummary({ ...values });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ShakeOnError shakeKey={errors.fullName ? shakeKey : 0} className="flex flex-col">
          <label htmlFor="lq-name" className="mb-1 text-sm font-medium text-ink">
            Full name
          </label>
          <input
            id="lq-name"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
            onBlur={() => setTouched((prev) => ({ ...prev, fullName: true }))}
            aria-invalid={errors.fullName ? 'true' : 'false'}
            aria-describedby="lq-name-msg"
            className="la-input"
          />
          <p id="lq-name-msg" className="la-field-message text-error">
            {errors.fullName}
          </p>
        </ShakeOnError>

        <ShakeOnError shakeKey={errors.email ? shakeKey : 0} className="flex flex-col">
          <label htmlFor="lq-email" className="mb-1 text-sm font-medium text-ink">
            Email address
          </label>
          <input
            id="lq-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
            onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby="lq-email-msg"
            className="la-input"
          />
          <p id="lq-email-msg" className="la-field-message text-error">
            {errors.email}
          </p>
        </ShakeOnError>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex flex-col">
          <label htmlFor="lq-type" className="mb-1 text-sm font-medium text-ink">
            Gathering type
          </label>
          <select
            id="lq-type"
            value={values.gatheringType}
            onChange={(e) => setValues((prev) => ({ ...prev, gatheringType: e.target.value }))}
            className="la-input"
          >
            {GATHERING_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <p className="la-field-message text-ink-muted" aria-hidden="true" />
        </div>

        <div className="flex flex-col">
          <label htmlFor="lq-season" className="mb-1 text-sm font-medium text-ink">
            Preferred season
          </label>
          <select
            id="lq-season"
            value={values.preferredSeason}
            onChange={(e) => setValues((prev) => ({ ...prev, preferredSeason: e.target.value }))}
            className="la-input"
          >
            {SEASONS.map((s) => (
              <option key={s.id} value={s.label}>
                {s.label}
              </option>
            ))}
          </select>
          <p className="la-field-message text-ink-muted" aria-hidden="true" />
        </div>

        <ShakeOnError shakeKey={errors.estimatedGuests ? shakeKey : 0} className="flex flex-col">
          <label htmlFor="lq-guests" className="mb-1 text-sm font-medium text-ink">
            Estimated guests
          </label>
          <input
            id="lq-guests"
            type="number"
            min={2}
            max={220}
            inputMode="numeric"
            value={values.estimatedGuests}
            onChange={(e) => setValues((prev) => ({ ...prev, estimatedGuests: e.target.value }))}
            onBlur={() => setTouched((prev) => ({ ...prev, estimatedGuests: true }))}
            aria-invalid={errors.estimatedGuests ? 'true' : 'false'}
            aria-describedby="lq-guests-msg"
            className="la-input tabular-nums"
          />
          <p id="lq-guests-msg" className="la-field-message text-error">
            {errors.estimatedGuests}
          </p>
        </ShakeOnError>
      </div>

      <div className="flex flex-col">
        <label htmlFor="lq-notes" className="mb-1 text-sm font-medium text-ink">
          Notes
        </label>
        <textarea
          id="lq-notes"
          value={values.notes}
          onChange={(e) => setValues((prev) => ({ ...prev, notes: e.target.value }))}
          aria-describedby="lq-notes-msg"
          className="la-textarea"
        />
        <p id="lq-notes-msg" className="la-field-message text-ink-muted">
          Optional dates, room block, or dining notes.
        </p>
      </div>

      <div className="pt-1">
        <MagneticButton type="submit" className="la-btn la-btn-accent">
          Send inquiry
        </MagneticButton>
      </div>

      <div aria-live="polite" className="min-h-[1.5em]">
        <AnimatePresence>
          {submittedSummary && (
            <motion.div
              key="inquiry-summary"
              initial={shouldReduce ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.42, ease: GALLERY_EASE }}
              className="rounded-2xl border border-rule-light bg-paper-2 p-4 text-sm text-ink"
            >
              <p className="font-medium text-ink">Inquiry summary prepared</p>
              <p className="mt-1.5 text-ink-secondary">
                {`${submittedSummary.fullName} (${submittedSummary.email}) for ${submittedSummary.gatheringType.toLowerCase()} in ${submittedSummary.preferredSeason}, approximately ${submittedSummary.estimatedGuests} guests.`}
              </p>
              <p className="mt-1.5 text-ink-muted">
                This is a preview. No message has been sent.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
