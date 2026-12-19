'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_GAUGES } from '../lib/fleet-data';
import { TickSparkline } from './TickSparkline';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeroSectionProps {
  onScheduleTrial: () => void;
}

export function HeroSection({ onScheduleTrial }: HeroSectionProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section
      id="top"
      className="bg-white pt-12 sm:pt-16 pb-16 sm:pb-20"
    >
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Top Editorial Header Band: 12-Column Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left 7 Columns */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center rounded-full border border-[#E5E9F0] bg-[#F7F9FC] px-3.5 py-1.5 text-xs font-medium text-[#132D54] tracking-tight mb-6">
              <span>Autonomous Field Robotics</span>
              <span className="mx-2 text-[#94A3B8]" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[11px] text-[#254D85]">
                IP67 Rated
              </span>
            </div>

            <h1 className="font-serif text-[42px] sm:text-6xl lg:text-[68px] font-normal tracking-[-0.03em] leading-[1.03] text-balance">
              <span className="block text-[#111827]">
                Autonomous fleets built
              </span>
              <span className="block text-[#5B6E87]">
                for the terrain nobody walks.
              </span>
            </h1>
          </motion.div>

          {/* Right 5 Columns (Bottom-Aligned) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-col justify-end lg:pb-1"
          >
            <p className="text-[15px] sm:text-base leading-[1.65] text-[#475569] max-w-[46ch]">
              Cairn deploys weatherproof legged and wheeled inspection units
              that patrol substations, dams, and remote ridges
              continuously—capturing thermal, acoustic, and structural telemetry
              without putting crews at risk.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onScheduleTrial}
                className="inline-flex items-center gap-2 bg-[#132D54] hover:bg-[#1D4278] text-white rounded-full px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF]"
              >
                <span>Schedule Field Trial</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#specs"
                className="inline-flex items-center gap-1.5 border border-[#CBD5E1] hover:border-[#132D54] bg-white hover:bg-[#F7F9FC] text-[#132D54] rounded-full px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF]"
              >
                <span>Explore Unit Specs</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Panoramic Daylight Visual Frame */}
        <motion.div
          ref={frameRef}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EDITORIAL_EASE }}
          className="mt-10 sm:mt-12 rounded-3xl overflow-hidden relative aspect-[16/10] sm:aspect-[16/8.2] min-h-[420px] border border-[#E5E9F0] bg-gradient-to-br from-[#1B5EBF] via-[#3A82D8] to-[#132D54]"
        >
          {/* Parallax Sunlit Coastal Ridge Photograph */}
          <motion.div
            style={{ y: imageY }}
            className="absolute -inset-y-[8%] inset-x-0"
          >
            <Image
              src="/templates/cairn/hero-coastal-ridge.jpg"
              alt="Cairn autonomous quadruped inspection robot traversing a sunlit coastal limestone ridge overlooking a deep cobalt sea toward high-voltage transmission towers"
              fill
              priority
              sizes="(max-width: 1320px) 100vw, 1320px"
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Subtle measured bottom scrim so inset telemetry card anchors cleanly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0D2140]/45 via-[#0D2140]/12 to-transparent"
          />

          {/* Top-Right Quiet Field Location Caption */}
          <div className="hidden sm:flex items-center gap-2 absolute top-5 right-5 bg-white/90 backdrop-blur-md border border-white/70 rounded-full px-3.5 py-1.5 text-[11px] font-mono text-[#132D54] tracking-tight">
            <span>CORRIDOR 04 · NORTH COASTAL RIDGE</span>
            <span className="text-[#94A3B8]" aria-hidden="true">
              /
            </span>
            <span>ELEV 312M</span>
          </div>

          {/* Inset Bottom-Left Crisp White Telemetry Strip */}
          <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:left-5 sm:bottom-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-xl border border-white/60 sm:w-[640px] max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 sm:divide-x sm:divide-[#E5E9F0]">
              {HERO_GAUGES.map((gauge, idx) => (
                <div
                  key={gauge.id}
                  className={idx > 0 ? 'sm:pl-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E5E9F0]' : ''}
                >
                  <div className="font-mono text-lg sm:text-[20px] font-medium tracking-[-0.02em] text-[#132D54] tabular-nums leading-tight">
                    {gauge.value}
                  </div>
                  <div className="text-xs font-semibold text-[#111827] mt-1">
                    {gauge.label}
                  </div>
                  <div className="mt-2.5">
                    <TickSparkline
                      values={gauge.ticks}
                      height={22}
                      variant={
                        gauge.variant === 'envelope'
                          ? 'envelope'
                          : gauge.variant === 'meter'
                          ? 'navy'
                          : 'cobalt'
                      }
                      animateOnMount
                      ariaLabel={`${gauge.label}: ${gauge.value}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
