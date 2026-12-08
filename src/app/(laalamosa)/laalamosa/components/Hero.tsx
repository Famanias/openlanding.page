'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { IMAGE_MANIFEST } from '../data/images';
import { ROOMS, type RoomId } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import {
  GALLERY_EASE,
  MagneticButton,
  MaskedHeadline,
} from './MotionPrimitives';

export function Hero() {
  const { stayDraft, openStayDrawer } = useEstate();
  const [quickCheckIn, setQuickCheckIn] = useState(stayDraft.checkIn);
  const [quickRoomId, setQuickRoomId] = useState<RoomId>(stayDraft.roomId);
  const [bgFailed, setBgFailed] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion() ?? false;
  const heroAsset = IMAGE_MANIFEST['hero-hacienda-lavender'];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Pronounced cinematic gallery parallax on hero backdrop + subtle drift on foreground
  const rawBgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const smoothBgY = useSpring(rawBgY, { stiffness: 120, damping: 26, mass: 0.25 });
  const rawBgScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.24]);
  const smoothBgScale = useSpring(rawBgScale, { stiffness: 120, damping: 26, mass: 0.25 });
  const rawCardY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const smoothCardY = useSpring(rawCardY, { stiffness: 140, damping: 28, mass: 0.25 });

  const handleQuickSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    openStayDrawer({
      checkIn: quickCheckIn,
      roomId: quickRoomId,
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="La Alamosa historic inn and lavender farm"
      className="la-hero-bg-section relative flex items-center overflow-hidden bg-dark py-10 min-[60rem]:py-12"
    >
      {!bgFailed && (
        <motion.div
          style={shouldReduce ? undefined : { y: smoothBgY, scale: smoothBgScale }}
          initial={shouldReduce ? undefined : { opacity: 0.7, scale: 1.22 }}
          animate={shouldReduce ? undefined : { opacity: 1, scale: 1.14 }}
          transition={{ duration: 1.15, ease: GALLERY_EASE }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={heroAsset.src}
            alt={heroAsset.alt}
            width={heroAsset.width}
            height={heroAsset.height}
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-[var(--color-scrim-hero)]"
        aria-hidden="true"
      />

      <div className="la-container relative z-10">
        <div className="grid grid-cols-1 gap-8 min-[60rem]:grid-cols-12 min-[60rem]:items-end">
          <div className="min-w-0 min-[60rem]:col-span-7">
            <motion.p
              initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
              animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: GALLERY_EASE }}
              className="mb-4 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-[var(--color-scrim-dark)] px-3.5 py-1.5 font-mono text-xs text-dark-ink"
            >
              <span>Plate 01</span>
              <span
                className="h-3 w-px bg-current opacity-40"
                aria-hidden="true"
              />
              <span>Rio Grande Valley, 4,992 ft</span>
            </motion.p>

            <MaskedHeadline
              as="h1"
              text="Adobe hacienda and lavender farm since 1932"
              wordsPerChunk={3}
              immediate
              delay={0.14}
              className="text-dark-ink"
            />

            <motion.p
              initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
              animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.34, ease: GALLERY_EASE }}
              className="mt-3 max-w-[48ch] text-base text-dark-ink-secondary"
            >
              Forty-five guest rooms, Campo dining, Hacienda Spa, and our Dairy Barn shop across
              twenty-five organic acres in Los Ranchos de Albuquerque.
            </motion.p>
          </div>

          <motion.div
            style={shouldReduce ? undefined : { y: smoothCardY }}
            initial={shouldReduce ? undefined : { opacity: 0, y: 26, scale: 0.97 }}
            animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.24, ease: GALLERY_EASE }}
            className="min-w-0 min-[60rem]:col-span-5"
          >
            <div className="rounded-3xl bg-paper p-5 text-ink sm:p-6">
              <form onSubmit={handleQuickSubmit} className="flex flex-col gap-3" noValidate>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="hero-checkin" className="text-sm font-medium text-ink">
                      Check-in
                    </label>
                    <input
                      id="hero-checkin"
                      type="date"
                      value={quickCheckIn}
                      onChange={(e) => setQuickCheckIn(e.target.value)}
                      className="la-input tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="hero-wing" className="text-sm font-medium text-ink">
                      Wing
                    </label>
                    <select
                      id="hero-wing"
                      value={quickRoomId}
                      onChange={(e) => setQuickRoomId(e.target.value as RoomId)}
                      className="la-input"
                    >
                      {ROOMS.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.wingLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <MagneticButton type="submit" className="la-btn la-btn-accent">
                    Request stay
                  </MagneticButton>
                  <a
                    href="#farm-shop"
                    className="la-link-quiet text-sm font-medium whitespace-nowrap"
                  >
                    Browse Farm Shop
                  </a>
                </div>
              </form>

              <p className="mt-3 border-t border-rule-light pt-3 text-sm text-ink-muted">
                Seasonal notes in the{' '}
                <a href="#dispatch" className="la-link-quiet whitespace-nowrap">
                  Seasonal Harvest Dispatch
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
