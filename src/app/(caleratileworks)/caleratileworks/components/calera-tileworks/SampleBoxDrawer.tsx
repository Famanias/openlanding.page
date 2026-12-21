'use client';

import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import type {
  SampleSwatch,
  ShippingRegion,
  TileScopeLot,
} from '../../data/caleraData';
import {
  calculateBagTotals,
  formatCurrency,
  FREE_SAMPLE_ALLOWANCE,
  GROUT_RELEASE_PRICE,
  SAMPLE_SWATCH_PRICE,
  validateBagCheckout,
  type BagCheckoutValues,
} from '../../lib/caleraCalc';
import { DigitTick, KILN_EASE, KILN_SPRING } from './KilnMotion';
import { useOverlayA11y } from './useOverlayA11y';

interface SampleBoxDrawerProps {
  isOpen: boolean;
  swatches: SampleSwatch[];
  scopeLots: TileScopeLot[];
  groutReleaseQty: number;
  shippingRegion: ShippingRegion;
  onClose: () => void;
  onRemoveSwatch: (id: string) => void;
  onRemoveScopeLot: (id: string) => void;
  onChangeGroutReleaseQty: (next: number) => void;
  onChangeShippingRegion: (region: ShippingRegion) => void;
}

export function SampleBoxDrawer({
  isOpen,
  swatches,
  scopeLots,
  groutReleaseQty,
  shippingRegion,
  onClose,
  onRemoveSwatch,
  onRemoveScopeLot,
  onChangeGroutReleaseQty,
  onChangeShippingRegion,
}: SampleBoxDrawerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [values, setValues] = useState<BagCheckoutValues>({
    recipientName: '',
    recipientEmail: '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof BagCheckoutValues, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof BagCheckoutValues, string>>>({});
  const [hasSubmittedInvalid, setHasSubmittedInvalid] = useState(false);
  const [previewSent, setPreviewSent] = useState(false);

  useOverlayA11y(isOpen, panelRef, onClose, closeBtnRef);

  const totals = useMemo(
    () => calculateBagTotals(swatches, scopeLots, groutReleaseQty, shippingRegion),
    [swatches, scopeLots, groutReleaseQty, shippingRegion]
  );

  const hasAnyItems =
    swatches.length > 0 || scopeLots.length > 0 || groutReleaseQty > 0;
  const meterScale = Math.min(1, totals.freeSwatchesApplied / FREE_SAMPLE_ALLOWANCE);

  const updateField = (field: keyof BagCheckoutValues, nextValue: string) => {
    const next = { ...values, [field]: nextValue };
    setValues(next);
    if (touched[field] || hasSubmittedInvalid) {
      const nextErrors = validateBagCheckout(next);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof BagCheckoutValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateBagCheckout(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBagCheckout(values);
    setErrors(validation);
    setTouched({ recipientName: true, recipientEmail: true });

    if (Object.keys(validation).length > 0) {
      setHasSubmittedInvalid(true);
      return;
    }

    setHasSubmittedInvalid(false);
    setPreviewSent(true);
  };

  const handleContinueBrowsing = () => {
    setPreviewSent(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment key="sample-box-overlay">
          <motion.div
            className="overlay-scrim"
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: KILN_EASE }}
          />
          <div className="drawer-root">
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Sample box and tile scope bag"
              className="drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: KILN_EASE }}
            >
          <div
            className="flex items-center justify-between gap-3 px-5 py-4"
            style={{ borderBottom: '1px solid var(--color-rule-light)' }}
          >
            <h3 className="min-w-0">Sample box and scope</h3>
            <button
              ref={closeBtnRef}
              type="button"
              className="btn btn-outline-light btn-icon-sq"
              onClick={onClose}
              aria-label="Close sample box"
            >
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
            {previewSent ? (
              <div
                className="flex flex-col gap-4 py-2"
                aria-live="polite"
                data-testid="bag-demo-preview"
              >
                <div className="flex flex-col gap-2">
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                    Sample and scope summary (demo preview, not sent)
                  </h4>
                  <p className="text-sm" style={{ color: 'var(--color-ink-secondary)' }}>
                    No order or kiln reservation was sent because no backend
                    endpoint is configured yet.
                  </p>
                </div>

                <dl
                  className="flex flex-col m-0 py-2"
                  style={{
                    borderTop: '1px solid var(--color-rule-light)',
                    borderBottom: '1px solid var(--color-rule-light)',
                  }}
                >
                  <div className="flex justify-between py-2 text-sm">
                    <dt style={{ color: 'var(--color-ink-muted)' }}>Recipient</dt>
                    <dd className="m-0 font-medium">{values.recipientName}</dd>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <dt style={{ color: 'var(--color-ink-muted)' }}>Email</dt>
                    <dd className="m-0">{values.recipientEmail}</dd>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <dt style={{ color: 'var(--color-ink-muted)' }}>Sample swatches</dt>
                    <dd className="m-0 tabular">
                      {totals.swatchCount} ({totals.freeSwatchesApplied} free)
                    </dd>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <dt style={{ color: 'var(--color-ink-muted)' }}>Tile scope area</dt>
                    <dd className="m-0 tabular">{totals.totalScopeSqFt} sq ft</dd>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <dt style={{ color: 'var(--color-ink-muted)' }}>Grout Release Sealer</dt>
                    <dd className="m-0 tabular">{totals.groutReleaseQty} qt</dd>
                  </div>
                  <div className="flex justify-between py-2 text-sm font-medium">
                    <dt>Estimated summary total</dt>
                    <dd className="m-0 tabular">{formatCurrency(totals.grandTotal)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="btn btn-primary-light btn-lg w-full"
                  onClick={handleContinueBrowsing}
                >
                  Continue browsing
                </button>
              </div>
            ) : (
              <>
                {/* 5-Free-Samples Meter */}
                <div
                  className="flex flex-col gap-2 pb-4"
                  style={{ borderBottom: '1px solid var(--color-rule-light)' }}
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">First 5 samples free</span>
                    <span className="tabular" style={{ color: 'var(--color-ink-muted)' }} aria-live="polite">
                      {totals.freeSwatchesApplied} of {FREE_SAMPLE_ALLOWANCE} complimentary swatches filled
                    </span>
                  </div>
                  <div
                    className="w-full h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--color-paper-2)' }}
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={FREE_SAMPLE_ALLOWANCE}
                    aria-valuenow={totals.freeSwatchesApplied}
                    aria-label="Complimentary sample allowance"
                  >
                    <motion.div
                      className="h-full w-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: meterScale }}
                      transition={KILN_SPRING}
                      style={{
                        transformOrigin: '0% 50%',
                        backgroundColor: 'var(--color-accent)',
                        willChange: 'transform',
                      }}
                    />
                  </div>
                  <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>
                    Additional swatches are ${SAMPLE_SWATCH_PRICE} each.
                  </p>
                </div>

                {/* Sample Swatches List */}
                <div className="flex flex-col gap-2">
                  <h4
                    className="text-sm font-medium m-0"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--color-ink)' }}
                  >
                    Sample swatches ({swatches.length})
                  </h4>
                  {swatches.length === 0 ? (
                    <p className="text-sm py-2" style={{ color: 'var(--color-ink-muted)' }}>
                      No swatches selected yet. Add any glaze from the specimen board.
                    </p>
                  ) : (
                    <ul className="list-none m-0 p-0 flex flex-col">
                      {swatches.map((swatch, index) => {
                        const isFree = index < FREE_SAMPLE_ALLOWANCE;
                        return (
                          <li
                            key={swatch.id}
                            className="flex items-center justify-between gap-3 py-2.5"
                            style={{ borderBottom: '1px solid var(--color-rule-light)' }}
                          >
                            <div className="min-w-0 flex flex-col">
                              <span className="text-sm font-medium truncate">
                                {swatch.glazeName}
                              </span>
                              <span
                                className="text-xs"
                                style={{ color: 'var(--color-ink-muted)' }}
                              >
                                {swatch.shapeLabel} ({swatch.colorLevelCode})
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-sm tabular" style={{ color: 'var(--color-ink-secondary)' }}>
                                {isFree ? '$0 free' : `$${SAMPLE_SWATCH_PRICE}`}
                              </span>
                              <button
                                type="button"
                                className="btn btn-text-light btn-icon-sq"
                                aria-label={`Remove ${swatch.glazeName} ${swatch.shapeLabel} sample`}
                                onClick={() => onRemoveSwatch(swatch.id)}
                              >
                                <Trash2 size={16} strokeWidth={1.5} aria-hidden="true" />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Tile Scope Lots */}
                {scopeLots.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <h4
                      className="text-sm font-medium m-0"
                      style={{ fontFamily: 'var(--font-body)', color: 'var(--color-ink)' }}
                    >
                      Tile scope lots ({scopeLots.length})
                    </h4>
                    <ul className="list-none m-0 p-0 flex flex-col">
                      {scopeLots.map((lot) => (
                        <li
                          key={lot.id}
                          className="flex items-start justify-between gap-3 py-2.5"
                          style={{ borderBottom: '1px solid var(--color-rule-light)' }}
                        >
                          <div className="min-w-0 flex flex-col gap-0.5">
                            <span className="text-sm font-medium">
                              {lot.glazeName} {lot.shapeLabel}
                            </span>
                            <span className="text-xs tabular" style={{ color: 'var(--color-ink-muted)' }}>
                              {lot.orderableSqFt} sq ft at {formatCurrency(lot.unitPrice)}/sq ft
                            </span>
                            <span className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>
                              V{lot.variation} with {lot.groutLabel} grout
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-sm font-medium tabular">
                              {formatCurrency(lot.tileSubtotal)}
                            </span>
                            <button
                              type="button"
                              className="btn btn-text-light btn-icon-sq"
                              aria-label={`Remove ${lot.glazeName} ${lot.shapeLabel} tile lot`}
                              onClick={() => onRemoveScopeLot(lot.id)}
                            >
                              <Trash2 size={16} strokeWidth={1.5} aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Grout Release Sealer Stepper */}
                <div
                  className="flex items-center justify-between gap-3 py-3"
                  style={{
                    borderTop: '1px solid var(--color-rule-light)',
                    borderBottom: '1px solid var(--color-rule-light)',
                  }}
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">
                      Grout Release Sealer
                    </span>
                    <span className="text-xs tabular" style={{ color: 'var(--color-ink-muted)' }}>
                      ${GROUT_RELEASE_PRICE}/qt for crackle and crazing glazes
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      className="btn btn-outline-light btn-icon-sq"
                      onClick={() => onChangeGroutReleaseQty(Math.max(0, groutReleaseQty - 1))}
                      disabled={groutReleaseQty <= 0}
                      aria-label="Decrease Grout Release Sealer quantity"
                    >
                      <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <span
                      className="w-7 text-center text-sm font-medium tabular"
                      data-testid="grout-release-qty"
                      aria-live="polite"
                    >
                      <DigitTick value={groutReleaseQty} />
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline-light btn-icon-sq"
                      onClick={() => onChangeGroutReleaseQty(groutReleaseQty + 1)}
                      aria-label="Increase Grout Release Sealer quantity"
                    >
                      <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Shipping region selector */}
                <div className="field-group">
                  <label htmlFor="shipping-region-select" className="field-label">
                    Shipping region
                  </label>
                  <select
                    id="shipping-region-select"
                    value={shippingRegion}
                    onChange={(event) =>
                      onChangeShippingRegion(event.target.value as ShippingRegion)
                    }
                    className="field-select"
                  >
                    <option value="continental-us">Continental US: $15 flat</option>
                    <option value="ak-hi-ca">Alaska, Hawaii, and Canada: $20 flat</option>
                  </select>
                </div>

                {/* Totals breakdown */}
                <div
                  className="flex flex-col gap-1.5 py-3 text-sm"
                  aria-live="polite"
                  style={{
                    borderTop: '1px solid var(--color-rule-light)',
                    borderBottom: '1px solid var(--color-rule-light)',
                  }}
                >
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--color-ink-muted)' }}>
                      Swatches ({totals.swatchCount} at ${SAMPLE_SWATCH_PRICE})
                    </span>
                    <span className="tabular">{formatCurrency(totals.swatchGross)}</span>
                  </div>
                  {totals.swatchCredit > 0 && (
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-accent)' }}>
                        First 5 samples credit
                      </span>
                      <span className="tabular" style={{ color: 'var(--color-accent)' }}>
                        -{formatCurrency(totals.swatchCredit)}
                      </span>
                    </div>
                  )}
                  {totals.scopeSubtotal > 0 && (
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-ink-muted)' }}>
                        Tile scope ({totals.totalScopeSqFt} sq ft)
                      </span>
                      <span className="tabular">{formatCurrency(totals.scopeSubtotal)}</span>
                    </div>
                  )}
                  {totals.smallBatchFee > 0 && (
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-warning-ink)' }}>
                        Small-batch setup fee (under 25 sq ft)
                      </span>
                      <span className="tabular" data-testid="bag-setup-fee" style={{ color: 'var(--color-warning-ink)' }}>
                        +{formatCurrency(totals.smallBatchFee)}
                      </span>
                    </div>
                  )}
                  {totals.groutReleaseSubtotal > 0 && (
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-ink-muted)' }}>
                        Grout Release Sealer ({totals.groutReleaseQty} qt)
                      </span>
                      <span className="tabular">{formatCurrency(totals.groutReleaseSubtotal)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--color-ink-muted)' }}>Flat shipping</span>
                    <span className="tabular">{formatCurrency(totals.shippingFee)}</span>
                  </div>
                  <div
                    className="flex justify-between pt-2 mt-1 text-base font-medium"
                    style={{ borderTop: '1px solid var(--color-rule-light)' }}
                  >
                    <span>Estimated total</span>
                    <span className="tabular" data-testid="bag-grand-total">
                      <DigitTick value={formatCurrency(totals.grandTotal)} />
                    </span>
                  </div>
                </div>

                {/* Honest zero-backend summary form */}
                <form
                  data-endpoint=""
                  noValidate
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3"
                >
                  {hasSubmittedInvalid && Object.values(errors).some(Boolean) && (
                    <div className="form-alert-light" role="alert">
                      <AlertCircle size={16} strokeWidth={1.5} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                      <span>Complete your recipient name and valid email to preview this summary.</span>
                    </div>
                  )}

                  <div className="field-group">
                    <label htmlFor="bag-recipient-name" className="field-label">
                      Recipient name
                    </label>
                    <input
                      id="bag-recipient-name"
                      type="text"
                      value={values.recipientName}
                      onChange={(event) => updateField('recipientName', event.target.value)}
                      onBlur={() => handleBlur('recipientName')}
                      aria-invalid={Boolean(errors.recipientName)}
                      aria-describedby="bag-recipient-name-err"
                      placeholder="Maya Lin"
                      className="field-input"
                    />
                    <span id="bag-recipient-name-err" className="field-error-slot">
                      {errors.recipientName || ''}
                    </span>
                  </div>

                  <div className="field-group">
                    <label htmlFor="bag-recipient-email" className="field-label">
                      Email address
                    </label>
                    <input
                      id="bag-recipient-email"
                      type="email"
                      value={values.recipientEmail}
                      onChange={(event) => updateField('recipientEmail', event.target.value)}
                      onBlur={() => handleBlur('recipientEmail')}
                      aria-invalid={Boolean(errors.recipientEmail)}
                      aria-describedby="bag-recipient-email-err"
                      placeholder="name@studio.com"
                      className="field-input"
                    />
                    <span id="bag-recipient-email-err" className="field-error-slot">
                      {errors.recipientEmail || ''}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary-light btn-lg w-full"
                    disabled={!hasAnyItems}
                  >
                    Preview order summary
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </React.Fragment>
      )}
    </AnimatePresence>
  );
}
