'use client';

import { motion } from 'motion/react';
import { PARTNER_LOGOS } from '../lib/flyleaf-data';

export function BrandStrip() {
  return (
    <section
      aria-label="Trusted teams"
      className="bg-white border-y border-[#E4E9E5] py-10"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <p className="text-center font-mono text-[11px] tracking-[0.12em] uppercase text-[#5F736B]">
          Trusted by retention teams
        </p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-6 gap-x-8 items-center justify-items-center"
        >
          {PARTNER_LOGOS.map((name, idx) => (
            <span
              key={name}
              className={`opacity-55 text-[#15362B] tracking-[0.16em] text-[12px] sm:text-[13px] whitespace-nowrap select-none ${
                idx % 2 === 0 ? 'font-serif font-medium tracking-[0.12em] text-[14px]' : 'font-sans font-semibold'
              }`}
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
