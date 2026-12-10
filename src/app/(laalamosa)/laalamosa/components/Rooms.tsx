'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ROOM_WING_FILTERS,
  ROOMS,
  type WingFilterId,
} from '../data/laAlamosaData';
import {
  GALLERY_EASE,
  MaskedHeadline,
  PILL_SPRING,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { RoomCard } from './RoomCard';

export function Rooms() {
  const [wingFilter, setWingFilter] = useState<WingFilterId>('all');
  const shouldReduce = useReducedMotion() ?? false;

  const filteredRooms =
    wingFilter === 'all' ? ROOMS : ROOMS.filter((r) => r.wingFilter === wingFilter);

  const leadRoom = wingFilter === 'all' ? ROOMS.find((r) => r.id === 'foremans') ?? null : null;
  const gridRooms =
    wingFilter === 'all' ? ROOMS.filter((r) => r.id !== 'foremans') : filteredRooms;

  const liveCountText =
    filteredRooms.length === 1
      ? '1 room type'
      : `${filteredRooms.length} room types`;

  return (
    <section id="rooms" className="la-anchor bg-paper py-[var(--space-3xl)]">
      <div className="la-container">
        <MaskedHeadline
          as="h2"
          text="Forty-five rooms across historic adobe and open fields"
          wordsPerChunk={3}
          className="text-ink"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Room wing filter" className="flex flex-wrap gap-2">
            {ROOM_WING_FILTERS.map((filter) => {
              const isActive = wingFilter === filter.id;
              return (
                <motion.button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setWingFilter(filter.id)}
                  whileHover={shouldReduce ? undefined : { y: -1 }}
                  whileTap={shouldReduce ? undefined : { scale: 0.96 }}
                  transition={TACTILE_SPRING}
                  className="la-selector-btn"
                >
                  {isActive && (
                    <motion.span
                      layoutId="rooms-wing-pill"
                      transition={PILL_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </motion.button>
              );
            })}
          </div>

          <p aria-live="polite" className="text-sm text-ink-muted tabular-nums">
            {liveCountText}
          </p>
        </div>

        <AnimatePresence mode="popLayout">
          {leadRoom && (
            <motion.div
              key="lead-foremans"
              layout={!shouldReduce}
              initial={shouldReduce ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
              animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.55, ease: GALLERY_EASE }}
              className="mt-8"
            >
              <RoomCard room={leadRoom} featured />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          layout={!shouldReduce}
          className={`mt-6 grid grid-cols-1 gap-6 ${
            gridRooms.length === 1
              ? 'min-[60rem]:grid-cols-1'
              : 'sm:grid-cols-[repeat(2,minmax(0,1fr))] min-[60rem]:grid-cols-[repeat(3,minmax(0,1fr))]'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {gridRooms.map((room, index) => (
              <motion.div
                key={room.id}
                layout={!shouldReduce}
                initial={shouldReduce ? undefined : { opacity: 0, y: 22, scale: 0.97 }}
                animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.52,
                  delay: Math.min(index * 0.06, 0.18),
                  ease: GALLERY_EASE,
                }}
                className="flex min-w-0"
              >
                <RoomCard room={room} featured={gridRooms.length === 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
