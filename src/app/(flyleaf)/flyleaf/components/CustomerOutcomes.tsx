'use client';

import { motion } from 'motion/react';
import { CUSTOMER_OUTCOMES } from '../lib/flyleaf-data';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  EditorialPhoto,
  SectionCurtain,
} from './EditorialMotion';

export function CustomerOutcomes() {
  return (
    <section
      aria-label="Customer outcomes"
      className="bg-white py-20 sm:py-24 border-y border-[#E4E9E5]"
    >
      <SectionCurtain className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E9E5]">
          {CUSTOMER_OUTCOMES.map((item, idx) => (
            <motion.figure
              key={item.author}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className={`group flex flex-col justify-between py-8 lg:py-2 ${
                idx === 0
                  ? 'lg:pr-10'
                  : idx === 1
                    ? 'lg:px-10'
                    : 'lg:pl-10'
              }`}
            >
              <div>
                <p className="font-mono text-[13px] font-medium tracking-[0.02em] text-[#15362B]">
                  <AnimatedCounter value={item.metric} />
                </p>
                <blockquote className="mt-5 font-serif text-[21px] sm:text-[22px] leading-[1.42] tracking-[-0.015em] text-[#15362B]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-7 pt-5 border-t border-[#EAEFEA] flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#DCE4DF] bg-[#EEF3F0] shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <EditorialPhoto
                    src={item.avatar}
                    alt={`Editorial portrait of ${item.author}`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block text-[14px] font-semibold text-[#15362B] truncate">
                    {item.author}
                  </span>
                  <span className="block text-[13px] text-[#5F736B] mt-0.5 truncate">
                    {item.role}
                  </span>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </SectionCurtain>
    </section>
  );
}
