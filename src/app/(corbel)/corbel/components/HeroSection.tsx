'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HERO_TELEMETRY_ITEMS } from '../lib/corbel-data';
import {
  IndustrialButton,
  PhotoWithFallback,
  SectionIndex,
} from './CorbelMarks';
import { ARCH_EASE, HairlineRule, MaskedLines } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenAllocation: () => void;
}

export function HeroSection({ onOpenAllocation }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[94vh] w-full flex flex-col justify-between bg-[#0B0D0F] overflow-hidden"
    >
      {/* Full-bleed twilight architectural photography with scroll parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <PhotoWithFallback
            src="/templates/corbel/hero-nordic-vault.jpg"
            alt="Monumental dark concrete and glass corbel sovereign AI compute facility in misty Nordic mountains at twilight"
            sizes="100vw"
            priority
            className="object-center"
            fallbackLabel="corbel · Nordic Sovereign Vault"
          />
        </motion.div>
        {/* Directional dark scrims for razor-sharp typography contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"
        />
      </div>

      {/* Main Hero Editorial Block */}
      <div className="relative z-20 flex-1 flex items-center w-full max-w-[1400px] mx-auto px-6 lg:px-10 pt-36 pb-20 lg:pt-40 lg:pb-24">
        <div className="max-w-[780px]">
          <SectionIndex
            index="01"
            label="SOVEREIGN COMPUTE"
            tone="dark"
            mode="mount"
          />

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-[-0.035em] leading-[1.06]">
            <MaskedLines
              mode="mount"
              baseDelay={0.08}
              stagger={0.07}
              lines={[
                { content: 'corbel engineers dedicated', className: 'text-white' },
                {
                  content: (
                    <>
                      liquid-cooled &amp;{' '}
                      <span className="whitespace-nowrap">region-locked</span>
                    </>
                  ),
                  className: 'text-[#D5DDE2]',
                },
                { content: 'ai infrastructure', className: 'text-[#D5DDE2]' },
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: ARCH_EASE }}
            className="mt-6 text-[15px] sm:text-[16px] leading-[1.6] text-white/75 max-w-xl"
          >
            Zero-egress 120kW direct-to-chip clusters powered by hydroelectric
            baseload across Norway, Switzerland, Sweden, and Japan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: ARCH_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <IndustrialButton
              label="Request Capacity"
              onClick={onOpenAllocation}
              variant="white"
            />
            <a
              href="#clusters"
              className="inline-flex items-center px-4 py-2.5 rounded-sm border border-white/25 bg-black/30 backdrop-blur-sm text-[13px] font-medium text-white/90 hover:bg-white/10 hover:border-white/45 transition-colors duration-200 whitespace-nowrap"
            >
              Inspect Regional Clusters
            </a>
          </motion.div>
        </div>
      </div>

      {/* Flush Bottom 4-Column Translucent Telemetry Bar */}
      <div
        data-testid="hero-telemetry-bar"
        className="relative z-20 w-full bg-black/40 backdrop-blur-md"
      >
        <HairlineRule tone="dark" mode="mount" delay={0.28} />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-white/15 lg:divide-x">
            {HERO_TELEMETRY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.value}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.35 + idx * 0.08,
                  ease: ARCH_EASE,
                }}
                className={`py-5 lg:py-6 ${
                  idx % 2 === 1
                    ? 'pl-5 sm:pl-6 border-l border-white/15 lg:border-l-0'
                    : 'pr-4'
                } ${idx > 0 ? 'lg:pl-8' : 'lg:pl-0'} ${
                  idx < HERO_TELEMETRY_ITEMS.length - 1 ? 'lg:pr-8' : 'lg:pr-0'
                }`}
              >
                <p className="font-mono text-xl sm:text-2xl lg:text-[26px] font-medium tracking-[-0.03em] text-white tabular-nums leading-none">
                  {item.value}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white/75">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[12px] text-white/50">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
