'use client';

import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { EDITORIAL_EASE, EditorialReveal } from './MotionPrimitives';
import { CUSTOMER_REVIEWS } from '../lib/bakery-data';

export default function CustomerReviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-t border-rule bg-linen py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <EditorialReveal className="flex flex-col justify-between gap-6 border-b border-rule pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-sage">Neighborhood notes</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-tight text-ink [text-wrap:balance]">
              Loved by early commuters and weekend regulars.
            </h2>
          </div>

          <div className="flex items-center gap-3 md:pb-1">
            <div className="flex items-center gap-0.5 text-wheat" aria-label="4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="text-sm text-ink-soft tabular-nums">
              <span className="font-semibold text-ink">4.9</span> / 5.0
              <span className="mx-1.5 text-muted" aria-hidden="true">
                ·
              </span>
              <span className="text-muted">384 reviews</span>
            </p>
          </div>
        </EditorialReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {CUSTOMER_REVIEWS.map((review, index) => (
            <motion.figure
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.42,
                delay: index * 0.07,
                ease: EDITORIAL_EASE,
              }}
              className="flex h-full flex-col justify-between rounded-lg border border-rule bg-canvas p-6 transition-shadow duration-200 hover:shadow-md lg:p-7"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-wheat"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-rule pt-4">
                <p className="font-display text-base font-medium text-ink">
                  {review.author}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {review.role}
                  <span className="mx-1.5 opacity-60" aria-hidden="true">
                    ·
                  </span>
                  {review.since}
                </p>
                <p className="mt-1.5 text-xs font-medium text-sage">
                  {review.itemOrdered}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
