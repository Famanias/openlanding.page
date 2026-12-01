'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  X,
  ShieldCheck,
  Terminal,
  Check,
  CreditCard,
  FileSpreadsheet,
  GitPullRequest,
  Activity,
  Headphones,
  Users,
  Lock,
} from 'lucide-react';
import {
  PLAYBOOKS,
  PlaybookCategory,
  PlaybookItem,
  filterPlaybooks,
} from '../lib/workflow-engine';
import { EASE_PRECISION, SPRING_TACTILE } from './MotionPrimitives';

interface PlaybooksSectionProps {
  onClonePlaybook: (playbook: PlaybookItem) => void;
}

const CATEGORIES: PlaybookCategory[] = [
  'All',
  'Engineering',
  'Finance',
  'Operations',
];

function PlaybookVisualStage({ id }: { id: string }) {
  switch (id) {
    case 'ar-followup':
      return (
        <div
          className="relative h-48 p-4 overflow-hidden flex items-center justify-center border-b border-[#EAEFF8]"
          style={{
            background:
              'radial-gradient(circle at 20% 15%, rgba(212,224,255,0.85) 0%, rgba(242,245,255,0.65) 45%, rgba(255,255,255,0.9) 75%), radial-gradient(circle at 88% 92%, rgba(252,228,212,0.88) 0%, rgba(255,255,255,0) 68%), #F8FAFF',
          }}
        >
          {/* Floating Ledger + Split-Term Micro Cards */}
          <div className="relative w-full max-w-[280px]">
            <div className="rounded-xl bg-white/95 backdrop-blur-md border border-[#E3E7F5] p-3 shadow-[0_12px_30px_-10px_rgba(79,70,229,0.16)]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#606575]">
                <span className="inline-flex items-center gap-1.5 text-[#11131A] font-medium">
                  <CreditCard className="w-3 h-3 text-[#4F46E5]" />
                  inv_4921 · Acme EU
                </span>
                <span className="text-[#4F46E5] font-medium">$18,400</span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                <div className="rounded-lg bg-[#F5F7FF] border border-[#DCE3FD] px-2 py-1.5">
                  <div className="font-mono text-[9px] text-[#606575]">Split 1/2</div>
                  <div className="font-mono text-[11px] font-semibold text-[#11131A] tabular-nums">
                    $9,200
                  </div>
                </div>
                <div className="rounded-lg bg-[#F9FAFD] border border-[#EAEDF6] px-2 py-1.5">
                  <div className="font-mono text-[9px] text-[#606575]">Net-30</div>
                  <div className="font-mono text-[11px] font-semibold text-[#11131A] tabular-nums">
                    $9,200
                  </div>
                </div>
              </div>
            </div>
            {/* Floating Bottom Gate Receipt */}
            <div className="mt-2 ml-6 rounded-lg bg-white/92 border border-[#DCE2F7] px-2.5 py-1.5 shadow-[0_8px_20px_-8px_rgba(17,19,26,0.09)] flex items-center justify-between text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#11131A]">
                <span className="h-4 w-4 rounded-md bg-gradient-to-b from-[#6366F1] to-[#4F46E5] inline-flex items-center justify-center text-white">
                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                </span>
                Controller signed
              </span>
              <span className="font-mono text-[9px] text-[#4F46E5]">-11d DSO</span>
            </div>
          </div>
        </div>
      );

    case 'vendor-invoice-matching':
      return (
        <div
          className="relative h-48 p-4 overflow-hidden flex items-center justify-center border-b border-[#EAEFF8]"
          style={{
            background:
              'radial-gradient(circle at 82% 18%, rgba(212,224,255,0.88) 0%, rgba(242,245,255,0.6) 46%, rgba(255,255,255,0.92) 76%), radial-gradient(circle at 14% 90%, rgba(252,228,212,0.85) 0%, rgba(255,255,255,0) 68%), #F8FAFF',
          }}
        >
          <div className="w-full max-w-[280px] rounded-xl bg-white/95 backdrop-blur-md border border-[#E3E7F5] p-3 shadow-[0_12px_30px_-10px_rgba(79,70,229,0.15)]">
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F2F8] text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#11131A]">
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#4F46E5]" />
                3-Way PO Reconciliation
              </span>
              <span className="font-mono text-[10px] text-[#4F46E5] font-medium tabular-nums">
                99.2%
              </span>
            </div>
            <div className="mt-2 space-y-1.5 font-mono text-[10px]">
              <div className="flex items-center justify-between rounded-md bg-[#F8FAFE] px-2 py-1">
                <span className="text-[#4C5266]">PO-8821 · Cloud GPU</span>
                <span className="inline-flex items-center gap-1 text-[#4F46E5]">
                  <Check className="w-2.5 h-2.5" /> 0.0%
                </span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-[#F8FAFE] px-2 py-1">
                <span className="text-[#4C5266]">PO-8822 · Storage</span>
                <span className="inline-flex items-center gap-1 text-[#4F46E5]">
                  <Check className="w-2.5 h-2.5" /> 0.0%
                </span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-[#FFF7F2] border border-[#F6D6C2] px-2 py-1">
                <span className="text-[#11131A]">PO-8829 · Freight</span>
                <span className="text-[#606575]">+2.4% gate</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'pr-security-auditor':
      return (
        <div
          className="relative h-48 p-4 overflow-hidden flex items-center justify-center border-b border-[#EAEFF8]"
          style={{
            background:
              'radial-gradient(circle at 25% 20%, rgba(214,225,255,0.9) 0%, rgba(242,245,255,0.6) 45%, rgba(255,255,255,0.92) 78%), radial-gradient(circle at 86% 88%, rgba(252,228,212,0.82) 0%, rgba(255,255,255,0) 68%), #F8FAFF',
          }}
        >
          <div className="w-full max-w-[285px] rounded-xl bg-white/95 backdrop-blur-md border border-[#E3E7F5] p-3 shadow-[0_12px_30px_-10px_rgba(79,70,229,0.16)]">
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F2F8] text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[#11131A]">
                <GitPullRequest className="w-3.5 h-3.5 text-[#4F46E5]" />
                PR #1408 · db/queries.ts
              </span>
              <span className="font-mono text-[9px] text-[#4F46E5]">18s</span>
            </div>
            <div className="mt-2 rounded-lg bg-[#F7F9FE] border border-[#E8ECF7] p-2 font-mono text-[9.5px] leading-relaxed">
              <div className="text-[#606575] line-through opacity-70">
                WHERE org_id = $&#123;req.org&#125;
              </div>
              <div className="text-[#3730A3] font-medium mt-0.5">
                + WHERE org_id = $1{' '}
                <span className="text-[#606575]">{'-- parameterized'}</span>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between text-[9.5px] font-mono text-[#606575]">
              <span className="inline-flex items-center gap-1 text-[#11131A]">
                <Lock className="w-2.5 h-2.5 text-[#4F46E5]" />
                read:pull_request
              </span>
              <span className="text-[#4F46E5]">Patch staged</span>
            </div>
          </div>
        </div>
      );

    case 'incident-triage-rollback':
      return (
        <div
          className="relative h-48 p-4 overflow-hidden flex items-center justify-center border-b border-[#EAEFF8]"
          style={{
            background:
              'radial-gradient(circle at 75% 18%, rgba(214,225,255,0.88) 0%, rgba(242,245,255,0.58) 48%, rgba(255,255,255,0.92) 78%), radial-gradient(circle at 18% 92%, rgba(252,228,212,0.88) 0%, rgba(255,255,255,0) 68%), #F8FAFF',
          }}
        >
          <div className="w-full max-w-[285px] rounded-xl bg-white/95 backdrop-blur-md border border-[#E3E7F5] p-3 shadow-[0_12px_30px_-10px_rgba(79,70,229,0.16)]">
            <div className="flex items-center justify-between text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#11131A]">
                <Activity className="w-3.5 h-3.5 text-[#4F46E5]" />
                Sev-1 Trace &amp; Revert
              </span>
              <span className="font-mono text-[9.5px] text-[#4F46E5]">-46% MTTR</span>
            </div>
            {/* Crisp SVG Latency/Error Sparkline */}
            <div className="mt-2 rounded-lg bg-[#F8FAFE] border border-[#EAEDF6] px-2 pt-2 pb-1">
              <svg viewBox="0 0 220 46" className="w-full h-11" aria-hidden="true">
                <defs>
                  <linearGradient id="incidentFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0 36 L35 34 L68 35 L95 10 L118 14 L145 33 L185 35 L220 34 L220 46 L0 46 Z"
                  fill="url(#incidentFill)"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.25, ease: EASE_PRECISION }}
                />
                <motion.path
                  d="M0 36 L35 34 L68 35 L95 10 L118 14 L145 33 L185 35 L220 34"
                  fill="none"
                  stroke="#4F46E5"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: EASE_PRECISION }}
                />
                <motion.circle
                  cx="95"
                  cy="10"
                  r="3"
                  fill="#4F46E5"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: 0.48, ease: EASE_PRECISION }}
                />
                <motion.circle
                  cx="145"
                  cy="33"
                  r="3"
                  fill="#FFFFFF"
                  stroke="#4F46E5"
                  strokeWidth="1.8"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: 0.65, ease: EASE_PRECISION }}
                />
              </svg>
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[9.5px] text-[#606575]">
              <span>sha: 8f21a → revert PR</span>
              <span className="text-[#11131A] font-medium">Awaiting on-call</span>
            </div>
          </div>
        </div>
      );

    case 'vip-ticket-escalation':
      return (
        <div
          className="relative h-48 p-4 overflow-hidden flex items-center justify-center border-b border-[#EAEFF8]"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(214,225,255,0.88) 0%, rgba(242,245,255,0.6) 46%, rgba(255,255,255,0.92) 78%), radial-gradient(circle at 86% 90%, rgba(252,228,212,0.88) 0%, rgba(255,255,255,0) 68%), #F8FAFF',
          }}
        >
          <div className="w-full max-w-[280px] space-y-2">
            <div className="rounded-xl bg-white/95 backdrop-blur-md border border-[#E3E7F5] p-3 shadow-[0_12px_30px_-10px_rgba(79,70,229,0.16)]">
              <div className="flex items-center justify-between text-[10px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#11131A]">
                  <Headphones className="w-3.5 h-3.5 text-[#4F46E5]" />
                  ZD-7712 · Enterprise SLA
                </span>
                <span className="font-mono text-[9.5px] text-[#4F46E5] tabular-nums">
                  24s draft
                </span>
              </div>
              <p className="mt-1.5 text-[10.5px] text-[#606575] leading-snug">
                Matched 429 webhook spike to OAuth token rotation; linked LIN-4821.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/92 border border-[#E3E7F5] px-2.5 py-1.5 font-mono text-[9.5px] text-[#11131A] shadow-xs">
                PII Redacted · 100%
              </div>
              <div className="rounded-lg bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-1.5 font-mono text-[9.5px] text-[#3730A3] text-center font-medium">
                Ready in #vip-ops
              </div>
            </div>
          </div>
        </div>
      );

    default:
      // crm-enrichment
      return (
        <div
          className="relative h-48 p-4 overflow-hidden flex items-center justify-center border-b border-[#EAEFF8]"
          style={{
            background:
              'radial-gradient(circle at 80% 18%, rgba(214,225,255,0.88) 0%, rgba(242,245,255,0.6) 46%, rgba(255,255,255,0.92) 78%), radial-gradient(circle at 18% 92%, rgba(252,228,212,0.86) 0%, rgba(255,255,255,0) 68%), #F8FAFF',
          }}
        >
          <div className="w-full max-w-[280px] rounded-xl bg-white/95 backdrop-blur-md border border-[#E3E7F5] p-3 shadow-[0_12px_30px_-10px_rgba(79,70,229,0.16)]">
            <div className="flex items-center justify-between pb-2 border-b border-[#F0F2F8] text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#11131A]">
                <Users className="w-3.5 h-3.5 text-[#4F46E5]" />
                Canonical Account Dedup
              </span>
              <span className="font-mono text-[9.5px] text-[#4F46E5]">0 dupes</span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="space-y-1 font-mono text-[9px] text-[#606575]">
                <div className="rounded bg-[#F6F8FD] border border-[#E6EAF5] px-2 py-0.5">
                  eu.northstar.io
                </div>
                <div className="rounded bg-[#F6F8FD] border border-[#E6EAF5] px-2 py-0.5">
                  northstar.com
                </div>
              </div>
              <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true">
                <motion.path
                  d="M2 5 C12 5 12 12 24 12"
                  stroke="#A5B4FC"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, ease: EASE_PRECISION }}
                />
                <motion.path
                  d="M2 19 C12 19 12 12 24 12"
                  stroke="#A5B4FC"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: EASE_PRECISION }}
                />
                <motion.circle
                  cx="24"
                  cy="12"
                  r="2.5"
                  fill="#4F46E5"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: 0.45, ease: EASE_PRECISION }}
                />
              </svg>
              <div className="rounded-lg bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-2 text-right">
                <div className="text-[10px] font-semibold text-[#11131A]">Northstar HQ</div>
                <div className="font-mono text-[9px] text-[#4F46E5]">EMEA · Tier 1</div>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

export default function PlaybooksSection({
  onClonePlaybook,
}: PlaybooksSectionProps) {
  const [category, setCategory] = useState<PlaybookCategory>('All');
  const [selectedPlaybook, setSelectedPlaybook] = useState<PlaybookItem | null>(
    null
  );

  const visiblePlaybooks = filterPlaybooks(PLAYBOOKS, category);

  useEffect(() => {
    if (!selectedPlaybook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPlaybook(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPlaybook]);

  return (
    <section id="playbooks" className="bg-white py-24 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Flex Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono font-medium text-[#4F46E5] tracking-[0.02em]">
              Production Playbooks
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
              <span className="block text-[#11131A]">Start from audited</span>
              <span className="block text-[#606575]">production workflows.</span>
            </h2>
          </div>

          {/* Filter Tabs with layoutId */}
          <div
            role="tablist"
            aria-label="Filter playbooks by team"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#F4F6FB] border border-[#E6E9F2] self-start md:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`relative px-4 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                    active
                      ? 'text-[#11131A]'
                      : 'text-[#606575] hover:text-[#11131A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="playbook-filter"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white border border-[#E5E8F2] shadow-[0_2px_10px_rgba(17,19,26,0.05)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Frosted Card Grid with Rich Backlit Micro-UI Stages */}
        <motion.div
          layout
          className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visiblePlaybooks.map((playbook) => (
              <motion.article
                key={playbook.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.25,
                  ease: EASE_PRECISION,
                  y: SPRING_TACTILE,
                }}
                className="group rounded-3xl bg-white border border-[#E5E8F2] shadow-[0_10px_32px_-12px_rgba(17,19,26,0.05)] hover:border-[#C7D2FE] hover:shadow-[0_18px_40px_-14px_rgba(79,70,229,0.16)] transition-[border-color,box-shadow] flex flex-col overflow-hidden"
              >
                {/* Bespoke Luminous Backlit Visual Stage */}
                <PlaybookVisualStage id={playbook.id} />

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#606575]">
                    <span>{playbook.category}</span>
                    <span>{playbook.tools.join(' · ')}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#11131A] leading-snug">
                    {playbook.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#606575] leading-relaxed flex-1">
                    {playbook.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#F0F2F8] flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-[#11131A] tabular-nums">
                      {playbook.metric}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPlaybook(playbook)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] hover:text-[#3730A3] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded px-1 py-1"
                    >
                      <span>Inspect Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Playbook Blueprint Modal */}
      <AnimatePresence>
        {selectedPlaybook && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blueprint-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlaybook(null)}
              className="fixed inset-0 bg-[#11131A]/35 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_PRECISION }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-[#E5E8F2] shadow-[0_28px_70px_-20px_rgba(17,19,26,0.22)]"
            >
              {/* Modal Header */}
              <div
                className="p-6 sm:p-7 border-b border-[#EAEDF6] flex items-start justify-between gap-4"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(224,231,255,0.45) 0%, rgba(255,255,255,0.95) 60%, rgba(253,236,226,0.55) 100%)',
                }}
              >
                <div>
                  <p className="font-mono text-xs text-[#4F46E5]">
                    {selectedPlaybook.category} Blueprint ·{' '}
                    {selectedPlaybook.slaTarget}
                  </p>
                  <h3
                    id="blueprint-modal-title"
                    className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-[#11131A]"
                  >
                    {selectedPlaybook.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#606575]">
                    {selectedPlaybook.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPlaybook(null)}
                  aria-label="Close blueprint modal"
                  className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white border border-[#E5E8F2] text-[#606575] hover:text-[#11131A] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-7 space-y-6">
                {/* Trigger */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#11131A]">
                    <Terminal className="w-3.5 h-3.5 text-[#4F46E5]" />
                    <span>Event Trigger</span>
                  </div>
                  <div className="mt-2 rounded-xl bg-[#F9FAFD] border border-[#E6E9F2] px-4 py-2.5 font-mono text-xs text-[#11131A]">
                    {selectedPlaybook.trigger}
                  </div>
                </div>

                {/* Ordered Agent Steps */}
                <div>
                  <h4 className="text-xs font-semibold text-[#11131A]">
                    Ordered Execution Graph
                  </h4>
                  <ol className="mt-3 space-y-3">
                    {selectedPlaybook.steps.map((step, idx) => (
                      <li
                        key={step.title}
                        className="rounded-xl border border-[#E6E9F2] bg-white p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#11131A]">
                            <span className="font-mono text-xs text-[#4F46E5] mr-2">
                              0{idx + 1}
                            </span>
                            {step.title}
                          </span>
                          <span className="font-mono text-[11px] text-[#606575]">
                            {step.tool}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#606575] leading-relaxed">
                          {step.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Guardrails */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#11131A]">
                    <ShieldCheck className="w-4 h-4 text-[#4F46E5]" />
                    <span>Enforced Guardrails</span>
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {selectedPlaybook.guardrails.map((rule) => (
                      <li
                        key={rule}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4C5266]"
                      >
                        <Check className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 sm:px-7 py-4 bg-[#F9FAFD] border-t border-[#E6E9F2] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#606575]">
                  Outcome: {selectedPlaybook.metric}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPlaybook(null)}
                    className="rounded-full px-4 py-2 text-xs font-medium text-[#606575] hover:text-[#11131A] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedPlaybook;
                      setSelectedPlaybook(null);
                      onClonePlaybook(target);
                    }}
                    className="rounded-full px-5 py-2.5 text-xs font-medium text-white cursor-pointer bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)] hover:brightness-105 transition-all whitespace-nowrap"
                  >
                    Clone Blueprint to Workspace
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
