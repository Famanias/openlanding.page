'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Clock, Film, GitBranch, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import {
  GOOGLE_FLOW_MEDIA,
  INITIAL_SUPPRESSION_GATES,
  JOURNEY_CAPABILITIES,
  TIMEZONE_WINDOWS,
  type JourneyCapabilityId,
} from '../lib/flyleaf-data';
import {
  calculateSuppressedContacts,
  evaluateBranchRule,
  type BranchSignals,
} from '../lib/flyleaf-logic';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  EditorialPhoto,
  SectionCurtain,
} from './EditorialMotion';
import { DemoMediaPlayer } from './ScenicMedia';

export function JourneyOrchestrator() {
  const [activeCapability, setActiveCapability] =
    useState<JourneyCapabilityId>('branching');
  const [stageMode, setStageMode] = useState<'interactive' | 'demo'>('interactive');

  const [signals, setSignals] = useState<BranchSignals>({
    workspaceCreated: true,
    invitedTeam: false,
    connectedData: false,
  });

  const [tzWindow, setTzWindow] = useState<'morning' | 'midday' | 'afternoon'>('morning');

  const [gates, setGates] = useState(
    INITIAL_SUPPRESSION_GATES.map((g) => ({
      ...g,
      enabled: g.defaultEnabled,
    })),
  );

  const branchResult = evaluateBranchRule(signals);
  const activeTimezoneData = TIMEZONE_WINDOWS[tzWindow];
  const totalProtected = calculateSuppressedContacts(gates);
  const demoClip = GOOGLE_FLOW_MEDIA.behavioralDemo;

  const toggleGate = (id: string) => {
    setGates((prev) =>
      prev.map((gate) =>
        gate.id === id ? { ...gate, enabled: !gate.enabled } : gate,
      ),
    );
  };

  return (
    <section id="journeys" className="bg-[#FBFBF8] py-18 sm:py-22 scroll-mt-20">
      <SectionCurtain className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Columns: Distilled Copy & Capability Selector */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#5F736B] uppercase">
              01 · Behavioral Engine
            </p>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[42px] leading-[1.1] tracking-[-0.02em] font-normal text-[#15362B] text-balance">
              Send on intent,{' '}
              <em className="italic font-normal text-[#5F736B] block">
                never on a blast schedule.
              </em>
            </h2>
            <p className="mt-3.5 text-[15px] leading-[1.55] text-[#43554D]">
              Let live customer behavior decide when a note sends or quietly pauses.
            </p>

            {/* 3-item interactive capability selector */}
            <div
              role="tablist"
              aria-label="Behavioral engine capabilities"
              className="mt-7 border-t border-[#E4E9E5] divide-y divide-[#E4E9E5]"
            >
              {JOURNEY_CAPABILITIES.map((cap) => {
                const isSelected = cap.id === activeCapability;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveCapability(cap.id);
                      setStageMode('interactive');
                    }}
                    className="relative w-full text-left py-4.5 pl-5 pr-2 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#15362B]/40"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="journey-rail"
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="absolute left-0 top-3 bottom-3 w-[2.5px] rounded-full bg-[#15362B]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-[15.5px] font-medium tracking-[-0.01em] transition-colors ${
                          isSelected
                            ? 'text-[#15362B]'
                            : 'text-[#4A5E56] group-hover:text-[#15362B]'
                        }`}
                      >
                        {cap.title}
                      </span>
                      <span className="font-mono text-[11px] text-[#5F736B] whitespace-nowrap">
                        {cap.tag}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[13px] leading-[1.5] transition-colors ${
                        isSelected ? 'text-[#3B4E46]' : 'text-[#6A7D75]'
                      }`}
                    >
                      {cap.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right 7 Columns: Interactive Simulator or Product Demo Clip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <div className="sage-soft-grid rounded-2xl border border-[#DCE4DF] p-5 sm:p-7 min-h-[440px] flex flex-col justify-between gap-5">
              {/* Stage Mode Switcher: Interactive vs Watch Demo */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#D5E1DB]">
                <span className="font-mono text-[11px] text-[#4C6158] uppercase tracking-[0.08em]">
                  {stageMode === 'demo' ? 'Workflow Demo Clip' : 'Live Simulator'}
                </span>

                <div
                  role="tablist"
                  aria-label="Behavioral stage view mode"
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE4DF] p-1"
                >
                  {(
                    [
                      { id: 'interactive', label: 'Interactive', Icon: SlidersHorizontal },
                      { id: 'demo', label: 'Watch Demo', Icon: Film },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const isSelected = stageMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setStageMode(id)}
                        className={`relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40 ${
                          isSelected
                            ? 'text-[#FBFBF8]'
                            : 'text-[#4C6158] hover:text-[#15362B]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="journey-view-mode"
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
              </div>

              <AnimatePresence mode="wait">
                {stageMode === 'demo' ? (
                  <motion.div
                    key="demo"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="flex-1 flex flex-col justify-center"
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
                ) : activeCapability === 'branching' ? (
                  <motion.div
                    key="branching"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#15362B]">
                        <GitBranch className="w-4 h-4 text-[#15362B]" aria-hidden="true" />
                        <span>Condition Evaluator</span>
                      </div>
                      <span className="font-mono text-[11px] text-[#5F736B]">
                        Toggle signals
                      </span>
                    </div>

                    <div className="bg-white rounded-xl border border-[#DCE4DF] p-4">
                      <code className="block font-mono text-[12.5px] sm:text-[13px] text-[#15362B] bg-[#F4F6F3] border border-[#E4E9E5] rounded-lg px-3.5 py-2.5 overflow-x-auto">
                        If {branchResult.expression}
                      </code>

                      <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {(
                          [
                            { key: 'workspaceCreated', label: 'workspace_created' },
                            { key: 'invitedTeam', label: 'invited_team' },
                            { key: 'connectedData', label: 'connected_data' },
                          ] as const
                        ).map((item) => {
                          const enabled = signals[item.key];
                          return (
                            <button
                              key={item.key}
                              type="button"
                              aria-pressed={enabled}
                              disabled={item.key === 'workspaceCreated'}
                              onClick={() =>
                                setSignals((prev) => ({
                                  ...prev,
                                  [item.key]: !prev[item.key],
                                }))
                              }
                              className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left font-mono text-[11.5px] transition-colors ${
                                item.key === 'workspaceCreated'
                                  ? 'bg-[#EEF3F0] border-[#DCE4DF] text-[#15362B] cursor-default'
                                  : enabled
                                    ? 'bg-[#15362B] border-[#15362B] text-[#FBFBF8] cursor-pointer'
                                    : 'bg-white border-[#DCE4DF] text-[#4C6158] hover:border-[#9EB2A8] cursor-pointer'
                              }`}
                            >
                              <span className="truncate">{item.label}</span>
                              <span className="shrink-0 text-[10px] opacity-85">
                                {enabled ? 'true' : 'false'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div
                        className={`rounded-xl border p-4 transition-all ${
                          branchResult.outcome !== 'suppress_upgraded_ready'
                            ? 'bg-white border-[#15362B] shadow-[0_10px_24px_-12px_rgba(21,54,43,0.16)]'
                            : 'bg-white/60 border-[#DCE4DF] opacity-65'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#5F736B]">
                          <span>DISPATCH BRANCH</span>
                          {branchResult.outcome !== 'suppress_upgraded_ready' && (
                            <span className="text-[#15362B] font-medium">Active</span>
                          )}
                        </div>
                        <div className="mt-2.5 flex items-start gap-3">
                          <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-[#DCE4DF] shrink-0">
                            <EditorialPhoto
                              src="/templates/flyleaf/aistudio/demo_behavioral_flow_poster_f62a0922.jpg"
                              alt="Frosted glass workflow cards linked by fine brass rods"
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          </div>
                          <p className="font-serif text-[18px] leading-snug text-[#15362B]">
                            {branchResult.outcome === 'send_activation_guide'
                              ? 'Send 2-minute sync walkthrough'
                              : 'Send quiet teammate nudge'}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`rounded-xl border p-4 transition-all ${
                          branchResult.outcome === 'suppress_upgraded_ready'
                            ? 'bg-[#15362B] border-[#15362B] text-[#FBFBF8] shadow-[0_12px_28px_-12px_rgba(21,54,43,0.3)]'
                            : 'bg-white/60 border-[#DCE4DF] text-[#15362B] opacity-70'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono opacity-80">
                          <span>QUIET EXIT</span>
                          {branchResult.outcome === 'suppress_upgraded_ready' && (
                            <span className="font-medium">Active</span>
                          )}
                        </div>
                        <p className="mt-2 font-serif text-[19px] leading-snug">
                          Suppress onboarding follow-up
                        </p>
                        <p className="mt-1 text-[12px] leading-relaxed opacity-85">
                          Already activated — route directly to monthly digest.
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#D5E1DB] flex items-center justify-between text-[11.5px] font-mono text-[#4C6158]">
                      <span>Matched: {branchResult.label}</span>
                      <span className="tabular-nums">38ms</span>
                    </div>
                  </motion.div>
                ) : activeCapability === 'timezone' ? (
                  <motion.div
                    key="timezone"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#15362B]">
                        <Clock className="w-4 h-4 text-[#15362B]" aria-hidden="true" />
                        <span>Local Batch Queue</span>
                      </div>

                      <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE4DF] p-1">
                        {(['morning', 'midday', 'afternoon'] as const).map((win) => (
                          <button
                            key={win}
                            type="button"
                            onClick={() => setTzWindow(win)}
                            className={`px-3 py-1 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              tzWindow === win
                                ? 'bg-[#15362B] text-[#FBFBF8]'
                                : 'text-[#4C6158] hover:text-[#15362B]'
                            }`}
                          >
                            {TIMEZONE_WINDOWS[win].label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#DCE4DF] p-5 space-y-4">
                      <div className="flex items-baseline justify-between border-b border-[#EAEFEA] pb-3">
                        <p className="text-[13.5px] font-medium text-[#15362B]">
                          Held until {activeTimezoneData.window}
                        </p>
                        <span className="font-mono text-[12px] font-medium text-[#15362B] tabular-nums">
                          {activeTimezoneData.avgOpen}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {activeTimezoneData.batches.map((batch) => (
                          <div key={batch.region} className="space-y-1.5">
                            <div className="flex items-center justify-between text-[12.5px]">
                              <span className="font-medium text-[#15362B]">
                                {batch.region}{' '}
                                <span className="font-mono text-[11px] text-[#5F736B] font-normal">
                                  ({batch.zone})
                                </span>
                              </span>
                              <span className="font-mono text-[11.5px] text-[#4C6158] tabular-nums">
                                {batch.contacts.toLocaleString()} · {batch.openLift}
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[#EEF3F0] overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${batch.sharePct}%` }}
                                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                                className="h-full rounded-full bg-[#15362B]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="suppression"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#15362B]">
                        <ShieldCheck className="w-4 h-4 text-[#15362B]" aria-hidden="true" />
                        <span>Suppression Gates</span>
                      </div>
                      <span className="font-mono text-[12px] font-medium text-[#15362B] tabular-nums">
                        <AnimatedCounter value={`${totalProtected} protected today`} />
                      </span>
                    </div>

                    <div className="bg-white rounded-xl border border-[#DCE4DF] divide-y divide-[#EAEFEA]">
                      {gates.map((gate) => (
                        <div
                          key={gate.id}
                          className="p-3.5 flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-medium text-[#15362B]">
                              {gate.rule}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-[#5F736B]">
                              {gate.source} ·{' '}
                              <span className="tabular-nums">
                                {gate.protectedContacts} paused
                              </span>
                            </p>
                          </div>

                          <button
                            type="button"
                            role="switch"
                            aria-checked={gate.enabled}
                            aria-label={`Toggle suppression gate: ${gate.rule}`}
                            onClick={() => toggleGate(gate.id)}
                            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40 ${
                              gate.enabled ? 'bg-[#15362B]' : 'bg-[#D5E1DB]'
                            }`}
                          >
                            <span
                              className={`inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white shadow-sm transition-transform ${
                                gate.enabled ? 'translate-x-5.5' : 'translate-x-1'
                              }`}
                            >
                              {gate.enabled && (
                                <Check className="w-2.5 h-2.5 text-[#15362B]" aria-hidden="true" />
                              )}
                            </span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </SectionCurtain>
    </section>
  );
}
