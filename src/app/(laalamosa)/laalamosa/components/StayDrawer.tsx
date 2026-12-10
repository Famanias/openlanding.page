'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ROOMS,
  SEASONAL_OFFERS,
  SPA_TREATMENTS,
  type OfferId,
  type RoomId,
} from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import {
  calculateStayEstimate,
  validateCheckIn,
  validateCheckOut,
} from '../lib/estateLogic';
import { Dialog } from './Dialog';
import {
  GALLERY_EASE,
  MagneticButton,
  RollingNumber,
  ShakeOnError,
  TACTILE_SPRING,
} from './MotionPrimitives';

const DINNER_OPTIONS = [
  'No preference',
  'First evening at Campo',
  'Second evening at Campo',
  'Bar Campo botanical spirits',
] as const;

export function StayDrawer() {
  const {
    stayDrawerOpen,
    closeStayDrawer,
    stayDraft,
    updateStayDraft,
    toggleSpaTreatment,
  } = useEstate();

  const shouldReduce = useReducedMotion() ?? false;
  const [touchedDates, setTouchedDates] = useState({ checkIn: false, checkOut: false });
  const [shakeKey, setShakeKey] = useState(0);
  const [summarySubmitted, setSummarySubmitted] = useState(false);

  const handleClose = () => {
    setSummarySubmitted(false);
    setTouchedDates({ checkIn: false, checkOut: false });
    closeStayDrawer();
  };

  const checkInError = touchedDates.checkIn ? validateCheckIn(stayDraft.checkIn) : '';
  const checkOutError = touchedDates.checkOut
    ? validateCheckOut(stayDraft.checkIn, stayDraft.checkOut)
    : '';

  const activeRoom = ROOMS.find((r) => r.id === stayDraft.roomId) ?? ROOMS[0];
  const activeOffer = SEASONAL_OFFERS.find((o) => o.id === stayDraft.offerId) ?? null;
  const estimate = calculateStayEstimate({
    roomId: stayDraft.roomId,
    checkIn: stayDraft.checkIn,
    checkOut: stayDraft.checkOut,
    selectedSpaIds: stayDraft.selectedSpaIds,
    offerId: stayDraft.offerId,
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouchedDates({ checkIn: true, checkOut: true });

    const inErr = validateCheckIn(stayDraft.checkIn);
    const outErr = validateCheckOut(stayDraft.checkIn, stayDraft.checkOut);
    if (inErr || outErr) {
      setSummarySubmitted(false);
      setShakeKey((k) => k + 1);
      return;
    }
    setSummarySubmitted(true);
  };

  return (
    <Dialog
      open={stayDrawerOpen}
      onClose={handleClose}
      title="Stay itinerary request"
      variant="drawer"
    >
      <p className="text-sm text-ink-secondary">
        Choose dates, wing, and optional spa treatments. Nothing is booked or charged.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ShakeOnError shakeKey={checkInError ? shakeKey : 0} className="flex flex-col">
            <label htmlFor="stay-checkin" className="mb-1 text-sm font-medium text-ink">
              Check-in
            </label>
            <input
              id="stay-checkin"
              type="date"
              value={stayDraft.checkIn}
              onChange={(e) => {
                updateStayDraft({ checkIn: e.target.value });
                setSummarySubmitted(false);
              }}
              onBlur={() => setTouchedDates((prev) => ({ ...prev, checkIn: true }))}
              aria-invalid={checkInError ? 'true' : 'false'}
              aria-describedby="stay-checkin-msg"
              className="la-input tabular-nums"
            />
            <p id="stay-checkin-msg" className="la-field-message text-error">
              {checkInError}
            </p>
          </ShakeOnError>

          <ShakeOnError shakeKey={checkOutError ? shakeKey : 0} className="flex flex-col">
            <label htmlFor="stay-checkout" className="mb-1 text-sm font-medium text-ink">
              Check-out
            </label>
            <input
              id="stay-checkout"
              type="date"
              value={stayDraft.checkOut}
              onChange={(e) => {
                updateStayDraft({ checkOut: e.target.value });
                setSummarySubmitted(false);
              }}
              onBlur={() => setTouchedDates((prev) => ({ ...prev, checkOut: true }))}
              aria-invalid={checkOutError ? 'true' : 'false'}
              aria-describedby="stay-checkout-msg"
              className="la-input tabular-nums"
            />
            <p id="stay-checkout-msg" className="la-field-message text-error">
              {checkOutError}
            </p>
          </ShakeOnError>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="flex flex-col">
            <label htmlFor="stay-guests" className="mb-1 text-sm font-medium text-ink">
              Guests
            </label>
            <select
              id="stay-guests"
              value={stayDraft.guests}
              onChange={(e) => {
                updateStayDraft({ guests: Number(e.target.value) });
                setSummarySubmitted(false);
              }}
              className="la-input tabular-nums"
            >
              {[1, 2, 3, 4].map((count) => (
                <option key={count} value={count}>
                  {count === 1 ? '1 guest' : `${count} guests`}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="stay-room" className="mb-1 text-sm font-medium text-ink">
              Wing and room
            </label>
            <select
              id="stay-room"
              value={stayDraft.roomId}
              onChange={(e) => {
                updateStayDraft({ roomId: e.target.value as RoomId });
                setSummarySubmitted(false);
              }}
              className="la-input"
            >
              {ROOMS.map((room) => (
                <option key={room.id} value={room.id}>
                  {`${room.name} ($${room.rate})`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor="stay-offer" className="mb-1 text-sm font-medium text-ink">
            Seasonal offer
          </label>
          <select
            id="stay-offer"
            value={stayDraft.offerId}
            onChange={(e) => {
              updateStayDraft({ offerId: e.target.value as OfferId | '' });
              setSummarySubmitted(false);
            }}
            className="la-input"
          >
            <option value="">No offer selected</option>
            {SEASONAL_OFFERS.map((offer) => (
              <option key={offer.id} value={offer.id}>
                {`${offer.name} (${offer.benefit})`}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="m-0 border-0 border-t border-rule-light p-0 pt-4">
          <legend className="text-sm font-medium text-ink">
            Hacienda Spa appointments (by appointment)
          </legend>
          <div className="mt-2.5 flex flex-col gap-2">
            {SPA_TREATMENTS.map((treatment) => {
              const checked = stayDraft.selectedSpaIds.includes(treatment.id);
              const labelText = treatment.duration
                ? `${treatment.name} (${treatment.duration})`
                : treatment.name;
              return (
                <motion.label
                  key={treatment.id}
                  whileTap={shouldReduce ? undefined : { scale: 0.99 }}
                  transition={TACTILE_SPRING}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-sm text-ink transition-colors duration-[var(--dur-micro)] ${
                    checked ? 'border-accent bg-paper-2' : 'border-rule-light hover:bg-paper-2'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        toggleSpaTreatment(treatment.id);
                        setSummarySubmitted(false);
                      }}
                      className="h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                    />
                    <span>{labelText}</span>
                  </span>
                  <span className="shrink-0 font-medium tabular-nums">{`$${treatment.price}`}</span>
                </motion.label>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-col border-t border-rule-light pt-4">
          <label htmlFor="stay-campo" className="mb-1 text-sm font-medium text-ink">
            Campo dinner preference
          </label>
          <select
            id="stay-campo"
            value={stayDraft.campoDinnerPreference}
            onChange={(e) => {
              updateStayDraft({ campoDinnerPreference: e.target.value });
              setSummarySubmitted(false);
            }}
            className="la-input"
          >
            {DINNER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Live stay subtotal ledger */}
        <div className="rounded-2xl border border-rule-light bg-paper-2 p-4 text-sm">
          <div className="flex justify-between gap-3 py-1">
            <span className="text-ink-secondary">
              {estimate.nights > 0
                ? `${activeRoom.name} (${estimate.nights} ${
                    estimate.nights === 1 ? 'night' : 'nights'
                  } at $${estimate.roomRate})`
                : `${activeRoom.name} (select valid dates)`}
            </span>
            <span className="font-medium text-ink tabular-nums">{`$${estimate.roomSubtotal.toLocaleString()}`}</span>
          </div>

          {estimate.spaSubtotal > 0 && (
            <div className="flex justify-between gap-3 py-1">
              <span className="text-ink-secondary">
                {`Hacienda Spa (${stayDraft.selectedSpaIds.length} ${
                  stayDraft.selectedSpaIds.length === 1 ? 'treatment' : 'treatments'
                })`}
              </span>
              <span className="font-medium text-ink tabular-nums">{`$${estimate.spaSubtotal.toLocaleString()}`}</span>
            </div>
          )}

          <div className="mt-2 flex justify-between gap-3 border-t border-rule-light pt-2.5 text-base font-medium text-ink">
            <span>Estimated subtotal</span>
            <RollingNumber value={`$${estimate.estimatedTotal.toLocaleString()}`} />
          </div>

          {estimate.offerNote && (
            <p className="mt-2 text-xs text-ink-muted">{estimate.offerNote}</p>
          )}
        </div>

        <MagneticButton type="submit" maxPullPx={5} className="la-btn la-btn-accent w-full">
          Request stay
        </MagneticButton>

        <div aria-live="polite" className="min-h-[1.5em]">
          <AnimatePresence>
            {summarySubmitted && (
              <motion.div
                key="stay-summary"
                initial={shouldReduce ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
                animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: GALLERY_EASE }}
                className="rounded-2xl border border-rule-light bg-paper-2 p-4 text-sm text-ink"
              >
                <p className="font-medium text-ink">Stay itinerary request summary</p>
                <dl className="mt-2 space-y-1 text-ink-secondary">
                  <div className="flex justify-between gap-2">
                    <dt>Dates</dt>
                    <dd className="m-0 tabular-nums">
                      {`${stayDraft.checkIn} to ${stayDraft.checkOut} (${estimate.nights} ${
                        estimate.nights === 1 ? 'night' : 'nights'
                      })`}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Room</dt>
                    <dd className="m-0">{activeRoom.name}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Guests</dt>
                    <dd className="m-0 tabular-nums">{stayDraft.guests}</dd>
                  </div>
                  {activeOffer && (
                    <div className="flex justify-between gap-2">
                      <dt>Offer noted</dt>
                      <dd className="m-0">{activeOffer.name}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <dt>Campo dining</dt>
                    <dd className="m-0">{stayDraft.campoDinnerPreference}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-rule-light pt-1.5 font-medium text-ink">
                    <dt>Estimated subtotal</dt>
                    <dd className="m-0 tabular-nums">{`$${estimate.estimatedTotal.toLocaleString()}`}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs text-ink-muted">
                  Nothing has been booked or charged. This is a preview stay itinerary request for
                  La Alamosa.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </form>
    </Dialog>
  );
}
