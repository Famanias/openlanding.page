'use client';

import { motion } from 'motion/react';
import {
  EDITORIAL_EASE,
  HairlineRule,
  WordReveal,
} from './EditorialPrimitives';

const ETHOS_INDEX = [
  {
    metric: '08 Sanctuaries',
    note: 'Scotland, Faroes, Norway',
  },
  {
    metric: '100% Off-Grid',
    note: 'Micro-hydro, solar & peat-free heat',
  },
  {
    metric: 'Hardware Kill-Switch',
    note: 'Optional physical Wi-Fi disconnect',
  },
];

const ETHOS_STATEMENT =
  'We restore remote vernacular buildings with low-impact timber, hydro micro-turbines, and tactile wool—removing every distraction between you and the weather.';

export default function EthosSection() {
  return (
    <section
      aria-label="Architectural ethos"
      className="relative bg-[#0A0B0A]"
    >
      <HairlineRule />

      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-24">
        <div className="lg:col-span-7">
          <p className="font-serif text-2xl font-normal leading-[1.28] tracking-[-0.01em] text-[#F4F2EC] sm:text-3xl lg:text-[34px] [text-wrap:balance]">
            <WordReveal
              text={ETHOS_STATEMENT}
              step={0.022}
              maxSpread={0.48}
            />
          </p>
        </div>

        <dl className="lg:col-span-5">
          {ETHOS_INDEX.map((item, idx) => (
            <div key={item.metric}>
              {idx > 0 && <HairlineRule delay={0.14 + idx * 0.1} />}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.7,
                  delay: 0.12 + idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className="flex flex-col justify-between gap-1.5 py-4 sm:flex-row sm:items-baseline sm:gap-4 first:lg:pt-1"
              >
                <dt className="font-mono text-xs font-medium tracking-[0.06em] text-[#F4F2EC] uppercase tabular-nums">
                  {item.metric}
                </dt>
                <dd className="text-sm italic font-serif text-[#A3A69E] sm:text-right">
                  {item.note}
                </dd>
              </motion.div>
            </div>
          ))}
        </dl>
      </div>

      <HairlineRule delay={0.15} />
    </section>
  );
}
