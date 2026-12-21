'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { OWNER_REVIEWS, ReviewCategory } from '../lib/data';
import { FinishId } from '../lib/cart';

const FILTER_TABS: { id: ReviewCategory; label: string }[] = [
  { id: 'all', label: 'All Owners' },
  { id: 'lattes', label: 'Daily Lattes' },
  { id: 'light-roast', label: 'Light-Roast Espresso' },
  { id: 'e61-upgrade', label: 'Upgraded from E61' },
];

interface ReviewsSectionProps {
  onSelectFinishFromStory: (finish: FinishId) => void;
}

export function ReviewsSection({ onSelectFinishFromStory }: ReviewsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ReviewCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleReviews = useMemo(() => {
    if (activeCategory === 'all') return OWNER_REVIEWS;
    return OWNER_REVIEWS.filter((review) => review.category.includes(activeCategory));
  }, [activeCategory]);

  const finishForReview = (id: string): FinishId => {
    if (id.includes('marcus')) return 'inox';
    if (id.includes('claire')) return 'onyx';
    return 'oxblood';
  };

  return (
    <section
      id="reviews"
      className="bg-[#ECE6DA] text-[#171110] py-20 sm:py-28 lg:py-32 border-b border-[#171110]/12"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header + Rating Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#171110]/14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.1em] text-[#665B53] mb-3 tabular-nums">
              05 · 4.93★ ACROSS 640+ HOME COUNTERS
            </p>
            <h2
              data-reveal="mask-rise"
              className="vel-title font-display text-[#171110] tracking-[-0.02em] leading-[1.02] text-balance"
              style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.55rem)' }}
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  Morning rituals, measured in
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line italic" style={{ '--i': 1 } as React.CSSProperties}>
                  quiet minutes and golden crema.
                </span>
              </span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter owner stories"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF6EE] border border-[#171110]/12 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors min-h-[36px] ${
                    selected
                      ? 'bg-[#2C0E16] text-[#FAF6EE]'
                      : 'text-[#665B53] hover:text-[#171110]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Verified Owner Story Cards */}
        <div
          aria-live="polite"
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {visibleReviews.map((review, idx) => {
            const targetFinish = finishForReview(review.id);
            return (
              <article
                key={review.id}
                data-reveal="cascade-stagger"
                style={{ '--i': idx } as React.CSSProperties}
                className="group bg-[#FAF6EE] border border-[#171110]/12 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* 4:3 Countertop Lifestyle Photo */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2C0E16]">
                    {!failedImages[review.id] ? (
                      <Image
                        src={review.imageSrc}
                        alt={review.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [review.id]: true }))
                        }
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#FAF6EE]/70 font-mono text-xs p-6 text-center">
                        {review.finishTag}
                      </div>
                    )}
                  </div>

                  {/* Story Copy */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#665B53] font-mono mb-4">
                      <span>{review.finishTag}</span>
                    </div>

                    <blockquote className="text-base text-[#171110] leading-[1.65]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>
                </div>

                {/* Attribution + Recipe Footnote + Configure Finish Action */}
                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#171110]/10 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#171110]">
                      {review.owner} <span className="font-normal text-[#665B53]">· {review.city}</span>
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#665B53] tabular-nums">
                      {review.recipeNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectFinishFromStory(targetFinish);
                      const el = document.getElementById('configure');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    aria-label={`Configure Baro Model 01 in ${review.owner}'s finish`}
                    className="inline-flex items-center justify-center w-10 h-10 border border-[#171110]/18 text-[#171110] hover:bg-[#2C0E16] hover:text-[#FAF6EE] hover:border-[#2C0E16] transition-colors shrink-0 cursor-pointer"
                  >
                    <ArrowRight
                      className="w-4 h-4 group-hover:hidden"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <ArrowUpRight
                      className="w-4 h-4 hidden group-hover:block"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
