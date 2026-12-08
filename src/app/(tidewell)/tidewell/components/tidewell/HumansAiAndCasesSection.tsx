'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TIDEWELL_SPRINGS } from '../../lib/tidewell';
import {
  CheckBoxMark,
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
  StaggerItem,
} from './MotionPrimitives';

const AI_AGENT_NODES = [
  { num: '01', name: 'Enrich', detail: 'Titles, headcount & domains' },
  { num: '02', name: 'Dedupe', detail: 'Fuzzy match & safe merge' },
  { num: '03', name: 'Route', detail: 'Territory & SLA assignment' },
  { num: '04', name: 'Draft', detail: 'Stalled deal nudge notes' },
];

const CRM_DESTINATIONS = ['HubSpot', 'Salesforce', 'Pipedrive'];

interface CaseStudy {
  company: string;
  crm: string;
  target: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  metricLabel: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    company: 'Kestrel Freight',
    crm: 'Salesforce',
    target: 14,
    suffix: ' hrs/wk',
    metricLabel: 'Rep admin time saved',
    imageSrc: '/templates/tidewell/case-kestrel_e1367c24.jpg',
    imageAlt:
      'Risograph landscape print of a timber freight barge gliding down a calm peach-gold river channel through halftone forest hills',
    summary:
      'Rebuilt account hierarchies and automated carrier enrichment for 8 AEs in 19 days.',
  },
  {
    company: 'Bramble Health',
    crm: 'HubSpot',
    target: 99.1,
    suffix: '%',
    decimals: 1,
    metricLabel: 'Core field hygiene',
    imageSrc: '/templates/tidewell/case-bramble_1b624c67.jpg',
    imageAlt:
      'Risograph print of a sunlit wooden apothecary cabinet holding orderly cream folders with peach-gold tabs and botanical glass jars',
    summary:
      'Cut 140 broken properties down to 28 and added Slack SLA alerts so leads never stall.',
  },
  {
    company: 'Alder & Co.',
    crm: 'Pipedrive',
    target: 380,
    prefix: '+$',
    suffix: 'k',
    metricLabel: 'Stalled pipeline recovered',
    imageSrc: '/templates/tidewell/case-alder_3d7462c8.jpg',
    imageAlt:
      'Risograph print of an architectural drafting table with an unrolled blueprint weighted by river stones, brass compass, and golden arc',
    summary:
      'Agents flag quiet proposals at day ten and hand reps a ready-to-send check-in.',
  },
];

function CountUpStat({ study, active }: { study: CaseStudy; active: boolean }) {
  const [value, setValue] = useState(study.target);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setValue(study.target));
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = 0;
    const duration = 950;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(study.target * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setValue(study.target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, study.target]);

  const formatted = study.decimals
    ? value.toFixed(study.decimals)
    : Math.round(value).toString();

  return (
    <span className="font-editorial tabular-nums text-[44px] font-medium leading-none tracking-[-0.03em] text-[var(--ink)] sm:text-[48px]">
      {study.prefix ?? ''}
      {formatted}
      {study.suffix}
    </span>
  );
}

export function HumansAiAndCasesSection() {
  const casesRef = useRef<HTMLDivElement | null>(null);
  const [casesInView, setCasesInView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      const id = window.requestAnimationFrame(() => {
        setCasesInView(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const el = casesRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setCasesInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* 5. How It Works: Humans + AI Agents (Paired with ./studio-strategist.jpg 1:1 & ./handoff-loop.jpg 16:9) */}
      <RevealSection
        id="how-it-works"
        className="mx-auto max-w-[var(--container)] px-4 py-14 sm:px-6 md:py-16"
      >
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left column: plain-spoken Humans vs AI breakdown */}
          <div className="md:col-span-8">
            <KineticText delay={0.02} y={10}>
              <EyebrowPill>HUMANS + AI AGENTS</EyebrowPill>
            </KineticText>
            <MaskedWordHeading
              text="Software does the grunt work. A strategist signs off."
              as="h2"
              className="section-heading mt-3.5 text-[var(--ink)]"
            />
            <KineticText delay={0.14} y={12}>
              <p className="mt-2.5 max-w-[600px] text-[15px] leading-[23px] text-[var(--ink-soft)]">
                Automation breaks on edge cases. Traditional agencies bill $250/hr
                to clean CSVs. We split the job.
              </p>
            </KineticText>

            <StaggerGroup
              stagger={0.09}
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <KineticCard
                as="div"
                liftY={-5}
                className="rounded-[16px] border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors duration-200 hover:border-[var(--line-strong)]"
              >
                <div className="font-data text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                  What humans own
                </div>
                <h3 className="mt-1 text-[18px] font-semibold text-[var(--ink)]">
                  Your Strategist
                </h3>
                <StaggerGroup
                  as="ul"
                  stagger={0.05}
                  delayChildren={0.1}
                  className="mt-3 flex flex-col gap-2 text-[14px] text-[var(--ink-mid)]"
                >
                  {[
                    'Schema & stage logic',
                    'Edge cases & territories',
                    'Weekly QA sign-off',
                    'Rep coaching & Slack',
                  ].map((item) => (
                    <StaggerItem
                      key={item}
                      as="li"
                      y={10}
                      className="group/item flex items-start gap-2.5"
                    >
                      <CheckBoxMark />
                      <span>{item}</span>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </KineticCard>

              <KineticCard
                as="div"
                liftY={-5}
                className="rounded-[16px] border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors duration-200 hover:border-[var(--line-strong)]"
              >
                <div className="font-data text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                  What AI agents own
                </div>
                <h3 className="mt-1 text-[18px] font-semibold text-[var(--ink)]">
                  Quiet Background Crew
                </h3>
                <StaggerGroup
                  as="ul"
                  stagger={0.05}
                  delayChildren={0.12}
                  className="mt-3 flex flex-col gap-2 text-[14px] text-[var(--ink-mid)]"
                >
                  {[
                    'Instant lead enrichment',
                    'Nightly dedupe & merges',
                    'Scoring & owner routing',
                    'Stalled-deal check-in drafts',
                  ].map((item) => (
                    <StaggerItem
                      key={item}
                      as="li"
                      y={10}
                      className="group/item flex items-start gap-2.5"
                    >
                      <CheckBoxMark />
                      <span>{item}</span>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </KineticCard>
            </StaggerGroup>
          </div>

          {/* Right Anchor: Framed 1:1 square print plate of ./studio-strategist.jpg */}
          <div className="md:col-span-4">
            <motion.figure
              whileHover={{ y: -5 }}
              transition={TIDEWELL_SPRINGS.snappy}
              className="group overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--paper-hero)] transition-colors duration-200 hover:border-[var(--line-strong)]"
            >
              <ParallaxPrintPlate aspectClass="aspect-square" parallaxPx={14}>
                <PrintImage
                  src="/templates/tidewell/studio-strategist_097fbf97.jpg"
                  alt="Square risograph illustration of a sunlit strategist desk with a folded topographic map, coffee mug, pen, and potted fern"
                  sizes="(max-width: 768px) 100vw, 460px"
                  fallbackLabel="Strategist Desk Print"
                />
              </ParallaxPrintPlate>
              <figcaption className="font-data flex items-center justify-between border-t border-[var(--line)] bg-[var(--paper-hero)] px-4 py-2 text-[11px] text-[var(--ink-soft)]">
                <span>PLATE 03 — DESK REVIEW</span>
                <span>WEEKLY QA SIGN-OFF</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* Horizontal Wide Handoff Loop Print + Side-by-Side 3-Stage Key */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={TIDEWELL_SPRINGS.expressive}
          className="mt-6 rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 pb-4">
            <div>
              <div className="font-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                LIVE HANDOFF LOOP
              </div>
              <h3 className="mt-1 text-[19px] font-semibold text-[var(--ink)]">
                Four agents queue the work. One human checks the switches.
              </h3>
            </div>
            <span className="font-data text-[11px] uppercase tracking-[0.05em] text-[var(--ink-mid)]">
              PLATE 04 — STRATEGIST HANDOFF TABLE
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            {/* Left: Panoramic 16:9 Handoff Illustration */}
            <motion.figure
              whileHover={{ y: -3 }}
              transition={TIDEWELL_SPRINGS.snappy}
              className="group overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--paper-hero)] transition-colors duration-200 hover:border-[var(--line-strong)] lg:col-span-7"
            >
              <ParallaxPrintPlate
                aspectClass="aspect-[16/9] h-full"
                parallaxPx={12}
              >
                <PrintImage
                  src="/templates/tidewell/handoff-loop_8de8cc13.jpg"
                  alt="Panoramic risograph print of a sunlit oak strategist worktable where four paper card channels converge onto a central forest-green ledger blotter and approval stamp before exiting into three wooden archival drawers"
                  sizes="(max-width: 1024px) 100vw, 800px"
                  fallbackLabel="Strategist Handoff Loop Print"
                />
              </ParallaxPrintPlate>
            </motion.figure>

            {/* Right: Compact 3-Stage Architectural Key */}
            <StaggerGroup
              stagger={0.08}
              className="flex flex-col justify-between gap-3.5 lg:col-span-5"
            >
              {/* Stage 1: 4 AI Agents */}
              <KineticCard
                as="div"
                liftY={-4}
                className="rounded-[14px] border border-[var(--line)] bg-[var(--paper-hero)] p-4 transition-colors duration-200 hover:border-[var(--line-strong)]"
              >
                <div className="font-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                  01 · Left Channels — 4 AI Agents
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2">
                  {AI_AGENT_NODES.map((node) => (
                    <motion.div
                      key={node.name}
                      whileHover={{ x: 3 }}
                      transition={TIDEWELL_SPRINGS.snappy}
                      className="min-w-0 cursor-default"
                    >
                      <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)]">
                        <span className="font-data text-[11px] text-[var(--ink-soft)]">
                          {node.num}
                        </span>
                        <span>{node.name}</span>
                      </div>
                      <p className="truncate text-[12px] text-[var(--ink-soft)]">
                        {node.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </KineticCard>

              {/* Stage 2: Human QA Hub */}
              <KineticCard
                as="div"
                liftY={-4}
                className="rounded-[14px] bg-[var(--ink)] p-4 text-[var(--paper-hero)]"
              >
                <div className="font-data text-[11px] uppercase tracking-[0.06em] text-[var(--accent-bright)]">
                  02 · Center Blotter — Human QA
                </div>
                <h4 className="font-editorial mt-1 text-[19px] font-medium leading-tight text-[var(--paper-hero)]">
                  Human Strategist Sign-Off
                </h4>
                <p className="mt-1 text-[13px] leading-[19px] text-[rgba(246,238,219,0.82)]">
                  Audits merge confidence, routing exceptions, and field drift before sync.
                </p>
              </KineticCard>

              {/* Stage 3: 3 Target CRMs */}
              <KineticCard
                as="div"
                liftY={-4}
                className="rounded-[14px] border border-[var(--line)] bg-[var(--paper-hero)] p-4 transition-colors duration-200 hover:border-[var(--line-strong)]"
              >
                <div className="font-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                  03 · Right Drawers — 2-Way Sync
                </div>
                <ul className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  {CRM_DESTINATIONS.map((crm) => (
                    <motion.li
                      key={crm}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={TIDEWELL_SPRINGS.snappy}
                      className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[12px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                    >
                      <span>{crm}</span>
                    </motion.li>
                  ))}
                </ul>
              </KineticCard>
            </StaggerGroup>
          </div>
        </motion.div>
      </RevealSection>

      <HalftoneDivider />

      {/* 6. Case Studies (3 Cards with 16:9 Editorial Header Plates & Animated Count-Up Stats) */}
      <RevealSection
        id="work"
        className="mx-auto max-w-[var(--container)] px-4 py-14 sm:px-6 md:py-16"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[580px]">
            <KineticText delay={0.02} y={10}>
              <EyebrowPill>FIELD NOTES</EyebrowPill>
            </KineticText>
            <MaskedWordHeading
              text="Quiet results from teams who stopped babysitting their CRM."
              as="h2"
              className="section-heading mt-3.5 text-[var(--ink)]"
            />
          </div>
          <KineticText
            delay={0.14}
            y={10}
            className="font-data text-[12px] text-[var(--ink-soft)]"
          >
            <p>MEASURED AT DAY 90 · VERIFIED IN CRM</p>
          </KineticText>
        </div>

        <div ref={casesRef} className="mt-8">
          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {CASE_STUDIES.map((study, idx) => (
              <KineticCard
                key={study.company}
                liftY={-6}
                className="flex flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--line-strong)]"
              >
                <div>
                  {/* Bespoke 16:9 Risograph Editorial Illustration Header */}
                  <figure className="border-b border-[var(--line)] bg-[var(--paper-hero)]">
                    <ParallaxPrintPlate
                      aspectClass="aspect-[16/9]"
                      parallaxPx={10}
                      delay={idx * 0.05}
                    >
                      <PrintImage
                        src={study.imageSrc}
                        alt={study.imageAlt}
                        sizes="(max-width: 768px) 100vw, 450px"
                        fallbackLabel={study.company}
                      />
                    </ParallaxPrintPlate>
                  </figure>

                  {/* Company + CRM Pill Header Row */}
                  <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--paper-hero)] px-5 py-2.5">
                    <span className="font-data text-[12px] font-medium tracking-[0.06em] uppercase text-[var(--ink)]">
                      {study.company}
                    </span>
                    <span className="font-data rounded-full border border-[rgba(31,61,43,0.12)] bg-[var(--surface-tint)] px-3 py-0.5 text-[11px] font-medium text-[var(--ink)] transition-colors duration-200 group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--paper-hero)]">
                      {study.crm}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <CountUpStat study={study} active={casesInView} />
                    <div className="font-data mt-1.5 text-[12px] uppercase tracking-[0.05em] text-[var(--ink-mid)]">
                      {study.metricLabel}
                    </div>
                    <p className="mt-3 text-[14px] leading-[22px] text-[var(--ink-soft)]">
                      {study.summary}
                    </p>
                  </div>
                </div>
              </KineticCard>
            ))}
          </StaggerGroup>
        </div>
      </RevealSection>

      <HalftoneDivider />
    </>
  );
}

