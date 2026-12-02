'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import {
  HERO_SEASON_OPTIONS,
  HERO_STAY_TYPES,
  REGION_OPTIONS,
  type HeroSeasonOption,
  type HeroStayType,
  type RegionOption,
} from '../lib/solway';
import {
  EDITORIAL_EASE,
  EditorialPhoto,
  HairlineRule,
  MagneticButton,
  WordReveal,
} from './EditorialPrimitives';
import HeroMistCanvas from './HeroMistCanvas';

const HERO_HEADLINE_LINES = [
  [{ text: 'Quiet architecture for' }],
  [{ text: 'long northern light.', italic: true }],
];

export default function HeroSection({
  selectedRegion,
  selectedSeason,
  selectedStayType,
  onRegionChange,
  onSeasonChange,
  onStayTypeChange,
  onCheckAvailability,
  onDirectInquiry,
}: {
  selectedRegion: RegionOption;
  selectedSeason: HeroSeasonOption;
  selectedStayType: HeroStayType;
  onRegionChange: (region: RegionOption) => void;
  onSeasonChange: (season: HeroSeasonOption) => void;
  onStayTypeChange: (stayType: HeroStayType) => void;
  onCheckAvailability: () => void;
  onDirectInquiry: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.11]);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const foregroundOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[94vh] flex-col justify-end overflow-hidden pb-12 pt-28 lg:pb-16 lg:pt-32"
    >
      {/* Full-bleed twilight photography with seamless first-paint atmospheric settle + scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.72 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.45, ease: EDITORIAL_EASE }}
          className="h-full w-full will-change-transform"
        >
          <EditorialPhoto
            src="/templates/solway/hero-highland-twilight.jpg"
            alt="Misty Scottish Highlands mountains descending into a dark loch at blue-hour twilight"
            priority
            sizes="100vw"
            className="object-center"
          />
        </motion.div>
      </motion.div>

      {/* Deep olive-obsidian atmospheric scrims fading seamlessly into #0A0B0A */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0A0B0A] via-[#0A0B0A]/40 to-[#0A0B0A]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_75%_20%,rgba(92,99,80,0.16),transparent_55%)]"
      />

      {/* Ambient organic drifting Highland sea-mist layer */}
      <HeroMistCanvas />

      {/* Bottom Asymmetric 12-Column Composition */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: foregroundY, opacity: foregroundOpacity }
        }
        className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-end gap-10 px-6 lg:grid-cols-12 lg:px-10 will-change-transform"
      >
        {/* Left 7 Columns: Editorial Display */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05, ease: EDITORIAL_EASE }}
            className="font-mono text-[11px] sm:text-xs tracking-[0.16em] text-[#C6C9C1]/90 uppercase"
          >
            Off-Grid Architectural Sanctuaries · 57°N — 62°N
          </motion.p>

          <h1 className="mt-5 font-serif text-5xl font-normal leading-[1.02] tracking-[-0.025em] text-[#F4F2EC] sm:text-6xl lg:text-[74px] [text-wrap:balance]">
            <WordReveal
              immediate
              delay={0.12}
              step={0.055}
              lines={HERO_HEADLINE_LINES}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-5 max-w-lg text-[15px] sm:text-base leading-relaxed text-[#C6C9C1]"
          >
            Eight restored stone estates and off-grid timber shelters across the
            North Atlantic—reserved for unhurried stays and seasonal creative
            residencies.
          </motion.p>
        </div>

        {/* Right 5 Columns: Smoked-Glass Stay Availability Finder */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.28, ease: EDITORIAL_EASE }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-white/[0.14] bg-[#111411]/70 p-5 sm:p-6 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between pb-3.5">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#A3A69E] uppercase">
                Stay Availability Finder
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[#72766D]">
                2026 — 2027
              </span>
            </div>
            <HairlineRule immediate delay={0.42} className="mb-4" />

            <div className="space-y-3.5">
              {/* Region Selector */}
              <div>
                <label
                  htmlFor="hero-region-select"
                  className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                >
                  Region
                </label>
                <div className="relative">
                  <select
                    id="hero-region-select"
                    value={selectedRegion}
                    onChange={(e) => onRegionChange(e.target.value as RegionOption)}
                    className="w-full appearance-none rounded-xl border border-white/[0.12] bg-[#0B0D0B]/85 px-3.5 py-2.5 pr-9 text-sm text-[#F4F2EC] transition-colors hover:border-white/[0.22] focus:border-[#7D856E] focus:outline-none cursor-pointer"
                  >
                    {REGION_OPTIONS.map((region) => (
                      <option
                        key={region}
                        value={region}
                        className="bg-[#111311] text-[#F4F2EC]"
                      >
                        {region}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A69E]"
                  />
                </div>
              </div>

              {/* Season & Stay Type Row */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hero-season-select"
                    className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                  >
                    Season
                  </label>
                  <div className="relative">
                    <select
                      id="hero-season-select"
                      value={selectedSeason}
                      onChange={(e) =>
                        onSeasonChange(e.target.value as HeroSeasonOption)
                      }
                      className="w-full appearance-none rounded-xl border border-white/[0.12] bg-[#0B0D0B]/85 px-3.5 py-2.5 pr-9 text-sm text-[#F4F2EC] transition-colors hover:border-white/[0.22] focus:border-[#7D856E] focus:outline-none cursor-pointer"
                    >
                      {HERO_SEASON_OPTIONS.map((season) => (
                        <option
                          key={season}
                          value={season}
                          className="bg-[#111311] text-[#F4F2EC]"
                        >
                          {season}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A69E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hero-staytype-select"
                    className="mb-1.5 block font-mono text-[11px] tracking-[0.1em] text-[#A3A69E] uppercase"
                  >
                    Stay Type
                  </label>
                  <div className="relative">
                    <select
                      id="hero-staytype-select"
                      value={selectedStayType}
                      onChange={(e) =>
                        onStayTypeChange(e.target.value as HeroStayType)
                      }
                      className="w-full appearance-none rounded-xl border border-white/[0.12] bg-[#0B0D0B]/85 px-3.5 py-2.5 pr-9 text-sm text-[#F4F2EC] transition-colors hover:border-white/[0.22] focus:border-[#7D856E] focus:outline-none cursor-pointer"
                    >
                      {HERO_STAY_TYPES.map((stayType) => (
                        <option
                          key={stayType}
                          value={stayType}
                          className="bg-[#111311] text-[#F4F2EC]"
                        >
                          {stayType}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A69E]"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-1.5 space-y-2.5">
                <MagneticButton
                  type="button"
                  onClick={onCheckAvailability}
                  maxOffset={6}
                  className="w-full rounded-full bg-[#F2EFE9] px-5 py-3 text-sm font-medium text-[#0D0E0D] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F2EC]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111411] cursor-pointer"
                >
                  Check Availability
                </MagneticButton>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs text-[#A3A69E]">
                  <span>Filter below or send a direct brief</span>
                  <button
                    type="button"
                    onClick={onDirectInquiry}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium text-[#E6E3DC] transition-colors hover:text-white cursor-pointer"
                  >
                    Direct Request
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
