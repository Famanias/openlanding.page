'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ESTATE_FACTS, SEASONS, ZONES, type ZoneId } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import {
  CurtainPhoto,
  GALLERY_EASE,
  MaskedHeadline,
  PILL_SPRING,
  StaggerBand,
  StaggerItem,
  TACTILE_SPRING,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

const GROUND_LEDGER = [
  ESTATE_FACTS.established,
  ESTATE_FACTS.acres,
  ESTATE_FACTS.roomsCount,
  `${ESTATE_FACTS.elevation} elevation`,
];

export function Grounds() {
  const { seasonId, setSeasonId } = useEstate();
  const [zoneId, setZoneId] = useState<ZoneId>('hacienda');
  const shouldReduce = useReducedMotion() ?? false;

  const activeSeason = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[1];
  const activeZone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0];

  return (
    <section id="grounds" className="la-anchor bg-paper-2 py-[var(--space-2xl)]">
      <div className="la-container">
        <MaskedHeadline
          as="h2"
          text="Twenty-five organic acres in the Rio Grande bosque"
          wordsPerChunk={3}
          className="text-ink"
        />
        <motion.p
          initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.65, delay: 0.14, ease: GALLERY_EASE }}
          className="mt-3 text-base text-ink-secondary"
        >
          Acequia-irrigated organic Grosso lavender beneath ancient cottonwoods (los álamos),
          harvested each June and distilled in copper stills.
        </motion.p>

        <div className="mt-8 grid grid-cols-1 gap-8 min-[60rem]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[60rem]:items-start">
          {/* Left column: shared-element sliding pills for season and zone */}
          <div className="flex min-w-0 flex-col gap-6">
            <div>
              <p className="mb-2.5 text-sm font-medium text-ink">Estate season</p>
              <div
                role="group"
                aria-label="Estate season"
                className="flex flex-wrap gap-2"
              >
                {SEASONS.map((season) => {
                  const isActive = season.id === activeSeason.id;
                  return (
                    <motion.button
                      key={season.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSeasonId(season.id)}
                      whileHover={shouldReduce ? undefined : { y: -1 }}
                      whileTap={shouldReduce ? undefined : { scale: 0.96 }}
                      transition={TACTILE_SPRING}
                      className="la-selector-btn"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="grounds-season-pill"
                          transition={PILL_SPRING}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-ink"
                        />
                      )}
                      <span className="relative z-10">{season.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-3 min-h-[3.2rem] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={activeSeason.id}
                    initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
                    animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                    exit={shouldReduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: GALLERY_EASE }}
                    className="m-0 text-base text-ink-secondary"
                  >
                    {activeSeason.fieldNote}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="border-t border-rule-light pt-5">
              <p className="mb-2.5 text-sm font-medium text-ink">Estate grounds zones</p>
              <div
                role="group"
                aria-label="Estate grounds zones"
                className="flex flex-col gap-2"
              >
                {ZONES.map((zone) => {
                  const isActive = zone.id === activeZone.id;
                  return (
                    <motion.button
                      key={zone.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setZoneId(zone.id)}
                      whileHover={shouldReduce ? undefined : { x: 3 }}
                      whileTap={shouldReduce ? undefined : { scale: 0.985 }}
                      transition={TACTILE_SPRING}
                      className="la-selector-btn !justify-start !text-left"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="grounds-zone-pill"
                          transition={PILL_SPRING}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-ink"
                        />
                      )}
                      <span className="relative z-10">{zone.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-3 min-h-[2.8rem] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={activeZone.id}
                    initial={shouldReduce ? undefined : { opacity: 0, y: 8 }}
                    animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                    exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: GALLERY_EASE }}
                    className="m-0 text-sm text-ink-secondary"
                  >
                    {activeZone.summary}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right column: curtain-animated 4:3 zone photo with parallax + staggered facts bar */}
          <div className="min-w-0">
            <figure className="m-0">
              <div className="overflow-hidden rounded-3xl">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeZone.id}
                    initial={
                      shouldReduce
                        ? undefined
                        : { clipPath: 'inset(0% 0% 10% 0% round 24px)', opacity: 0.35 }
                    }
                    animate={
                      shouldReduce
                        ? undefined
                        : { clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }
                    }
                    exit={
                      shouldReduce
                        ? undefined
                        : { clipPath: 'inset(8% 0% 0% 0% round 24px)', opacity: 0.2 }
                    }
                    transition={{ duration: 0.34, ease: GALLERY_EASE }}
                  >
                    <CurtainPhoto
                      id={activeZone.imageId}
                      priority
                      aspectRatio="4 / 3"
                      parallaxStrength="dramatic"
                      curtain={false}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 px-1 font-mono text-xs text-ink-muted">
                <span>
                  {activeZone.plateNumber} {activeZone.label}
                </span>
                <span>{activeZone.coordinates}</span>
              </figcaption>
            </figure>

            <StaggerBand stagger={0.07}>
              <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-3xl border border-rule-light bg-paper sm:grid-cols-4">
                {GROUND_LEDGER.map((fact, idx) => (
                  <StaggerItem
                    key={fact}
                    className={`px-4 py-3.5 text-sm font-medium text-ink tabular-nums ${
                      idx > 0 ? 'sm:border-l sm:border-rule-light' : ''
                    } ${idx % 2 === 1 ? 'border-l border-rule-light sm:border-l' : ''} ${
                      idx >= 2 ? 'border-t border-rule-light sm:border-t-0' : ''
                    }`}
                  >
                    <dt className="sr-only">Estate fact</dt>
                    <dd className="m-0">{fact}</dd>
                  </StaggerItem>
                ))}
              </dl>
            </StaggerBand>
          </div>
        </div>
      </div>
    </section>
  );
}
