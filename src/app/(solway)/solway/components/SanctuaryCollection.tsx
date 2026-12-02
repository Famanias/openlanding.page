'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Plus, RotateCcw } from 'lucide-react';
import {
  LANDSCAPE_FILTERS,
  type LandscapeFilter,
  type RegionOption,
  type Sanctuary,
} from '../lib/solway';
import {
  EDITORIAL_EASE,
  EditorialPhoto,
  HairlineRule,
  ScrubbedCurtain,
  WordReveal,
} from './EditorialPrimitives';
import { usePointerLens } from './MotionProvider';

export default function SanctuaryCollection({
  sanctuaries,
  activeLandscape,
  activeRegion,
  onLandscapeChange,
  onClearRegion,
  onResetFilters,
  onSelectSanctuary,
}: {
  sanctuaries: Sanctuary[];
  activeLandscape: LandscapeFilter;
  activeRegion: RegionOption;
  onLandscapeChange: (landscape: LandscapeFilter) => void;
  onClearRegion: () => void;
  onResetFilters: () => void;
  onSelectSanctuary: (sanctuary: Sanctuary) => void;
}) {
  const { enterLens, leaveLens } = usePointerLens();

  return (
    <section
      id="sanctuaries"
      className="scroll-mt-20 bg-[#0A0B0A] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#72766D] uppercase">
              Curated Estates · North Atlantic
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.02em] text-[#F4F2EC] sm:text-5xl">
              <WordReveal text="The Collection" step={0.06} />
            </h2>
          </div>

          {/* Interactive Landscape Filter Tabs with layoutId */}
          <div
            role="tablist"
            aria-label="Filter sanctuaries by landscape archetype"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#111311] p-1.5"
          >
            {LANDSCAPE_FILTERS.map((filter) => {
              const isActive = activeLandscape === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onLandscapeChange(filter)}
                  className={`relative whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F2EC]/70 ${
                    isActive
                      ? 'text-[#0D0E0D]'
                      : 'text-[#A3A69E] hover:text-[#F4F2EC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="landscape-pill"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#F2EFE9]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>
        <HairlineRule />

        {/* Active Region Filter Notice (when filtered via Hero Availability Finder) */}
        <AnimatePresence>
          {activeRegion !== 'All Regions' && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4 text-xs text-[#A3A69E]"
            >
              <div className="flex items-center gap-2 font-mono">
                <span className="text-[#72766D] uppercase">Active Region</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F4F2EC]">{activeRegion}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {sanctuaries.length}{' '}
                  {sanctuaries.length === 1 ? 'sanctuary' : 'sanctuaries'} shown
                </span>
              </div>
              <button
                type="button"
                onClick={onClearRegion}
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[11px] text-[#E6E3DC] transition-colors hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Show All Regions
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Asymmetric Editorial Grid */}
        {sanctuaries.length > 0 ? (
          <div
            data-testid="sanctuary-grid"
            className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2"
          >
            <AnimatePresence mode="sync">
              {sanctuaries.map((sanctuary, idx) => (
                <motion.article
                  key={sanctuary.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: EDITORIAL_EASE,
                  }}
                  className={idx % 2 === 1 ? 'md:mt-10' : ''}
                >
                  <button
                    type="button"
                    onClick={() => {
                      leaveLens();
                      onSelectSanctuary(sanctuary);
                    }}
                    onPointerEnter={() => enterLens('Open Dossier')}
                    onPointerLeave={leaveLens}
                    aria-label={`Open architectural dossier for ${sanctuary.name}`}
                    className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D856E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0B0A] rounded-2xl cursor-pointer"
                  >
                    {/* Scroll-Scrubbed Curtain Photo Frame with Internal Depth Parallax */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111311]">
                      <ScrubbedCurtain
                        className="h-full w-full"
                        radiusPx={16}
                        maxInsetPct={10}
                        parallaxPct={6}
                      >
                        <EditorialPhoto
                          src={sanctuary.image}
                          alt={sanctuary.imageAlt}
                          fallbackTitle={sanctuary.name}
                          className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </ScrubbedCurtain>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0A]/65 via-transparent to-[#0A0B0A]/25"
                      />

                      {/* Floating Top-Left Smoked-Glass Coordinate Readout */}
                      <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/[0.14] bg-[#141714]/65 px-3 py-1 font-mono text-[11px] tabular-nums tracking-[0.06em] text-[#E6E3DC] backdrop-blur-xl">
                        {sanctuary.coordinates}
                      </div>

                      {/* Subtle Bottom-Right + Dossier Trigger Circle */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.18] bg-[#141714]/70 text-[#F4F2EC] backdrop-blur-xl transition-all duration-300 group-hover:bg-[#F2EFE9] group-hover:text-[#0D0E0D]"
                      >
                        <Plus className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Clean Typographic Metadata & Summary */}
                    <div className="mt-5 space-y-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-2xl sm:text-[28px] font-normal tracking-[-0.015em] text-[#F4F2EC] transition-colors group-hover:text-white">
                          {sanctuary.name}
                        </h3>
                        <span className="font-mono text-xs tabular-nums text-[#E6E3DC]">
                          Sleeps {sanctuary.sleeps} · {sanctuary.nightlyRateLabel}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.05em] text-[#72766D]">
                        <span>{sanctuary.landscape}</span>
                        <span aria-hidden="true">·</span>
                        <span>{sanctuary.locationLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{sanctuary.elevation}</span>
                      </div>

                      <p className="pt-1 text-sm leading-relaxed text-[#A3A69E]">
                        {sanctuary.summary}
                      </p>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-14 rounded-2xl border border-white/[0.09] bg-[#111311] px-8 py-16 text-center">
            <p className="font-serif text-2xl text-[#F4F2EC]">
              No sanctuaries match {activeLandscape} in {activeRegion}.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#A3A69E]">
              Reset the landscape or regional filter to explore all restored
              stone, timber, and coastal cliff shelters.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F2EFE9] px-5 py-2.5 text-xs font-medium text-[#0D0E0D] transition-colors hover:bg-white cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
