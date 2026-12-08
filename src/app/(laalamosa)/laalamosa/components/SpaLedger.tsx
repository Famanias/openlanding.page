'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ESTATE_AMENITIES,
  SEASONAL_OFFERS,
  SEASONS,
  SPA_TREATMENTS,
} from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import {
  CurtainPhoto,
  GALLERY_EASE,
  MagneticButton,
  MaskedHeadline,
  StaggerBand,
  StaggerItem,
  TACTILE_SPRING,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

export function SpaLedger() {
  const { seasonId, stayDraft, toggleSpaTreatment, openStayDrawer } = useEstate();
  const activeSeason = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[1];
  const shouldReduce = useReducedMotion() ?? false;

  return (
    <div className="mt-14 border-t border-rule-dark pt-12">
      <div className="grid grid-cols-1 gap-8 min-[60rem]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[60rem]:items-start">
        <div className="min-w-0">
          <MaskedHeadline
            as="h2"
            text="Hacienda Spa and seasonal stays"
            wordsPerChunk={3}
            className="text-dark-ink"
          />
          <motion.p
            initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
            whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, delay: 0.12, ease: GALLERY_EASE }}
            className="mt-3 text-base text-dark-ink-secondary"
          >
            Open by appointment beside the saltwater courtyard pool. Add any treatment to your stay
            request.
          </motion.p>

          <figure className="mt-6 m-0">
            <CurtainPhoto
              id="spa-ledger-mood"
              aspectRatio="4 / 3"
              parallaxStrength="medium"
            />
            <figcaption className="mt-2.5 px-1 font-mono text-xs text-dark-ink-muted">
              Plate 08 Grosso lavender stems and high-desert mineral clay
            </figcaption>
          </figure>
        </div>

        <div className="min-w-0">
          {/* Treatments rounded ledger */}
          <div>
            <h3 className="text-dark-ink">Hacienda Spa treatments</h3>
            <StaggerBand
              stagger={0.07}
              className="mt-4 divide-y divide-rule-dark overflow-hidden rounded-3xl border border-rule-dark bg-dark-2"
            >
              {SPA_TREATMENTS.map((treatment) => {
                const isAdded = stayDraft.selectedSpaIds.includes(treatment.id);
                return (
                  <StaggerItem
                    key={treatment.id}
                    className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center sm:gap-4"
                  >
                    <div className="min-w-0 text-base font-medium text-dark-ink">
                      {treatment.duration
                        ? `${treatment.name} (${treatment.duration})`
                        : treatment.name}
                    </div>

                    <div className="text-base font-medium text-dark-ink tabular-nums sm:text-right">
                      {`$${treatment.price}`}
                    </div>

                    <div>
                      <MagneticButton
                        maxPullPx={4.5}
                        aria-pressed={isAdded}
                        aria-label={`${isAdded ? 'Remove' : 'Add'} ${treatment.name}${
                          treatment.duration ? ` ${treatment.duration}` : ''
                        } ${isAdded ? 'from' : 'to'} stay`}
                        onClick={() => toggleSpaTreatment(treatment.id)}
                        className={`la-btn ${
                          isAdded ? 'la-btn-dark-toggle-active' : 'la-btn-dark-outline'
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {isAdded ? (
                            <motion.span
                              key="added"
                              initial={shouldReduce ? undefined : { opacity: 0, scale: 0.85 }}
                              animate={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
                              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.85 }}
                              transition={TACTILE_SPRING}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                              <span>Added</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="add"
                              initial={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
                              animate={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
                              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
                              transition={TACTILE_SPRING}
                            >
                              Add to stay
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </MagneticButton>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerBand>
          </div>

          {/* Estate amenities */}
          <div className="mt-8">
            <h3 className="text-dark-ink">Estate grounds amenities</h3>
            <StaggerBand
              stagger={0.08}
              className="mt-4 divide-y divide-rule-dark overflow-hidden rounded-3xl border border-rule-dark"
            >
              {ESTATE_AMENITIES.map((amenity) => (
                <StaggerItem
                  key={amenity.name}
                  className="grid grid-cols-1 gap-1.5 px-5 py-3.5 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:items-baseline sm:gap-4"
                >
                  <div className="text-sm font-medium text-dark-ink">{amenity.name}</div>
                  <div className="text-sm text-dark-ink-secondary">{amenity.detail}</div>
                </StaggerItem>
              ))}
            </StaggerBand>
          </div>

          {/* Seasonal offers */}
          <div className="mt-8">
            <h3 className="text-dark-ink">Seasonal offers</h3>
            <div className="mt-4 flex flex-col gap-3">
              {SEASONAL_OFFERS.map((offer) => {
                const isHighlighted = activeSeason.highlightedOfferId === offer.id;
                return (
                  <motion.div
                    key={offer.id}
                    whileHover={shouldReduce ? undefined : { y: -2 }}
                    transition={TACTILE_SPRING}
                    className={`grid grid-cols-1 gap-3 rounded-3xl border px-5 py-4 transition-colors duration-300 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center sm:gap-4 ${
                      isHighlighted
                        ? 'la-surface-dark-2 border-[var(--color-accent-on-dark)]'
                        : 'border-rule-dark'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-base font-medium text-dark-ink">{offer.name}</span>
                        <AnimatePresence initial={false}>
                          {isHighlighted && (
                            <motion.span
                              key={`featured-${activeSeason.id}`}
                              initial={shouldReduce ? undefined : { opacity: 0, x: -6 }}
                              animate={shouldReduce ? undefined : { opacity: 1, x: 0 }}
                              exit={shouldReduce ? undefined : { opacity: 0, x: 6 }}
                              transition={{ duration: 0.3, ease: GALLERY_EASE }}
                              className="text-xs text-[var(--color-accent-on-dark)]"
                            >
                              Featured for {activeSeason.label}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="text-sm font-medium text-dark-ink tabular-nums sm:text-right">
                      {offer.benefit}
                    </div>

                    <div>
                      <MagneticButton
                        maxPullPx={4.5}
                        onClick={() => openStayDrawer({ offerId: offer.id })}
                        aria-label={`Apply offer ${offer.name}`}
                        className={`la-btn ${
                          isHighlighted ? 'la-btn-dark-primary' : 'la-btn-dark-outline'
                        }`}
                      >
                        Apply offer
                      </MagneticButton>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
