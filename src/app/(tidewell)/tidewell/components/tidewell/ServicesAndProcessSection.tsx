'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TIDEWELL_SPRINGS, clamp } from '../../lib/tidewell';
import {
  EyebrowPill,
  HalftoneDivider,
  PrintImage,
  RevealSection,
} from './TidewellVisuals';
import {
  KineticCard,
  KineticText,
  MaskedWordHeading,
  ParallaxPrintPlate,
  StaggerGroup,
} from './MotionPrimitives';

interface ServiceBentoItem {
  id: string;
  title: string;
  description: string;
  figLabel: string;
  metricTag: string;
  mediaSrc: string;
  alt: string;
}

const SERVICES_ITEMS: ServiceBentoItem[] = [
  {
    id: 'setup',
    title: 'Setup',
    description:
      'Clean stages, fields, and views built for how your reps actually sell.',
    figLabel: 'FIG 01 — STAGE LEDGER',
    metricTag: 'CLEAN SCHEMA',
    mediaSrc: '/templates/tidewell/service-setup_b20f6604.gif',
    alt: 'Animated risograph print of a wooden analog switchboard with peach-gold sliding pins settling neatly into alignment',
  },
  {
    id: 'migration',
    title: 'Migration',
    description:
      'Move off spreadsheets or switch CRMs with zero lost history or deal math.',
    figLabel: 'FIG 02 — ARCHIVAL CHUTE',
    metricTag: 'ZERO DATA LOSS',
    mediaSrc: '/templates/tidewell/service-migration_e3cdfbc9.gif',
    alt: 'Animated risograph print of tabbed index cards gliding along a curved peach-gold bridge from a messy stack into an orderly wooden rack',
  },
  {
    id: 'automation',
    title: 'Automation',
    description:
      'Lead routing, renewal alerts, and Slack pings wired with safe guardrails.',
    figLabel: 'FIG 03 — RIBBON ROUTER',
    metricTag: 'GUARDRAILED',
    mediaSrc: '/templates/tidewell/service-automation_2aa7e587.gif',
    alt: 'Animated risograph print of forest-green iron rollers and brass gears routing a clean paper ribbon onto dual wooden spools',
  },
  {
    id: 'reporting',
    title: 'Reporting',
    description:
      'Finance-ready dashboards for velocity and coverage — no Monday CSV exports.',
    figLabel: 'FIG 04 — ELEVATION CHART',
    metricTag: '+28% ACCURACY',
    mediaSrc: '/templates/tidewell/service-reporting_a246c273.gif',
    alt: 'Animated risograph print of six rising forest-green wooden chart blocks topped with floating translucent peach-gold mist caps beside a brass ruler',
  },
  {
    id: 'training',
    title: 'Training',
    description:
      'Short playbooks and live office hours so reps ditch shadow spreadsheets.',
    figLabel: 'FIG 05 — FIELD PLAYBOOK',
    metricTag: 'REP ADOPTION',
    mediaSrc: '/templates/tidewell/service-training_1fbc8f46.gif',
    alt: 'Animated risograph print of an open linen field-guide notebook with peach-gold checkboxes, fountain pen, teacup, and swaying fern shadow',
  },
  {
    id: 'hygiene',
    title: 'Data hygiene',
    description:
      'Weekly sweeps that merge dupes, archive bounces, and fill missing fields.',
    figLabel: 'FIG 06 — ARCHIVE HYGIENE',
    metricTag: '99.1% FIELD MATCH',
    mediaSrc: '/templates/tidewell/archive-hygiene_ce63dd18.jpg',
    alt: 'Risograph print of an orderly wooden filing box filled with tabbed index cards on warm cream paper',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Audit',
    duration: 'Days 1–4',
    plateLabel: 'PLATE 01 — TRIBUTARY AUDIT',
    imageSrc: '/templates/tidewell/process-audit_43605562.jpg',
    imageAlt:
      'Topographic risograph print showing a brass magnifying glass illuminating tangled watershed tributaries on cream rag paper',
    summary:
      'We map every broken workflow, dead field, and leak in plain English.',
  },
  {
    num: '02',
    title: 'Rebuild',
    duration: 'Weeks 2–3',
    plateLabel: 'PLATE 02 — CHANNEL REBUILD',
    imageSrc: '/templates/tidewell/process-rebuild_f3104afb.jpg',
    imageAlt:
      'Topographic risograph print with a dark forest carpenter framing square and brass dividers straightening a peach-gold channel',
    summary:
      'We merge dupes, lock stages, and wire routing without pausing deals.',
  },
  {
    num: '03',
    title: 'Run',
    duration: 'Every week',
    plateLabel: 'PLATE 03 — STEADY FLOW',
    imageSrc: '/templates/tidewell/process-run_2f387736.jpg',
    imageAlt:
      'Isometric risograph print of a calm timber waterwheel turning beside a steady peach-gold stone canal through terraced forest hills',
    summary:
      'AI handles daily enrichment and merges; your strategist audits edge cases.',
  },
  {
    num: '04',
    title: 'Optimize',
    duration: 'Quarterly',
    plateLabel: 'PLATE 04 — ESTUARY DELTA',
    imageSrc: '/templates/tidewell/process-optimize_fd78cae7.jpg',
    imageAlt:
      'Overhead cartographic risograph print of a widening peach-gold river delta opening into a calm estuary beside a geometric compass rose',
    summary:
      'New tiers, territories, or hires? Your CRM adapts cleanly by Monday.',
  },
];

export function ServicesAndProcessSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [riverProgress, setRiverProgress] = useState(0.28);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setRiverProgress(1));
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Smoothly illuminate left-to-right as the horizontal 4-column river enters and crosses the viewport
      const start = vh * 0.88;
      const end = vh * 0.24;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setRiverProgress(clamp(raw, 0.14, 1));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const riverLength = 1040;
  const dashOffset = Math.round(riverLength * (1 - riverProgress));

  return (
    <>
      {/* 3. Services 3×2 Gallery Grid (5 Animated Risograph GIFs + Data Hygiene Plate) */}
      <RevealSection
        id="services"
        className="mx-auto max-w-[var(--container)] px-4 py-14 sm:px-6 md:py-16"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[580px]">
            <KineticText delay={0.02} y={10}>
              <EyebrowPill>WHAT WE ACTUALLY DO</EyebrowPill>
            </KineticText>
            <MaskedWordHeading
              text="Six jobs your reps shouldn't do on Friday."
              as="h2"
              className="section-heading mt-3.5 text-[var(--ink)]"
            />
          </div>
          <KineticText
            delay={0.14}
            y={12}
            className="max-w-[360px] text-[15px] leading-[22px] text-[var(--ink-soft)] md:text-right"
          >
            <p>Flat monthly retainer. HubSpot, Salesforce, or Pipedrive.</p>
          </KineticText>
        </div>

        <StaggerGroup
          stagger={0.075}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES_ITEMS.map((service, idx) => (
            <KineticCard
              key={service.id}
              liftY={-6}
              className="bento-card flex flex-col justify-between p-5"
            >
              <div className="bento-halftone-corner" aria-hidden="true" />
              <div>
                <figure className="mb-4 overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--paper-hero)] transition-colors duration-200 group-hover:border-[var(--line-strong)]">
                  <ParallaxPrintPlate
                    aspectClass="aspect-[16/9]"
                    parallaxPx={10}
                    delay={idx * 0.04}
                  >
                    <PrintImage
                      src={service.mediaSrc}
                      alt={service.alt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 450px"
                      fallbackLabel={service.title}
                    />
                  </ParallaxPrintPlate>
                  <figcaption className="font-data flex items-center justify-between border-t border-[var(--line)] bg-[var(--paper-hero)] px-3 py-1.5 text-[10px] tracking-[0.04em] text-[var(--ink-soft)]">
                    <span className="truncate">{service.figLabel}</span>
                    <span className="shrink-0 text-[var(--ink-mid)] transition-colors duration-200 group-hover:text-[var(--ink)]">
                      {service.metricTag}
                    </span>
                  </figcaption>
                </figure>

                <h3 className="text-[19px] font-semibold leading-[25px] tracking-[-0.015em] text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-[2px]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[22px] text-[var(--ink-soft)]">
                  {service.description}
                </p>
              </div>
            </KineticCard>
          ))}
        </StaggerGroup>
      </RevealSection>

      <HalftoneDivider />

      {/* 4. Process: Compact Watershed Split + Horizontal 4-Column River Row */}
      <RevealSection
        id="process"
        className="mx-auto max-w-[var(--container)] px-4 py-14 sm:px-6 md:py-16"
      >
        {/* Top Compact Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <KineticText delay={0.02} y={10}>
              <EyebrowPill>THE CADENCE</EyebrowPill>
            </KineticText>
            <MaskedWordHeading
              text="Audit, rebuild, run, optimize."
              as="h2"
              className="section-heading mt-3.5 text-[var(--ink)]"
            />
            <KineticText delay={0.12} y={12}>
              <p className="mt-2.5 max-w-[500px] text-[15px] leading-[23px] text-[var(--ink-soft)]">
                Find where leads leak, clear the logjam, and keep revenue moving weekly.
              </p>
            </KineticText>
            <KineticText delay={0.18} y={10}>
              <div className="font-data mt-4 flex flex-wrap items-center gap-2 text-[12px] text-[var(--ink-mid)]">
                <span>01 Audit</span>
                <span aria-hidden="true">→</span>
                <span>02 Rebuild</span>
                <span aria-hidden="true">→</span>
                <span>03 Run</span>
                <span aria-hidden="true">→</span>
                <span>04 Optimize</span>
              </div>
            </KineticText>
          </div>

          <div className="md:col-span-6">
            <motion.figure
              whileHover={{ y: -4 }}
              transition={TIDEWELL_SPRINGS.snappy}
              className="group overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--paper-hero)] transition-colors duration-200 hover:border-[var(--line-strong)]"
            >
              <ParallaxPrintPlate aspectClass="aspect-[16/9]" parallaxPx={14}>
                <PrintImage
                  src="/templates/tidewell/pipeline-map_763d8f8e.jpg"
                  alt="Topographic risograph map showing contour tributaries converging into a single peach-gold river channel"
                  sizes="(max-width: 768px) 100vw, 680px"
                  fallbackLabel="Pipeline Watershed Map"
                />
              </ParallaxPrintPlate>
              <figcaption className="font-data flex items-center justify-between border-t border-[var(--line)] bg-[var(--paper-hero)] px-4 py-2 text-[11px] text-[var(--ink-soft)]">
                <span>OVERVIEW — PIPELINE WATERSHED</span>
                <span>SCALE 1:25,000</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* Horizontal 4-Column Desktop River Progression */}
        <div ref={timelineRef} className="relative mt-9">
          {/* Desktop Horizontal Winding River Progress Line */}
          <div className="mb-3 hidden lg:block" aria-hidden="true">
            <svg
              viewBox="0 0 1200 32"
              preserveAspectRatio="none"
              className="h-8 w-full"
            >
              <path
                d="M 150 16 C 250 4, 350 28, 450 16 C 550 4, 650 28, 750 16 C 850 4, 950 28, 1050 16"
                fill="none"
                stroke="rgba(31, 61, 43, 0.16)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 150 16 C 250 4, 350 28, 450 16 C 550 4, 650 28, 750 16 C 850 4, 950 28, 1050 16"
                fill="none"
                stroke="#E8B27A"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={riverLength}
                strokeDashoffset={dashOffset}
                opacity="0.58"
              />
              <path
                d="M 150 16 C 250 4, 350 28, 450 16 C 550 4, 650 28, 750 16 C 850 4, 950 28, 1050 16"
                fill="none"
                stroke="#1F3D2B"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray={riverLength}
                strokeDashoffset={dashOffset}
              />
              {[150, 450, 750, 1050].map((cx, idx) => {
                const isNodeLit = riverProgress >= (idx + 0.22) / PROCESS_STEPS.length;
                return (
                  <g key={cx}>
                    <motion.circle
                      cx={cx}
                      cy={16}
                      r={7}
                      animate={{
                        scale: isNodeLit ? 1.15 : 1,
                      }}
                      transition={TIDEWELL_SPRINGS.snappy}
                      style={{ transformOrigin: `${cx}px 16px` }}
                      fill={isNodeLit ? '#1F3D2B' : '#F6EEDB'}
                      stroke={isNodeLit ? '#E8B27A' : 'rgba(31, 61, 43, 0.35)'}
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <StaggerGroup
            as="ol"
            stagger={0.08}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const threshold = (idx + 0.22) / PROCESS_STEPS.length;
              const isLit = riverProgress >= threshold;

              return (
                <KineticCard
                  key={step.num}
                  as="li"
                  liftY={-6}
                  className="flex flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--line-strong)]"
                >
                  {/* 16:9 Stage Print Plate */}
                  <figure className="border-b border-[var(--line)] bg-[var(--paper-hero)]">
                    <ParallaxPrintPlate
                      aspectClass="aspect-[16/9]"
                      parallaxPx={10}
                      delay={idx * 0.05}
                    >
                      <PrintImage
                        src={step.imageSrc}
                        alt={step.imageAlt}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                        fallbackLabel={step.plateLabel}
                      />
                    </ParallaxPrintPlate>
                  </figure>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <motion.span
                        animate={{ scale: isLit ? 1.06 : 1 }}
                        transition={TIDEWELL_SPRINGS.snappy}
                        className={`font-data inline-flex h-8 w-8 items-center justify-center rounded-[8px] border text-[12px] font-medium transition-colors duration-300 ${
                          isLit
                            ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--accent-bright)]'
                            : 'border-[var(--line-strong)] bg-[var(--paper-hero)] text-[var(--ink)]'
                        }`}
                      >
                        {step.num}
                      </motion.span>
                      <span className="font-data text-[11px] text-[var(--ink-soft)]">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[19px] font-semibold leading-[24px] tracking-[-0.015em] text-[var(--ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[21px] text-[var(--ink-soft)]">
                      {step.summary}
                    </p>
                  </div>
                </KineticCard>
              );
            })}
          </StaggerGroup>
        </div>
      </RevealSection>

      <HalftoneDivider />
    </>
  );
}

