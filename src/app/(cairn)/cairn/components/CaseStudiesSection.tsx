'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CASE_STUDIES,
  filterCaseStudies,
  type TerrainFilter,
} from '../lib/fleet-data';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TERRAIN_TABS: Array<{ id: TerrainFilter; label: string }> = [
  { id: 'all', label: 'All Corridors' },
  { id: 'substation', label: 'High-Voltage Ridge' },
  { id: 'hydro', label: 'Hydroelectric & Coastal' },
];

interface CaseStudiesSectionProps {
  onScheduleTrial: () => void;
}

export function CaseStudiesSection({
  onScheduleTrial,
}: CaseStudiesSectionProps) {
  const [terrainFilter, setTerrainFilter] = useState<TerrainFilter>('all');
  const visibleStudies = filterCaseStudies(CASE_STUDIES, terrainFilter);

  return (
    <section id="deployments" className="bg-white py-20 sm:py-24 scroll-mt-16">
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Header + Clickable Terrain Case Study Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          >
            <p className="text-xs font-medium text-[#1D5BBF] tracking-wide mb-3">
              Field Deployments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.025em] leading-[1.1] text-balance">
              <span className="block text-[#111827]">
                Proven in harsh daylight
              </span>
              <span className="block text-[#5B6E87]">
                and remote corridors.
              </span>
            </h2>
          </motion.div>

          {/* Clickable Terrain Switcher */}
          <div
            role="tablist"
            aria-label="Filter deployments by terrain"
            className="inline-flex flex-wrap items-center p-1 rounded-full bg-[#F7F9FC] border border-[#E5E9F0] self-start lg:self-auto"
          >
            {TERRAIN_TABS.map((tab) => {
              const isActive = terrainFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTerrainFilter(tab.id)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#475569] hover:text-[#132D54]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-terrain-filter"
                      transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 bg-[#132D54] rounded-full"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Wide Editorial Rows */}
        <div className="mt-14 space-y-16">
          <AnimatePresence mode="popLayout">
            {visibleStudies.map((study) => {
              const photoFirst = study.imagePosition === 'left';
              return (
                <motion.article
                  key={study.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
                >
                  {/* Daylight Terrain Photograph (7 cols) */}
                  <div
                    className={`lg:col-span-7 relative rounded-2xl overflow-hidden border border-[#E5E9F0] min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] bg-gradient-to-br from-[#1B5EBF] via-[#3A82D8] to-[#132D54] ${
                      photoFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Image
                      src={study.imageSrc}
                      alt={study.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Structured Editorial Specification Panel (5 cols) */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-between py-1 ${
                      photoFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#64748B]">
                        <span className="font-medium text-[#1D5BBF]">
                          {study.terrainLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px]">
                          {study.location}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl sm:text-[32px] font-normal tracking-[-0.02em] leading-[1.15] text-[#111827]">
                        {study.title}
                      </h3>

                      <p className="mt-4 text-[15px] leading-[1.65] text-[#475569]">
                        {study.summary}
                      </p>

                      {/* Structured Hairline Spec Table */}
                      <dl className="mt-7 border-t border-[#E5E9F0] divide-y divide-[#E5E9F0]">
                        {study.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="py-3.5 flex items-baseline justify-between gap-4"
                          >
                            <dt className="text-sm text-[#64748B]">
                              {spec.label}
                            </dt>
                            <dd className="font-mono text-sm sm:text-[15px] font-medium text-[#132D54] tabular-nums text-right">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {/* Expanded terrain brief when filtered to a single corridor */}
                      {terrainFilter !== 'all' && (
                        <div className="mt-5 pt-5 border-t border-[#E5E9F0] bg-[#F7F9FC] rounded-xl p-4 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#64748B]">Corridor Scope</span>
                            <span className="font-mono text-[#132D54]">
                              {study.fieldBrief.corridorLength}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#64748B]">Patrol Cadence</span>
                            <span className="font-mono text-[#132D54]">
                              {study.fieldBrief.cadence}
                            </span>
                          </div>
                          <p className="pt-2 border-t border-[#E5E9F0] text-xs leading-relaxed text-[#475569]">
                            {study.fieldBrief.primaryFinding}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#E5E9F0] flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[#64748B]">
                        {study.fieldBrief.cadence}
                      </span>
                      <button
                        type="button"
                        onClick={onScheduleTrial}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#132D54] hover:text-[#1D5BBF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D5BBF] rounded-sm"
                      >
                        <span>Request corridor brief</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
