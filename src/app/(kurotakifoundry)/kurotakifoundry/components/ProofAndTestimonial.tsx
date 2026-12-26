'use client';

import { motion, useReducedMotion } from 'motion/react';
import { FOUNDRY_METRICS } from '../lib/foundry';
import { LouverWipe, MagneticButton } from './MotionPrimitives';

interface ProofAndTestimonialProps {
  onOpenDossier: () => void;
}

export default function ProofAndTestimonial({
  onOpenDossier,
}: ProofAndTestimonialProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Quantitative Specification Strip + Attributable Pull Quote */}
      <section
        id="proof"
        className="border-t border-[#161412]/14 bg-transparent py-20 text-[#161412] sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-[#161412]/14 pb-16 lg:grid-cols-4">
            {FOUNDRY_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              >
                <p className="font-mono text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-tight text-[#161412] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm text-[#4a433b]">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl py-14 text-center sm:py-20"
          >
            <blockquote className="font-display text-[clamp(1.75rem,3.3vw,2.75rem)] leading-[1.22] font-normal italic text-[#161412]">
              “After three winters facing the Sea of Japan, our louvers softened into old
              temple cedar. Daylight enters like ink on dry paper.”
            </blockquote>
            <figcaption className="mt-7 text-xs tracking-[0.12em] text-[#524b42] uppercase">
              <span className="font-semibold text-[#161412]">Kenji Morimoto</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Morimoto &amp; Partners, Kyoto</span>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      <LouverWipe
        fromColor="#eae5db"
        toColor="#0c0b0a"
        direction="stone-to-dark"
        label="Into twilight"
      />

      {/* Quiet Obsidian Closing Invitation */}
      <section
        id="inquire"
        className="border-t border-[#f2ede4]/12 bg-transparent py-24 text-[#f2ede4] sm:py-32"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-[#c46a2b] uppercase">
              Inquiries
            </p>
            <h2
              className="mt-4 font-display text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[1.04] font-normal text-[#f2ede4]"
              style={{ textWrap: 'balance' }}
            >
              Hold four cast plates first.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#c9c0b2] sm:text-base">
              100 mm bronze sample box, shipped from Kanazawa.
            </p>
          </motion.div>

          <MagneticButton
            type="button"
            onClick={onOpenDossier}
            className="bg-[#c46a2b] px-7 py-4 text-sm font-semibold text-[#0c0b0a] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#d87b39] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ede4]"
            rippleColor="rgba(12, 11, 10, 0.35)"
          >
            Request Foundry Dossier
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
