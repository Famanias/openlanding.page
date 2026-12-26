'use client';

import { motion, useReducedMotion } from 'motion/react';

const PILLARS = [
  { label: '01 · Cast', text: 'Volcanic Ishikawa sand molds.' },
  { label: '02 · Move', text: 'Counterbalanced bronze pivots.' },
  { label: '03 · Age', text: 'Flame, smoke, and sea-salt patina.' },
];

export default function CraftPrelude() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="craft"
      className="border-t border-[#f2ede4]/10 bg-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs font-medium tracking-[0.16em] text-[#c46a2b] uppercase">
            01 · Material Thesis
          </p>
          <h2
            className="mt-5 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] font-normal text-[#f2ede4]"
            style={{ textWrap: 'balance' }}
          >
            Extruded metal fades. Cast bronze deepens with every storm.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#f2ede4]/12 pt-8 sm:grid-cols-3">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className="group"
            >
              <p className="font-mono text-xs tracking-wider text-[#a99f91] uppercase transition-colors group-hover:text-[#e39b64]">
                {item.label}
              </p>
              <p className="mt-2 text-base text-[#f2ede4]">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
