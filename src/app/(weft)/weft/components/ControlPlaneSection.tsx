'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Check,
  GitFork,
  Shield,
  UserCheck,
  SlidersHorizontal,
  ArrowRight,
  Lock,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import { EASE_PRECISION } from './MotionPrimitives';

type ControlTabId = 'routing' | 'guardrails' | 'approvals';

const TABS: { id: ControlTabId; label: string }[] = [
  { id: 'routing', label: 'Model Routing' },
  { id: 'guardrails', label: 'Guardrails' },
  { id: 'approvals', label: 'Human Approvals' },
];

export default function ControlPlaneSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ControlTabId>('routing');
  const [routingMode, setRoutingMode] = useState<'standard' | 'ambiguous'>(
    'standard'
  );
  const [strictSchema, setStrictSchema] = useState<boolean>(true);
  const [approvalDecision, setApprovalDecision] = useState<
    'pending' | 'approved' | 'revision'
  >('pending');

  return (
    <section id="control-plane" className="bg-white py-20 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: EASE_PRECISION }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#11131A]">
              Every step typed, gated,
            </span>
            <span className="block text-[#606575]">and observable.</span>
          </h2>
        </motion.div>

        {/* Segmented Tab Bar */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Control Plane capabilities"
            className="inline-flex flex-wrap justify-center items-center gap-1 p-1 rounded-full bg-[#F4F6FB] border border-[#E6E9F2]"
          >
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                    isActive
                      ? 'text-[#11131A]'
                      : 'text-[#606575] hover:text-[#11131A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="control-tab"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white border border-[#E5E8F2] shadow-[0_3px_10px_rgba(17,19,26,0.06)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-Surface Backlit Stage */}
        <div className="mt-8 relative overflow-hidden rounded-2xl p-6 sm:p-10 border border-[#E6EAF6] bg-white shadow-[0_20px_56px_-24px_rgba(79,70,229,0.12)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: [-16, 20, -16], y: [-10, 14, -10] }
              }
              transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-24 -left-24 w-[480px] h-[400px] rounded-full blur-[80px] opacity-75"
              style={{
                background:
                  'radial-gradient(circle, rgba(216,226,255,0.85) 0%, rgba(240,244,255,0.45) 48%, rgba(255,255,255,0) 76%)',
              }}
            />
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: [18, -18, 18], y: [12, -12, 12] }
              }
              transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-24 -right-20 w-[460px] h-[380px] rounded-full blur-[80px] opacity-80"
              style={{
                background:
                  'radial-gradient(circle, rgba(252,228,212,0.85) 0%, rgba(253,236,226,0.35) 52%, rgba(255,255,255,0) 78%)',
              }}
            />
          </div>

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              {activeTab === 'routing' && (
                <motion.div
                  key="routing"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: EASE_PRECISION }}
                  className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  <div className="lg:col-span-5 min-w-0">
                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_8px_18px_-6px_rgba(79,70,229,0.45)]">
                      <GitFork className="w-5 h-5" />
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#11131A]">
                      Tiered routing without token bloat.
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#606575] leading-relaxed max-w-[38ch]">
                      Run routine steps on 38ms small models; escalate to
                      frontier only below 0.92 confidence.
                    </p>
                  </div>

                  <div className="lg:col-span-7 min-w-0">
                    <div className="rounded-xl bg-white/95 border border-[#E5E8F2] p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EEF0F7]">
                        <div>
                          <p className="text-xs font-semibold text-[#11131A]">
                            Adaptive Router
                          </p>
                          <p className="font-mono text-[11px] text-[#606575] mt-0.5">
                            threshold &lt; 0.92 → frontier
                          </p>
                        </div>
                        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F4F6FB] border border-[#E6E9F2]">
                          <button
                            type="button"
                            onClick={() => setRoutingMode('standard')}
                            className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              routingMode === 'standard'
                                ? 'bg-white text-[#11131A] shadow-xs'
                                : 'text-[#606575] hover:text-[#11131A]'
                            }`}
                          >
                            Routine Event
                          </button>
                          <button
                            type="button"
                            onClick={() => setRoutingMode('ambiguous')}
                            className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              routingMode === 'ambiguous'
                                ? 'bg-white text-[#11131A] shadow-xs'
                                : 'text-[#606575] hover:text-[#11131A]'
                            }`}
                          >
                            Edge Case
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 space-y-3">
                        <div
                          className={`rounded-xl p-4 border transition-colors ${
                            routingMode === 'standard'
                              ? 'bg-[#F5F7FF] border-[#C7D2FE]'
                              : 'bg-[#F9FAFD] border-[#EAEDF6]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#11131A]">
                              weft-router-small
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#4F46E5] font-medium">
                              84% · 38ms · $0.0002
                            </span>
                          </div>
                          <div className="mt-2.5 h-2 rounded-full bg-[#E6E9F2] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, amount: 0.3 }}
                              transition={{ duration: 0.65, ease: EASE_PRECISION }}
                              className="h-full w-[84%] origin-left rounded-full bg-gradient-to-r from-[#6366F1] to-[#4F46E5]"
                            />
                          </div>
                          <p className="mt-2 font-mono text-[11px] text-[#606575]">
                            {routingMode === 'standard'
                              ? 'Confidence 0.98 · resolved locally'
                              : 'Confidence 0.74 · escalating'}
                          </p>
                        </div>

                        <div
                          className={`rounded-xl p-4 border transition-colors ${
                            routingMode === 'ambiguous'
                              ? 'bg-[#FFF7F2] border-[#F6D6C2]'
                              : 'bg-[#F9FAFD] border-[#EAEDF6]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#11131A]">
                              deep-policy-model
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#606575] font-medium">
                              16% · 610ms · $0.0084
                            </span>
                          </div>
                          <div className="mt-2.5 h-2 rounded-full bg-[#E6E9F2] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, amount: 0.3 }}
                              transition={{
                                duration: 0.55,
                                delay: 0.12,
                                ease: EASE_PRECISION,
                              }}
                              className="h-full w-[16%] origin-left rounded-full bg-[#606575]"
                            />
                          </div>
                          <p className="mt-2 font-mono text-[11px] text-[#606575]">
                            {routingMode === 'ambiguous'
                              ? 'Active · conflict resolved & verified'
                              : 'Standby · low-confidence fallback'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'guardrails' && (
                <motion.div
                  key="guardrails"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: EASE_PRECISION }}
                  className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  <div className="lg:col-span-5 min-w-0">
                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_8px_18px_-6px_rgba(79,70,229,0.45)]">
                      <Shield className="w-5 h-5" />
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#11131A]">
                      Hard contracts before tools execute.
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#606575] leading-relaxed max-w-[38ch]">
                      Validate payloads against Zod schemas, cap step budgets,
                      and lock writes with idempotency keys.
                    </p>
                  </div>

                  <div className="lg:col-span-7 min-w-0">
                    <div className="rounded-xl bg-white/95 border border-[#E5E8F2] p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EEF0F7]">
                        <div className="flex items-center gap-2">
                          <SlidersHorizontal className="w-4 h-4 text-[#4F46E5]" />
                          <span className="text-xs font-semibold text-[#11131A]">
                            Schema &amp; Budget Gate
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStrictSchema((prev) => !prev)}
                          className="font-mono text-[11px] px-3 py-1 rounded-full border border-[#D4DAFC] bg-[#EEF2FF] text-[#3730A3] hover:bg-[#E0E7FF] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {strictSchema ? 'Strict Lock' : 'Dry-Run Audit'}
                        </button>
                      </div>

                      <div className="mt-4 grid sm:grid-cols-2 gap-3">
                        <div className="rounded-xl bg-[#F9FAFD] border border-[#EAEDF6] p-3.5">
                          <span className="font-mono text-[11px] text-[#606575]">
                            Step Budget
                          </span>
                          <div className="mt-1 flex items-baseline justify-between">
                            <span className="font-mono text-lg font-semibold tabular-nums text-[#11131A]">
                              6 / 10
                            </span>
                            <span className="font-mono text-[11px] text-[#4F46E5]">
                              4 left
                            </span>
                          </div>
                          <div className="mt-2 h-1.5 rounded-full bg-[#E6E9F2] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.55, ease: EASE_PRECISION }}
                              className="h-full w-[60%] origin-left rounded-full bg-[#4F46E5]"
                            />
                          </div>
                        </div>

                        <div className="rounded-xl bg-[#F9FAFD] border border-[#EAEDF6] p-3.5">
                          <span className="font-mono text-[11px] text-[#606575]">
                            Idempotency Lock
                          </span>
                          <div className="mt-1 flex items-center justify-between">
                            <span className="font-mono text-sm font-semibold text-[#11131A]">
                              idem_91f2a
                            </span>
                            <Lock className="w-3.5 h-3.5 text-[#4F46E5]" />
                          </div>
                          <p className="mt-2 font-mono text-[11px] text-[#606575]">
                            TTL 24h · deduped
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 rounded-xl bg-[#F9FAFD] border border-[#EAEDF6] p-3.5 font-mono text-[11px] space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[#11131A]">
                          <span className="truncate">
                            z.object(&#123; invoiceId, installments &#125;)
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#4F46E5] shrink-0">
                            <Check className="w-3.5 h-3.5" />
                            {strictSchema ? 'Verified' : 'Logged'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[#606575]">
                          <span>tool.scope === &quot;write:schedule&quot;</span>
                          <span className="text-[#11131A]">scoped</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'approvals' && (
                <motion.div
                  key="approvals"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: EASE_PRECISION }}
                  className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  <div className="lg:col-span-5 min-w-0">
                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_8px_18px_-6px_rgba(79,70,229,0.45)]">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#11131A]">
                      Pause cleanly for human sign-off.
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#606575] leading-relaxed max-w-[38ch]">
                      Hibernate runs at zero compute burn until a reviewer
                      approves the exact write diff in Slack or web.
                    </p>
                  </div>

                  <div className="lg:col-span-7 min-w-0">
                    <div className="rounded-xl bg-white/95 border border-[#E5E8F2] p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#EEF0F7]">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-[#4F46E5]" />
                          <span className="text-xs font-semibold text-[#11131A]">
                            #finance-approvals · weft-bot
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#606575]">
                          Gate #GT-409
                        </span>
                      </div>

                      <div className="mt-4">
                        <p className="text-sm font-semibold text-[#11131A]">
                          Approve split schedule for Acme EU?
                        </p>

                        <div className="mt-3 rounded-xl bg-[#F9FAFD] border border-[#EAEDF6] p-3.5 font-mono text-[11px] space-y-1.5">
                          <div className="flex justify-between gap-4">
                            <span className="text-[#606575]">invoice</span>
                            <span className="text-[#11131A]">
                              inv_4921 ($18,400)
                            </span>
                          </div>
                          <div className="flex justify-between gap-4">
                            <span className="text-[#606575]">terms</span>
                            <span className="text-[#4F46E5]">
                              2 × $9,200 (Net-15 / Net-30)
                            </span>
                          </div>
                          <div className="flex justify-between gap-4">
                            <span className="text-[#606575]">scope</span>
                            <span className="text-[#11131A]">
                              stripe.schedule + email.send
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          {approvalDecision === 'pending' ? (
                            <div className="flex flex-wrap items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => setApprovalDecision('approved')}
                                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-white cursor-pointer bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_8px_18px_-6px_rgba(79,70,229,0.48)] hover:brightness-105 transition-all whitespace-nowrap"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Approve</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setApprovalDecision('revision')}
                                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#11131A] bg-white border border-[#E5E8F2] hover:bg-[#F9FAFD] transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <span>Revise</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#606575]" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex flex-wrap items-center justify-between w-full gap-3">
                              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#3730A3] bg-[#EEF2FF] border border-[#C7D2FE] rounded-full px-3.5 py-1.5">
                                <Check className="w-3.5 h-3.5 text-[#4F46E5]" />
                                {approvalDecision === 'approved'
                                  ? 'Approved · Write dispatched'
                                  : 'Returned to draft node'}
                              </span>
                              <button
                                type="button"
                                onClick={() => setApprovalDecision('pending')}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#606575] hover:text-[#11131A] cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Reset</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
