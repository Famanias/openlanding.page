'use client';

import { useEffect, useState } from 'react';
import { EditorialReveal, SlidingUnderlineLink } from './MotionPrimitives';
import { STORE_HOURS, STORE_INFO } from '../lib/bakery-data';

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-ink text-canvas/85">
      <EditorialReveal className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium tracking-tight text-canvas">
              {STORE_INFO.name}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-canvas/70">
              Artisan sourdough, laminated pastries, and small-batch espresso in Ballard.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-canvas">Explore</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-canvas/75">
              <li>
                <SlidingUnderlineLink href="#schedule" className="hover:text-canvas">
                  Bake Schedule
                </SlidingUnderlineLink>
              </li>
              <li>
                <SlidingUnderlineLink href="#menu" className="hover:text-canvas">
                  Seasonal Menu
                </SlidingUnderlineLink>
              </li>
              <li>
                <SlidingUnderlineLink href="#reviews" className="hover:text-canvas">
                  Customer Reviews
                </SlidingUnderlineLink>
              </li>
              <li>
                <SlidingUnderlineLink href="#catering" className="hover:text-canvas">
                  Catering
                </SlidingUnderlineLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-sm font-semibold text-canvas">Visit</h3>
            <p className="mt-3 text-sm text-canvas/75">
              {STORE_INFO.addressLine1}, {STORE_INFO.addressLine2}
            </p>
            <p className="mt-1 text-sm tabular-nums text-canvas/75">
              {STORE_INFO.phone}
            </p>
            <ul className="mt-3 space-y-1 text-xs tabular-nums text-canvas/65">
              {STORE_HOURS.map((row) => (
                <li key={row.days}>
                  {row.days}: {row.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-canvas/60 sm:flex-row sm:items-center">
          <p>&copy; {year} {STORE_INFO.name}. All rights reserved.</p>
          <p>{STORE_INFO.cateringEmail}</p>
        </div>
      </EditorialReveal>
    </footer>
  );
}
