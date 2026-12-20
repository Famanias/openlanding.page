'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Check } from 'lucide-react';
import { SHOWROOM_CITIES, TRADE_PERKS } from '../../data/caleraData';
import { validateTradeForm, type TradeFormValues } from '../../lib/caleraCalc';
import {
  ApertureFrame,
  KILN_EASE,
  MaskLineReveal,
  ParallaxPlate,
  VIEWPORT_ONCE,
} from './KilnMotion';
import { MediaSlot } from './MediaSlot';

const EMPTY_TRADE: TradeFormValues = {
  fullName: '',
  studioRole: '',
  cityAndSqFt: '',
  email: '',
  notes: '',
};

interface TradeSectionProps {
  mediaMap: Record<string, string>;
}

export function TradeSection({ mediaMap }: TradeSectionProps) {
  const [values, setValues] = useState<TradeFormValues>(EMPTY_TRADE);
  const [touched, setTouched] = useState<Partial<Record<keyof TradeFormValues, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof TradeFormValues, string>>>({});
  const [hasSubmittedInvalid, setHasSubmittedInvalid] = useState(false);
  const [submittedPreview, setSubmittedPreview] = useState(false);

  const handleChange = (field: keyof TradeFormValues, nextValue: string) => {
    const next = { ...values, [field]: nextValue };
    setValues(next);
    if (touched[field] || hasSubmittedInvalid) {
      const nextErrors = validateTradeForm(next);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof TradeFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateTradeForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateTradeForm(values);
    setErrors(validation);
    setTouched({
      fullName: true,
      studioRole: true,
      cityAndSqFt: true,
      email: true,
      notes: true,
    });

    if (Object.keys(validation).length > 0) {
      setHasSubmittedInvalid(true);
      return;
    }

    setHasSubmittedInvalid(false);
    setSubmittedPreview(true);
  };

  const handleReset = () => {
    setValues(EMPTY_TRADE);
    setTouched({});
    setErrors({});
    setHasSubmittedInvalid(false);
    setSubmittedPreview(false);
  };

  return (
    <section
      id="trade"
      className="surface-paper trade-section scroll-band"
      aria-labelledby="trade-heading"
    >
      <div className="container-calera trade-grid">
        {/* Left 5fr: Factory plate, heading, verified trade perks, showroom cities */}
        <div className="flex flex-col gap-6 min-w-0">
          <div
            className="trade-plate-wrap w-full overflow-hidden rounded"
            style={{
              aspectRatio: '4 / 3',
              border: '1px solid var(--color-rule-light)',
            }}
          >
            <ApertureFrame direction="bottom" duration={0.86}>
              <ParallaxPlate range={16}>
                <MediaSlot
                  plateId="studio-aromas-trade"
                  ariaLabel="Sunlit Aromas factory worktable with glaze sample boards, elevation sheets, and numbered ceramic color chips"
                  imagePrompt="Sunlit Aromas California tile showroom worktable with glaze sample boards, 3D architectural elevation sheets, and wall racks of numbered ceramic color chips, no text."
                  mediaMap={mediaMap}
                />
              </ParallaxPlate>
            </ApertureFrame>
          </div>

          <div className="flex flex-col gap-2">
            <h2 id="trade-heading">
              <MaskLineReveal lines={['Free architectural trade program']} />
            </h2>
            <p className="prose-limit" style={{ color: 'var(--color-ink-secondary)' }}>
              Free trade support for architects, designers, and builders.
            </p>
          </div>

          <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
            {TRADE_PERKS.map((perk, idx) => (
              <motion.li
                key={perk}
                className="flex items-center gap-2.5 text-sm font-medium"
                initial={{ x: -10, opacity: 0.001 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: KILN_EASE }}
              >
                <Check
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  style={{ color: 'var(--color-accent)', flexShrink: 0 }}
                />
                <span>{perk}</span>
              </motion.li>
            ))}
          </ul>

          <div
            className="pt-4 flex flex-col gap-2"
            style={{ borderTop: '1px solid var(--color-rule-light)' }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '0.9375rem',
                color: 'var(--color-ink)',
              }}
            >
              Factory and showrooms
            </h3>
            <ul className="list-none m-0 p-0 flex flex-col gap-1.5 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
              {SHOWROOM_CITIES.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right 7fr: 5-field Trade Account & Consultation Form */}
        <div className="min-w-0">
          <AnimatePresence mode="wait" initial={false}>
          {submittedPreview ? (
            <motion.div
              key="trade-summary"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: KILN_EASE }}
              className="flex flex-col gap-5 p-6 rounded"
              style={{
                backgroundColor: 'var(--color-paper-2)',
                border: '1px solid var(--color-rule-light)',
              }}
              aria-live="polite"
              data-testid="trade-demo-preview"
            >
              <div className="flex flex-col gap-2">
                <h3>Trade request summary (demo preview, not sent)</h3>
                <p className="text-sm" style={{ color: 'var(--color-ink-secondary)' }}>
                  No order, reservation, or inquiry was sent because no backend
                  endpoint is configured yet.
                </p>
              </div>
              <dl
                className="flex flex-col m-0"
                style={{
                  borderTop: '1px solid var(--color-rule-light)',
                  borderBottom: '1px solid var(--color-rule-light)',
                }}
              >
                {[
                  ['Full name', values.fullName],
                  ['Studio or role', values.studioRole],
                  ['Project city and sq ft', values.cityAndSqFt],
                  ['Email address', values.email],
                  ['Timeline and glaze notes', values.notes],
                ].map(([term, desc]) => (
                  <div
                    key={term}
                    className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm"
                    style={{ borderBottom: '1px solid var(--color-rule-light)' }}
                  >
                    <dt style={{ color: 'var(--color-ink-muted)' }}>{term}</dt>
                    <dd className="m-0 font-medium">{desc}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <button
                  type="button"
                  className="btn btn-outline-light btn-lg"
                  onClick={handleReset}
                >
                  Reset form
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="trade-form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: KILN_EASE }}
              data-endpoint=""
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              <AnimatePresence>
                {hasSubmittedInvalid && Object.values(errors).some(Boolean) && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: KILN_EASE }}
                    className="form-alert-light"
                    role="alert"
                    data-testid="trade-form-alert"
                  >
                    <AlertCircle
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      style={{ flexShrink: 0, marginTop: '0.15rem' }}
                    />
                    <span>Review the highlighted fields below before previewing your trade request.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="field-group">
                  <label htmlFor="trade-full-name" className="field-label">
                    Full name
                  </label>
                  <input
                    id="trade-full-name"
                    type="text"
                    value={values.fullName}
                    onChange={(event) => handleChange('fullName', event.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby="trade-full-name-err"
                    placeholder="Elena Navarro"
                    className="field-input"
                  />
                  <span id="trade-full-name-err" className="field-error-slot">
                    {errors.fullName || ''}
                  </span>
                </div>

                <div className="field-group">
                  <label htmlFor="trade-studio-role" className="field-label">
                    Studio or role
                  </label>
                  <input
                    id="trade-studio-role"
                    type="text"
                    value={values.studioRole}
                    onChange={(event) => handleChange('studioRole', event.target.value)}
                    onBlur={() => handleBlur('studioRole')}
                    aria-invalid={Boolean(errors.studioRole)}
                    aria-describedby="trade-studio-role-err"
                    placeholder="Project Architect"
                    className="field-input"
                  />
                  <span id="trade-studio-role-err" className="field-error-slot">
                    {errors.studioRole || ''}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="field-group">
                  <label htmlFor="trade-city-sqft" className="field-label">
                    Project city and estimated sq ft
                  </label>
                  <input
                    id="trade-city-sqft"
                    type="text"
                    value={values.cityAndSqFt}
                    onChange={(event) => handleChange('cityAndSqFt', event.target.value)}
                    onBlur={() => handleBlur('cityAndSqFt')}
                    aria-invalid={Boolean(errors.cityAndSqFt)}
                    aria-describedby="trade-city-sqft-err"
                    placeholder="San Francisco, 140 sq ft"
                    className="field-input"
                  />
                  <span id="trade-city-sqft-err" className="field-error-slot">
                    {errors.cityAndSqFt || ''}
                  </span>
                </div>

                <div className="field-group">
                  <label htmlFor="trade-email" className="field-label">
                    Email address
                  </label>
                  <input
                    id="trade-email"
                    type="email"
                    value={values.email}
                    onChange={(event) => handleChange('email', event.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby="trade-email-err"
                    placeholder="elena@studio.com"
                    className="field-input"
                  />
                  <span id="trade-email-err" className="field-error-slot">
                    {errors.email || ''}
                  </span>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="trade-notes" className="field-label">
                  Timeline and glaze notes
                </label>
                <textarea
                  id="trade-notes"
                  value={values.notes}
                  onChange={(event) => handleChange('notes', event.target.value)}
                  onBlur={() => handleBlur('notes')}
                  aria-invalid={Boolean(errors.notes)}
                  aria-describedby="trade-notes-err"
                  placeholder="Target ship date, preferred shapes, or 3D rendering request"
                  className="field-textarea"
                />
                <span id="trade-notes-err" className="field-error-slot">
                  {errors.notes || ''}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="btn btn-primary-light btn-lg">
                  <span>Request trade account</span>
                </button>
                <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>
                  Demo preview form. No submission leaves your browser.
                </p>
              </div>
            </motion.form>
          )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
