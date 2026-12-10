'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock } from 'lucide-react';
import {
  GOOGLE_FLOW_MEDIA,
  HERO_SCENARIOS,
  type HeroScenarioId,
} from '../lib/flyleaf-data';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  EditorialTiltCard,
  MagneticButton,
} from './EditorialMotion';
import { ScenicMediaBackdrop } from './ScenicMedia';

interface HeroSectionProps {
  onOpenTrial: () => void;
}

export function HeroSection({ onOpenTrial }: HeroSectionProps) {
  const [activeId, setActiveId] = useState<HeroScenarioId>('trial-day-3');
  const prefersReducedMotion = useReducedMotion();
  const scenario =
    HERO_SCENARIOS.find((item) => item.id === activeId) ?? HERO_SCENARIOS[0];

  return (
    <section className="relative bg-[#FBFBF8] overflow-x-clip">
      {/* Ambient Scenic Misty Pine Canopy Backdrop */}
      <ScenicMediaBackdrop
        videoSrc={GOOGLE_FLOW_MEDIA.heroBackdrop.videoSrc}
        posterSrc={GOOGLE_FLOW_MEDIA.heroBackdrop.posterSrc}
        mood="hero-morning"
      />

      {/* Upper Centered Copy Stack */}
      <div className="relative z-10 pt-10 sm:pt-12 pb-7 sm:pb-8 max-w-3xl mx-auto text-center px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center rounded-full border border-[#DCE4DF] bg-white/88 backdrop-blur-sm px-3 sm:px-4 py-1.5 font-mono text-[9.5px] sm:text-[11px] tracking-[0.05em] sm:tracking-[0.08em] text-[#4C6158] whitespace-nowrap"
        >
          LIFECYCLE AUTOMATION · 99.4% PRIMARY INBOX
        </motion.div>

        <h1 className="mt-4 sm:mt-5 font-serif text-[38px] sm:text-[56px] lg:text-[64px] font-normal tracking-[-0.025em] leading-[1.06] text-[#15362B] text-balance">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="block"
            >
              Lifecycle email built
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
              className="block"
            >
              to{' '}
              <em className="italic font-normal text-[#5F736B]">
                keep every customer.
              </em>
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EDITORIAL_EASE }}
          className="mt-3.5 sm:mt-4 text-[15px] sm:text-[16.5px] leading-[1.55] text-[#3B4E46] max-w-[480px] mx-auto"
        >
          Behavioral journeys and automated warm-up built for the primary inbox.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: EDITORIAL_EASE }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton strength={4}>
            <button
              type="button"
              onClick={onOpenTrial}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#15362B] hover:bg-[#1E4A3B] text-[#FBFBF8] text-[14px] font-medium px-6 py-2.5 sm:py-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_24px_-10px_rgba(21,54,43,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15362B]"
            >
              <span>Start Free Trial</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </MagneticButton>

          <MagneticButton strength={3}>
            <a
              href="#deliverability"
              className="inline-flex items-center justify-center rounded-full border border-[#DCE4DF] bg-white hover:bg-[#F4F6F3] text-[#15362B] text-[14px] font-medium px-6 py-2.5 sm:py-3 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15362B]"
            >
              Inspect Deliverability
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Lower Panoramic Sage-Mist Stage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.38, ease: EDITORIAL_EASE }}
        className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 pb-14 sm:pb-18"
      >
        <div className="sage-dot-grid-frosted relative rounded-2xl border border-[#D5E1DB]/90 backdrop-blur-md px-5 pt-4 pb-7 sm:px-9 sm:pt-5 sm:pb-9 overflow-hidden shadow-[0_24px_60px_-24px_rgba(21,54,43,0.18)]">
          {/* Subtle Scenario Switcher tucked at top-center */}
          <div className="flex justify-center mb-5 sm:mb-6 relative z-10">
            <div
              role="tablist"
              aria-label="Lifecycle journey scenarios"
              className="inline-flex items-center gap-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#D5E1DB] p-1 shadow-[0_2px_10px_-4px_rgba(21,54,43,0.08)]"
            >
              {HERO_SCENARIOS.map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(item.id)}
                    className={`relative px-3 sm:px-3.5 py-1.5 rounded-full text-[11.5px] sm:text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40 ${
                      isSelected
                        ? 'text-[#FBFBF8]'
                        : 'text-[#4C6158] hover:text-[#15362B]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-scenario"
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-full bg-[#15362B]"
                      />
                    )}
                    <span className="relative z-10">{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle incoming left-edge flow line + animated signal packet */}
          <svg
            viewBox="0 0 88 28"
            fill="none"
            aria-hidden="true"
            className="hidden xl:block absolute left-0 top-[56%] -translate-y-1/2 w-[78px] h-7 pointer-events-none"
          >
            <motion.path
              key={`in-${scenario.id}`}
              d="M 0 11 C 28 11, 52 16, 80 15"
              stroke="#688176"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            />
            <path
              d="M 76 11.5 L 81.5 15 L 76 18.5"
              stroke="#688176"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {!prefersReducedMotion && (
              <circle r="2.8" fill="#15362B" opacity="0.88">
                <animateMotion
                  dur="3.2s"
                  repeatCount="indefinite"
                  path="M 0 11 C 28 11, 52 16, 80 15"
                />
              </circle>
            )}
          </svg>

          {/* 3 Horizontal Connected Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_64px_minmax(0,1.08fr)_64px_minmax(0,1.1fr)] items-center gap-4 lg:gap-0 xl:pl-11"
            >
              {/* 1. Left Trigger Card */}
              <div className="bg-white rounded-xl border border-[#DCE4DF] p-5 shadow-[0_12px_28px_-14px_rgba(21,54,43,0.12)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-14px_rgba(21,54,43,0.16)]">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-md bg-[#EEF3F0] border border-[#DCE4DF] inline-flex items-center justify-center shrink-0"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F6B60]" />
                  </span>
                  <h2 className="text-[14.5px] font-medium text-[#15362B] tracking-[-0.01em] truncate">
                    {scenario.triggerTitle}
                  </h2>
                </div>
                <p className="mt-2 font-mono text-[12px] text-[#5F736B]">
                  {scenario.timestamp}
                </p>
                <div className="my-3.5 h-px bg-[#EAEFEA]" />
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-[#4A5E56] font-medium">Audience</span>
                  <span className="font-mono font-medium text-[#15362B]">
                    <AnimatedCounter value={scenario.audience} />
                  </span>
                </div>
              </div>

              {/* Animated Connector 1 -> 2 with traveling signal packet */}
              <div className="hidden lg:flex items-center justify-center px-1" aria-hidden="true">
                <svg viewBox="0 0 64 26" fill="none" className="w-full h-6 overflow-visible">
                  <motion.path
                    d="M 1 15 C 20 15, 40 11, 58 12"
                    stroke="#688176"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
                  />
                  <motion.path
                    d="M 54 8.5 L 59.5 12 L 54 15.5"
                    stroke="#688176"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: 0.45 }}
                  />
                  {!prefersReducedMotion && (
                    <g>
                      <circle r="4.5" fill="#15362B" opacity="0.16">
                        <animateMotion
                          dur="2.8s"
                          begin="0.6s"
                          repeatCount="indefinite"
                          path="M 1 15 C 20 15, 40 11, 58 12"
                        />
                      </circle>
                      <circle r="2.4" fill="#15362B">
                        <animateMotion
                          dur="2.8s"
                          begin="0.6s"
                          repeatCount="indefinite"
                          path="M 1 15 C 20 15, 40 11, 58 12"
                        />
                      </circle>
                    </g>
                  )}
                </svg>
              </div>

              {/* 2. Center Focal Email Preview Card with subtle 3D tilt */}
              <EditorialTiltCard maxTilt={2.2} className="rounded-xl">
                <div className="bg-white rounded-xl border border-[#DCE4DF] p-5 sm:p-6 shadow-[0_22px_44px_-16px_rgba(21,54,43,0.16)]">
                  <h3 className="font-serif text-[25px] sm:text-[27px] leading-[1.15] tracking-[-0.02em] font-normal text-[#15362B]">
                    {scenario.emailTitle}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.58] text-[#43554D]">
                    {scenario.emailBody}
                  </p>
                  <div className="mt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE9E2] px-3 py-1.5 text-[11.5px] font-medium text-[#15362B]">
                      <Clock className="w-3.5 h-3.5 text-[#15362B]" aria-hidden="true" />
                      <span>{scenario.smartSendLabel}</span>
                    </span>
                  </div>
                </div>
              </EditorialTiltCard>

              {/* Animated Connector 2 -> 3 with traveling signal packet */}
              <div className="hidden lg:flex items-center justify-center px-1" aria-hidden="true">
                <svg viewBox="0 0 64 26" fill="none" className="w-full h-6 overflow-visible">
                  <motion.path
                    d="M 1 11 C 22 11, 40 15, 58 14"
                    stroke="#688176"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
                  />
                  <motion.path
                    d="M 54 10.5 L 59.5 14 L 54 17.5"
                    stroke="#688176"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: 0.52 }}
                  />
                  {!prefersReducedMotion && (
                    <g>
                      <circle r="4.5" fill="#15362B" opacity="0.16">
                        <animateMotion
                          dur="2.8s"
                          begin="1.6s"
                          repeatCount="indefinite"
                          path="M 1 11 C 22 11, 40 15, 58 14"
                        />
                      </circle>
                      <circle r="2.4" fill="#15362B">
                        <animateMotion
                          dur="2.8s"
                          begin="1.6s"
                          repeatCount="indefinite"
                          path="M 1 11 C 22 11, 40 15, 58 14"
                        />
                      </circle>
                    </g>
                  )}
                </svg>
              </div>

              {/* 3. Right Live Deliverability & Retention Card */}
              <div className="bg-white rounded-xl border border-[#DCE4DF] p-5 shadow-[0_12px_28px_-14px_rgba(21,54,43,0.12)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-14px_rgba(21,54,43,0.16)]">
                <p className="text-[14px] font-medium text-[#15362B] tracking-[-0.01em]">
                  Live Deliverability &amp; Retention
                </p>
                <div className="my-3 h-px bg-[#EAEFEA]" />

                <div className="grid grid-cols-[1.15fr_0.85fr_1fr] divide-x divide-[#EAEFEA]">
                  <div className="pr-2">
                    <div className="font-sans text-[17px] font-semibold text-[#15362B] leading-tight">
                      <AnimatedCounter value={scenario.inboxPlacement} />
                    </div>
                    <div className="mt-1 text-[10px] leading-tight text-[#5F736B] whitespace-nowrap">
                      Inbox Placement
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="font-sans text-[17px] font-semibold text-[#15362B] leading-tight">
                      <AnimatedCounter value={scenario.openRate} />
                    </div>
                    <div className="mt-1 text-[10px] leading-tight text-[#5F736B] whitespace-nowrap">
                      Open Rate
                    </div>
                  </div>
                  <div className="pl-2">
                    <div className="font-sans text-[17px] font-semibold text-[#15362B] leading-tight">
                      <AnimatedCounter value={scenario.retentionDelta} />
                    </div>
                    <div className="mt-1 text-[10px] leading-tight text-[#5F736B] whitespace-nowrap">
                      {scenario.retentionLabel}
                    </div>
                  </div>
                </div>

                {/* Animated Sparkline */}
                <div className="mt-4 pt-1">
                  <svg
                    viewBox="0 0 240 54"
                    fill="none"
                    className="w-full h-[52px]"
                    role="img"
                    aria-label={`Retention trend for ${scenario.tabLabel}`}
                  >
                    <defs>
                      <linearGradient id={`spark-${scenario.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#15362B" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#15362B" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d={scenario.sparklineArea}
                      fill={`url(#spark-${scenario.id})`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.55, delay: 0.15 }}
                    />
                    <motion.path
                      d={scenario.sparklinePath}
                      stroke="#395A4E"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
