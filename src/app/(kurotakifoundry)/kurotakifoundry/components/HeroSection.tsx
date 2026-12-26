'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { MagneticButton } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenDossier: () => void;
}

export default function HeroSection({ onOpenDossier }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0c0b0a]"
    >
      {/* Full-bleed parallax architectural photograph (opaque above z-0 background) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: mediaY, scale: mediaScale }}
        className="pointer-events-none absolute inset-0 origin-center will-change-transform"
      >
        <Image
          src="/templates/kurotakifoundry/hero-bronze-louvers.jpg"
          alt="Monumental facade of vertical sand-cast dark bronze louver shutters catching a beam of late-afternoon amber sunlight"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Directional contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0b0a] via-[#0c0b0a]/48 to-[#0c0b0a]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0c0b0a]/85 via-[#0c0b0a]/35 to-transparent"
      />

      {/* Ultra-minimal gallery foreground */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-14 pt-32 sm:px-8 lg:px-12 lg:pb-20"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 text-xs font-medium tracking-[0.18em] text-[#c9b99e] uppercase"
          >
            Kanazawa · Since 1928
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.96] font-normal tracking-[-0.02em] text-[#f2ede4]"
            style={{ textWrap: 'balance' }}
          >
            Cast metal tuned for daylight.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base text-[#d5cdc0] sm:text-lg"
          >
            Sand-cast bronze louvers, bells, and living facades.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <MagneticButton
              href="#aperture"
              className="group inline-flex items-center bg-[#f2ede4] px-6 py-3.5 text-sm font-semibold text-[#0c0b0a] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#c46a2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
              rippleColor="rgba(12, 11, 10, 0.3)"
            >
              <span>Enter the Aperture</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={onOpenDossier}
              className="border-b border-[#f2ede4]/45 px-1 pb-1 text-sm font-medium text-[#f2ede4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#c46a2b] hover:text-[#e39b64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
              rippleColor="rgba(196, 106, 43, 0.35)"
              strength={0.18}
              maxOffsetPx={6}
            >
              Sample plates
            </MagneticButton>
          </motion.div>
        </motion.div>

        <div className="mt-16 hidden items-center justify-between border-t border-[#f2ede4]/15 pt-5 text-xs text-[#a99f91] sm:flex">
          <span>Architectural bronze foundry</span>
          <span className="font-mono tabular-nums tracking-wider text-[#c9b99e]">
            36.5613° N, 136.6562° E
          </span>
        </div>
      </motion.div>
    </section>
  );
}
