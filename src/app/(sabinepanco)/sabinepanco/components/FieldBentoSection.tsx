'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FIELD_STORIES, type FieldStory } from '../lib/catalog-data';

interface FieldBentoSectionProps {
  onSelectStory: (story: FieldStory) => void;
}

interface StatItem {
  label: string;
  target: number;
  decimals?: number;
  suffix: string;
  srText: string;
}

const DURABILITY_STATS: StatItem[] = [
  {
    label: 'Factory Bake',
    target: 500,
    suffix: ' °F',
    srText: '500 degrees Fahrenheit factory bake',
  },
  {
    label: 'Balanced Weight',
    target: 3.88,
    decimals: 2,
    suffix: ' lb',
    srText: '3.88 pounds balanced weight',
  },
  {
    label: 'American Steel',
    target: 100,
    suffix: '%',
    srText: '100 percent American steel',
  },
  {
    label: 'Single Sheet',
    target: 12,
    suffix: ' GA',
    srText: '12 gauge single sheet steel',
  },
];

export default function FieldBentoSection({
  onSelectStory,
}: FieldBentoSectionProps) {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(
    DURABILITY_STATS.map((s) => s.target)
  );
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;
        const duration = 700;
        const start = performance.now();

        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setCounts(DURABILITY_STATS.map((stat) => stat.target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="field-journal"
      aria-labelledby="field-heading"
      className="bg-[#F5F1E9] text-[#121113] py-20 sm:py-24 border-t border-[#121113]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="font-foundry-mono text-xs tracking-[0.12em] text-[#5A524B]">
              03 · Field Journal
            </p>
            <h2
              id="field-heading"
              data-reveal="mask-rise"
              className="font-serif-display font-semibold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.02em] text-balance"
            >
              <span className="reveal-line">
                Mesquite coals to{' '}
                <em className="italic font-semibold text-[#9E3321]">
                  glass-top induction.
                </em>
              </span>
            </h2>
          </div>
          <p className="font-foundry-mono text-xs text-[#5A524B]">
            Select any plate for cooking notes
          </p>
        </div>

        {/* Compact Durability Spec Strip */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 mb-10 border-y border-[#121113]/14"
        >
          {DURABILITY_STATS.map((stat, idx) => {
            const val = counts[idx] ?? stat.target;
            const formatted = stat.decimals
              ? val.toFixed(stat.decimals)
              : Math.round(val).toString();
            return (
              <div key={stat.label}>
                <span className="sr-only">{stat.srText}</span>
                <span
                  aria-hidden="true"
                  className="block font-foundry-mono tabular-nums text-2xl sm:text-4xl font-bold text-[#121113]"
                >
                  {formatted}
                  <span className="text-[#9E3321]">{stat.suffix}</span>
                </span>
                <span className="block text-xs text-[#5A524B] mt-1">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* 4-Tile Photo-Led Asymmetric Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {FIELD_STORIES.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onSelectStory(story)}
              aria-label={`Open cooking notes: ${story.title}`}
              data-reveal="cascade-stamp"
              style={{ '--i': idx } as React.CSSProperties}
              className={`group relative text-left flex flex-col bg-[#E9E2D4] border border-[#121113]/14 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E3321] ${story.spanClass}`}
            >
              <div
                data-reveal="forge-wipe"
                style={{ '--i': idx } as React.CSSProperties}
                className={`relative w-full overflow-hidden bg-[#121113] ${story.aspectClass}`}
              >
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-104 ${
                    story.imagePosition ?? 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121113]/65 via-transparent to-transparent"
                />
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-8 h-8 bg-[#F5F1E9] text-[#121113] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="p-5 flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-foundry-mono text-xs text-[#5A524B]">
                    {story.kicker} <span aria-hidden="true">·</span>{' '}
                    {story.location}
                  </p>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#121113] group-hover:text-[#9E3321] transition-colors mt-1">
                    {story.title}
                  </h3>
                </div>
                <span className="font-foundry-mono tabular-nums text-xs font-bold text-[#9E3321] shrink-0">
                  {story.tempRating}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
