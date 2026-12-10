'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Activity, CheckCircle2, ChevronDown, Film, ShieldCheck } from 'lucide-react';
import {
  DNS_RECORDS,
  GOOGLE_FLOW_MEDIA,
  ISP_LEDGER_ROWS,
  WARMUP_PHASES,
  type WarmupPhase,
} from '../lib/flyleaf-data';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  SectionCurtain,
} from './EditorialMotion';
import { DemoMediaPlayer } from './ScenicMedia';

export function DeliverabilitySection() {
  const [phase, setPhase] = useState<WarmupPhase>('steady');
  const [viewMode, setViewMode] = useState<'curve' | 'demo'>('curve');
  const [dnsExpanded, setDnsExpanded] = useState(false);
  const [selectedIspId, setSelectedIspId] = useState<string>('google');

  const phaseData = WARMUP_PHASES[phase];
  const demoClip = GOOGLE_FLOW_MEDIA.deliverabilityDemo;

  return (
    <section
      id="deliverability"
      className="bg-white py-18 sm:py-22 border-y border-[#E4E9E5] scroll-mt-20"
    >
      <SectionCurtain className="max-w-[1160px] mx-auto px-6">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#5F736B] uppercase">
              02 · Deliverability &amp; Warm-Up
            </p>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[42px] leading-[1.1] tracking-[-0.02em] font-normal text-[#15362B] text-balance">
              Engineered for the
              <em className="italic font-normal text-[#5F736B] block">
                primary inbox, not Promotions.
              </em>
            </h2>
          </div>

          <button
            type="button"
            aria-expanded={dnsExpanded}
            onClick={() => setDnsExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2.5 self-start md:self-end rounded-full border border-[#DCE4DF] bg-[#FBFBF8] hover:bg-[#EEF3F0] px-4 py-2.5 font-mono text-[12px] text-[#15362B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40"
          >
            <ShieldCheck className="w-4 h-4 text-[#15362B]" aria-hidden="true" />
            <span>SPF · DKIM · DMARC Verified</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#5F736B] transition-transform duration-200 ${
                dnsExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </motion.div>

        {/* Expandable DNS Inspector Drawer */}
        <AnimatePresence>
          {dnsExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-2xl border border-[#DCE4DF] bg-[#FBFBF8] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E4E9E5]">
                  <span className="text-[13.5px] font-medium text-[#15362B]">
                    DNS Inspector · mail.flyleaf.app
                  </span>
                  <span className="font-mono text-[11px] text-[#5F736B]">
                    ARC · MTA-STS active
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {DNS_RECORDS.map((rec) => (
                    <div
                      key={rec.type}
                      className="rounded-xl border border-[#DCE4DF] bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[12px] font-medium text-[#15362B]">
                          {rec.type}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4C6158]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#15362B]" aria-hidden="true" />
                          {rec.status}
                        </span>
                      </div>
                      <p className="mt-2 font-mono text-[11px] text-[#5F736B]">
                        {rec.host}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] text-[#15362B] bg-[#F4F6F3] rounded-md px-2.5 py-2 break-all leading-relaxed">
                        {rec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2-Column Telemetry Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Columns: Automated Warm-Up Curve OR Visual Demo Clip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 rounded-2xl border border-[#DCE4DF] bg-[#FBFBF8] p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-[16px] font-medium text-[#15362B]">
                  Domain Warm-Up Curve
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#5F736B]">
                  {phaseData.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                {/* Live Telemetry vs Watch Demo Toggle */}
                <div
                  role="tablist"
                  aria-label="Deliverability stage mode"
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE4DF] p-1"
                >
                  {(
                    [
                      { id: 'curve', label: 'Live', Icon: Activity },
                      { id: 'demo', label: 'Demo', Icon: Film },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const isSelected = viewMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setViewMode(id)}
                        className={`relative inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'text-[#FBFBF8]'
                            : 'text-[#4C6158] hover:text-[#15362B]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="deliverability-view"
                            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                            className="absolute inset-0 rounded-full bg-[#15362B]"
                          />
                        )}
                        <Icon className="relative z-10 w-3 h-3" aria-hidden="true" />
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>

                {viewMode === 'curve' && (
                  <div
                    role="tablist"
                    aria-label="Warm-up stage"
                    className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE4DF] p-1"
                  >
                    {(['ramp', 'steady'] as const).map((id) => {
                      const isSelected = phase === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setPhase(id)}
                          className={`relative px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'text-[#FBFBF8]'
                              : 'text-[#4C6158] hover:text-[#15362B]'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="warmup-phase"
                              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                              className="absolute inset-0 rounded-full bg-[#15362B]"
                            />
                          )}
                          <span className="relative z-10">
                            {WARMUP_PHASES[id].label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {viewMode === 'demo' ? (
                <motion.div
                  key="demo-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  <DemoMediaPlayer
                    videoSrc={demoClip.videoSrc}
                    posterSrc={demoClip.posterSrc}
                    alt={demoClip.alt}
                    caption={demoClip.caption}
                    durationLabel={demoClip.durationLabel}
                    mood={demoClip.mood}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="curve-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="flex flex-col justify-between gap-5"
                >
                  {/* Tabular Telemetry Readouts */}
                  <div className="grid grid-cols-3 gap-4 border-y border-[#E4E9E5] py-4">
                    <div>
                      <p className="font-mono text-[11px] text-[#5F736B]">
                        Daily Safe Volume
                      </p>
                      <p className="mt-1 font-mono text-[20px] sm:text-[22px] font-medium text-[#15362B]">
                        <AnimatedCounter value={phaseData.dailySafeVolume} />
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-[#5F736B]">
                        Bounce Rate
                      </p>
                      <p className="mt-1 font-mono text-[20px] sm:text-[22px] font-medium text-[#15362B]">
                        <AnimatedCounter value={phaseData.bounceRate} />
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-[#5F736B]">
                        Spam Complaints
                      </p>
                      <p className="mt-1 font-mono text-[20px] sm:text-[22px] font-medium text-[#15362B]">
                        <AnimatedCounter value={phaseData.spamComplaints} />
                      </p>
                    </div>
                  </div>

                  {/* Animated SVG Pine Volume & Reputation Curve */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#5F736B] mb-2">
                      <span className="inline-flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-[2px] bg-[#15362B] inline-block" />
                          Volume
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-[2px] border-t border-dashed border-[#5F736B] inline-block" />
                          Reputation ({phaseData.reputationScore})
                        </span>
                      </span>
                      <span className="tabular-nums text-[#15362B] font-medium">
                        {phaseData.highlightPoint.value}
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 520 192"
                      fill="none"
                      className="w-full h-[180px]"
                      role="img"
                      aria-label={`Automated domain warm-up curve for ${phaseData.label}`}
                    >
                      <defs>
                        <linearGradient id="warmup-area-fill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#15362B" stopOpacity="0.16" />
                          <stop offset="100%" stopColor="#15362B" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {[32, 78, 124, 172].map((y) => (
                        <line
                          key={y}
                          x1="20"
                          y1={y}
                          x2="500"
                          y2={y}
                          stroke="#E4E9E5"
                          strokeWidth="1"
                        />
                      ))}

                      <motion.path
                        key={`area-${phase}`}
                        d={phaseData.volumeArea}
                        fill="url(#warmup-area-fill)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.45 }}
                      />

                      <motion.path
                        key={`rep-${phase}`}
                        d={phaseData.reputationPath}
                        stroke="#5F736B"
                        strokeWidth="1.4"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                      />

                      <motion.path
                        key={`vol-${phase}`}
                        d={phaseData.volumePath}
                        stroke="#15362B"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                      />

                      <motion.circle
                        key={`dot-${phase}`}
                        cx={phaseData.highlightPoint.x}
                        cy={phaseData.highlightPoint.y}
                        r="4.5"
                        fill="#15362B"
                        stroke="#FBFBF8"
                        strokeWidth="2"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.6 }}
                      />

                      {phaseData.xLabels.map((label, idx) => {
                        const x = 20 + (idx * 480) / (phaseData.xLabels.length - 1);
                        return (
                          <text
                            key={label}
                            x={x}
                            y="188"
                            textAnchor={
                              idx === 0
                                ? 'start'
                                : idx === phaseData.xLabels.length - 1
                                  ? 'end'
                                  : 'middle'
                            }
                            className="fill-[#5F736B] text-[10.5px] font-mono"
                          >
                            {label}
                          </text>
                        );
                      })}
                    </svg>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right 5 Columns: ISP Placement Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 rounded-2xl border border-[#DCE4DF] bg-white p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[#EAEFEA]">
                <h3 className="text-[16px] font-medium text-[#15362B]">
                  ISP Placement Ledger
                </h3>
                <span className="font-mono text-[11px] text-[#5F736B]">
                  30-day audit
                </span>
              </div>

              <div className="divide-y divide-[#EAEFEA]">
                {ISP_LEDGER_ROWS.map((row, index) => {
                  const isSelected = row.id === selectedIspId;
                  return (
                    <div key={row.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isSelected}
                        onClick={() => setSelectedIspId(row.id)}
                        className="w-full text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40 rounded-md"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[14px] font-medium text-[#15362B] group-hover:text-[#1E4A3B] transition-colors">
                            {row.provider}
                          </span>
                          <span className="font-mono text-[13.5px] font-medium text-[#15362B]">
                            <AnimatedCounter value={`${row.placementPct.toFixed(1)}%`} />
                          </span>
                        </div>

                        <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#EEF3F0] overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: row.placementPct / 100 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.75,
                              delay: 0.08 * index,
                              ease: EDITORIAL_EASE,
                            }}
                            style={{ transformOrigin: 'left center' }}
                            className="h-full w-full rounded-full bg-[#15362B]"
                          />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2.5 pt-2 border-t border-dashed border-[#EAEFEA] flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[11px] text-[#5F736B]">
                              <span>{row.primaryRate} · {row.promotionsRate}</span>
                              <span>{row.avgLatency}</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </SectionCurtain>
    </section>
  );
}
