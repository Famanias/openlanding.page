'use client';

import { PARTNER_WORDMARKS } from '../lib/fleet-data';

export function PartnerStrip() {
  return (
    <section
      aria-label="Utility and energy infrastructure partners"
      className="bg-white py-10 border-y border-[#E5E9F0]"
    >
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-xs font-medium text-[#64748B] whitespace-nowrap shrink-0">
            Deployed across critical grid &amp; coastal corridors
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-4 items-center flex-1 lg:max-w-[960px]">
            {PARTNER_WORDMARKS.map((partner) => (
              <li
                key={partner}
                className="font-mono text-[12px] sm:text-[13px] font-medium tracking-[0.14em] text-[#64748B] lg:text-right whitespace-nowrap"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
