'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { LA_QUINTA_CAPACITIES } from '../data/laAlamosaData';
import { InquiryForm } from './InquiryForm';
import {
  CurtainPhoto,
  GALLERY_EASE,
  MaskedHeadline,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

export function LaQuinta() {
  const shouldReduce = useReducedMotion() ?? false;

  return (
    <section id="la-quinta" className="la-anchor bg-paper py-[var(--space-2xl)]">
      <div className="la-container">
        <div className="grid grid-cols-1 gap-8 min-[60rem]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[60rem]:items-start">
          {/* Left column: 1935 La Quinta curtain parallax photograph and staggered capacity table */}
          <div className="min-w-0">
            <figure className="m-0">
              <CurtainPhoto
                id="la-quinta-ballroom"
                aspectRatio="4 / 3"
                parallaxStrength="dramatic"
              />
              <figcaption className="mt-2.5 px-1 font-mono text-xs text-ink-muted">
                Plate 09 1935 La Quinta pavilion and garden walk
              </figcaption>
            </figure>

            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, y: 18 }}
              whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, delay: 0.1, ease: GALLERY_EASE }}
              className="mt-6 overflow-hidden rounded-3xl border border-rule-light bg-paper-2"
            >
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">1935 La Quinta event space capacities</caption>
                <thead>
                  <tr className="border-b border-rule-light text-ink-muted">
                    <th scope="col" className="px-5 py-3 pr-4 font-medium">
                      Space
                    </th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">
                      Capacity
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule-light">
                  {LA_QUINTA_CAPACITIES.map((row, idx) => (
                    <motion.tr
                      key={row.space}
                      initial={shouldReduce ? undefined : { opacity: 0, x: -10 }}
                      whileInView={shouldReduce ? undefined : { opacity: 1, x: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.55,
                        delay: 0.14 + idx * 0.08,
                        ease: GALLERY_EASE,
                      }}
                    >
                      <td className="px-5 py-3.5 pr-4">
                        <div className="font-medium text-ink">{row.space}</div>
                        <div className="text-xs text-ink-muted">{row.note}</div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-ink tabular-nums">
                        {row.capacity}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>

          {/* Right column: Gatherings and retreats inquiry form */}
          <div className="min-w-0">
            <MaskedHeadline
              as="h2"
              text="Gatherings and retreats"
              wordsPerChunk={2}
              className="text-ink"
            />
            <motion.p
              initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
              whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: 0.12, ease: GALLERY_EASE }}
              className="mt-3 text-base text-ink-secondary"
            >
              Built in 1935 beside the formal gardens for celebrations, retreats, and full estate
              buyouts.
            </motion.p>
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
