'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLUSTER_DEPLOYMENTS,
  ClusterDeployment,
  DEPLOYMENT_FILTERS,
  DeploymentFilter,
  filterDeployments,
  partitionDeployments,
} from '../lib/corbel-data';
import {
  IndustrialButton,
  PhotoWithFallback,
  SectionIndex,
} from './CorbelMarks';
import { ARCH_EASE, HairlineRule, MaskedLines } from './MotionPrimitives';

interface DeploymentsSectionProps {
  onSelectCluster: (cluster: ClusterDeployment) => void;
}

export function DeploymentsSection({
  onSelectCluster,
}: DeploymentsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<DeploymentFilter>('All');
  const visibleClusters = filterDeployments(CLUSTER_DEPLOYMENTS, activeFilter);
  const { flagship, secondary } = partitionDeployments(visibleClusters);

  return (
    <section
      id="clusters"
      aria-labelledby="deployments-heading"
      className="bg-[#FFFFFF] py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Header + Filter Bar with shared layoutId indicator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <div>
            <SectionIndex index="04" label="DEPLOYMENTS" tone="light" />
            <h2
              id="deployments-heading"
              className="mt-5 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.03em] leading-[1.08]"
            >
              <MaskedLines
                stagger={0.07}
                lines={[
                  { content: 'Built for Density,', className: 'text-[#111315]' },
                  {
                    content: 'Locked to Your Jurisdiction',
                    className: 'text-[#9CA3AF]',
                  },
                ]}
              />
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter deployments by cooling and isolation type"
            className="inline-flex flex-wrap items-center border border-[#111315]/15 rounded-sm p-1 bg-[#F6F6F7] gap-1"
          >
            {DEPLOYMENT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-sm px-3.5 py-2 text-[12px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315] ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#5A616A] hover:text-[#111315]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="cluster-filter-pill"
                      aria-hidden="true"
                      transition={{ duration: 0.34, ease: ARCH_EASE }}
                      className="absolute inset-0 rounded-sm bg-[#111315]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        <HairlineRule tone="light" />

        {/* Asymmetric Editorial Layout with smooth layout transitions */}
        <div data-testid="clusters-grid" className="mt-12 space-y-12">
          {/* Row 1: Full-Width Horizontal Split Flagship Card */}
          <AnimatePresence mode="popLayout">
            {flagship && (
              <motion.article
                key={`flagship-${flagship.id}`}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  duration: 0.45,
                  ease: ARCH_EASE,
                  layout: { duration: 0.45, ease: ARCH_EASE },
                }}
                data-testid="flagship-cluster-card"
                className="grid grid-cols-1 lg:grid-cols-12 rounded-md border border-[#111315]/12 bg-[#F6F6F7] overflow-hidden"
              >
                {/* Left 7 Cols: Flagship Campus Photo */}
                <button
                  type="button"
                  onClick={() => onSelectCluster(flagship)}
                  aria-label={`Inspect technical specifications for ${flagship.name}`}
                  className="lg:col-span-7 group relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] w-full overflow-hidden bg-[#0B0D0F] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                >
                  <PhotoWithFallback
                    src={flagship.image}
                    alt={flagship.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 820px"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackLabel={flagship.name}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                  />
                  <div className="absolute top-5 left-5 z-10 font-mono text-[11px] uppercase tracking-[0.12em] text-white/90 bg-[#0B0D0F]/75 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-sm">
                    FLAGSHIP CAMPUS · {flagship.countryCode}
                  </div>
                </button>

                {/* Right 5 Cols: Technical Specs + CTA */}
                <div className="lg:col-span-5 p-7 lg:p-10 flex flex-col justify-between bg-[#FFFFFF] border-t lg:border-t-0 lg:border-l border-[#111315]/10">
                  <div>
                    <div className="flex items-center justify-between text-[12px] pb-4 border-b border-[#111315]/10">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#111315] font-medium">
                        {flagship.category}
                      </span>
                      <span className="font-mono text-[12px] text-[#5A616A] tabular-nums">
                        {flagship.year}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl sm:text-[28px] font-medium tracking-[-0.03em] text-[#111315]">
                      {flagship.name}
                    </h3>
                    <p className="mt-1 font-mono text-[12px] text-[#5A616A]">
                      {flagship.city} · {flagship.powerSummary} ·{' '}
                      {flagship.pueOrTier}
                    </p>

                    <dl className="mt-6 divide-y divide-[#111315]/10 border-y border-[#111315]/10 text-[12px]">
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="font-mono uppercase tracking-[0.06em] text-[#5A616A]">
                          Coolant Loop
                        </dt>
                        <dd className="font-mono font-medium text-[#111315] text-right tabular-nums">
                          {flagship.coolantSupply}
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="font-mono uppercase tracking-[0.06em] text-[#5A616A]">
                          Optical Fabric
                        </dt>
                        <dd className="font-mono font-medium text-[#111315] text-right">
                          {flagship.fabricTopology}
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="font-mono uppercase tracking-[0.06em] text-[#5A616A]">
                          Power Interconnect
                        </dt>
                        <dd className="font-medium text-[#111315] text-right">
                          {flagship.gridPowerSource}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-[#5A616A]">
                      {flagship.compliance.join(' · ')}
                    </span>
                    <IndustrialButton
                      label="Inspect Specs"
                      onClick={() => onSelectCluster(flagship)}
                      variant="dark"
                      ariaLabel={`Open specifications for ${flagship.name}`}
                    />
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>

          {/* Row 2: Clean 3-Column Strip for Remaining Regional Clusters */}
          {secondary.length > 0 && (
            <motion.div
              layout
              transition={{ layout: { duration: 0.45, ease: ARCH_EASE } }}
              className={`grid grid-cols-1 gap-8 ${
                secondary.length >= 3
                  ? 'md:grid-cols-3'
                  : secondary.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-1 max-w-xl'
              }`}
            >
              <AnimatePresence mode="popLayout">
                {secondary.map((cluster) => (
                  <motion.article
                    key={cluster.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.42,
                      ease: ARCH_EASE,
                      layout: { duration: 0.45, ease: ARCH_EASE },
                    }}
                    className="group/card flex flex-col rounded-md border border-[#111315]/12 bg-[#FFFFFF] overflow-hidden"
                  >
                    {/* Top Hairline Metadata Strip */}
                    <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#111315]/10 text-[11px]">
                      <span className="font-mono uppercase tracking-[0.06em] font-medium text-[#111315]">
                        {cluster.category}
                      </span>
                      <span className="font-mono text-[#5A616A] tabular-nums">
                        {cluster.year}
                      </span>
                    </div>

                    {/* Photo Button with diagonal micro-nudge arrow */}
                    <button
                      type="button"
                      onClick={() => onSelectCluster(cluster)}
                      aria-label={`Inspect technical specifications for ${cluster.name}`}
                      className="group relative aspect-[16/10] w-full overflow-hidden bg-[#0B0D0F] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                    >
                      <PhotoWithFallback
                        src={cluster.image}
                        alt={cluster.imageAlt}
                        sizes="(max-width: 768px) 100vw, 440px"
                        className="transition-transform duration-700 ease-out group-hover/card:scale-105"
                        fallbackLabel={cluster.name}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3.5 right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white text-[#111315] border border-black/10"
                      >
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 stroke-[1.75] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-x-[2px] group-hover/card:-translate-y-[2px]"
                        />
                      </span>
                    </button>

                    {/* Spec Footer */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#111315]">
                            {cluster.name}
                          </h3>
                          <p className="mt-0.5 text-[12px] text-[#5A616A]">
                            {cluster.city}
                          </p>
                        </div>
                        <div className="text-right font-mono text-[12px] tabular-nums shrink-0">
                          <p className="font-medium text-[#111315]">
                            {cluster.powerSummary}
                          </p>
                          <p className="mt-0.5 text-[#5A616A]">
                            {cluster.pueOrTier}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3.5 border-t border-[#111315]/10 flex items-center justify-between font-mono text-[11px] text-[#5A616A]">
                        <span>{cluster.coolantSupply}</span>
                        <button
                          type="button"
                          onClick={() => onSelectCluster(cluster)}
                          className="text-[#111315] hover:underline underline-offset-4 cursor-pointer font-medium"
                        >
                          Specs →
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
