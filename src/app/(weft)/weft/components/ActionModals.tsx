'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  Check,
  ArrowRight,
  GitBranch,
  ShieldCheck,
  UserCheck,
  Terminal,
} from 'lucide-react';
import WeftLogo from './WeftLogo';
import {
  USE_CASE_OPTIONS,
  UseCaseOption,
  validateWorkspaceSubmission,
  validateEmail,
  PlaybookItem,
} from '../lib/workflow-engine';

export interface ModalIntent {
  mode: 'start' | 'demo' | 'signin';
  planName?: string;
  clonedPlaybook?: PlaybookItem;
}

interface WorkspaceModalProps {
  intent: ModalIntent | null;
  onClose: () => void;
}

const EASE_PRECISION: [number, number, number, number] = [0.22, 1, 0.36, 1];

function getDefaultUseCase(intent: ModalIntent): UseCaseOption {
  if (intent.clonedPlaybook) {
    if (intent.clonedPlaybook.category === 'Finance') return 'Finance Ops';
    if (intent.clonedPlaybook.category === 'Engineering') {
      return 'Engineering Automation';
    }
    return 'Customer Operations';
  }
  return 'Engineering Automation';
}

export function WorkspaceModal({ intent, onClose }: WorkspaceModalProps) {
  useEffect(() => {
    if (!intent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [intent, onClose]);

  const modalKey = intent
    ? `${intent.mode}-${intent.planName ?? ''}-${intent.clonedPlaybook?.id ?? ''}`
    : 'closed';

  return (
    <AnimatePresence>
      {intent && (
        <WorkspaceModalInner
          key={modalKey}
          intent={intent}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function WorkspaceModalInner({
  intent,
  onClose,
}: {
  intent: ModalIntent;
  onClose: () => void;
}) {
  const [useCase, setUseCase] = useState<UseCaseOption>(() =>
    getDefaultUseCase(intent)
  );
  const [workEmail, setWorkEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (intent.mode === 'signin') {
      const check = validateEmail(workEmail);
      if (!check.valid) {
        setError(check.error ?? 'Please enter a valid work email.');
        return;
      }
      setError(null);
      setSubmitted(true);
      return;
    }

    const check = validateWorkspaceSubmission({ email: workEmail, useCase });
    if (!check.valid) {
      setError(check.error ?? 'Please complete the required fields.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="workspace-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#11131A]/35 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE_PRECISION }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white/95 backdrop-blur-md border border-[#E5E8F2] shadow-[0_28px_70px_-20px_rgba(17,19,26,0.22)] overflow-hidden"
          >
            {/* Header */}
            <div
              className="px-6 py-5 border-b border-[#EAEDF6] flex items-center justify-between gap-4"
              style={{
                background:
                  'linear-gradient(125deg, rgba(224,231,255,0.45) 0%, rgba(255,255,255,0.95) 55%, rgba(253,236,226,0.55) 100%)',
              }}
            >
              <WeftLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white border border-[#E5E8F2] text-[#606575] hover:text-[#11131A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              {submitted ? (
                <div className="py-4 text-center">
                  <div className="mx-auto inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)]">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3
                    id="workspace-modal-title"
                    className="mt-4 text-xl font-semibold tracking-[-0.025em] text-[#11131A]"
                  >
                    {intent.mode === 'signin'
                      ? 'Magic sign-in link dispatched'
                      : intent.mode === 'demo'
                      ? 'Architecture review scheduled'
                      : 'Workspace provisioned'}
                  </h3>
                  <p className="mt-2 text-sm text-[#606575] leading-relaxed">
                    {intent.mode === 'signin' ? (
                      <>
                        We sent a single-use SSO link to{' '}
                        <span className="font-mono text-[#11131A]">
                          {workEmail.trim()}
                        </span>
                        .
                      </>
                    ) : (
                      <>
                        Confirmation sent to{' '}
                        <span className="font-mono text-[#11131A]">
                          {workEmail.trim()}
                        </span>{' '}
                        for{' '}
                        <span className="font-medium text-[#11131A]">
                          {useCase}
                        </span>
                        {intent.clonedPlaybook
                          ? ` with the ${intent.clonedPlaybook.title} blueprint pre-loaded.`
                          : '.'}
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 rounded-full px-6 py-2.5 text-sm font-medium text-white cursor-pointer bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)] hover:brightness-105 transition-all"
                  >
                    Return to weft
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <p className="font-mono text-[11px] text-[#4F46E5]">
                    {intent.clonedPlaybook
                      ? `Clone Blueprint · ${intent.clonedPlaybook.title}`
                      : intent.planName
                      ? `${intent.planName} Plan`
                      : intent.mode === 'demo'
                      ? '30-Minute Solutions Engineering Call'
                      : intent.mode === 'signin'
                      ? 'Workspace Access'
                      : 'Instant Sandbox Provisioning'}
                  </p>
                  <h3
                    id="workspace-modal-title"
                    className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-[#11131A]"
                  >
                    {intent.mode === 'signin'
                      ? 'Sign in to weft'
                      : intent.mode === 'demo'
                      ? 'Book an Architecture Review'
                      : 'Start building with weft'}
                  </h3>
                  <p className="mt-2 text-sm text-[#606575]">
                    {intent.mode === 'signin'
                      ? 'Enter your work email to receive a passwordless sign-in link.'
                      : 'Configure your deterministic workflow runtime with typed connectors and approval gates.'}
                  </p>

                  {intent.mode !== 'signin' && (
                    <fieldset className="mt-6">
                      <legend className="text-xs font-semibold text-[#11131A]">
                        Primary Use Case
                      </legend>
                      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                        {USE_CASE_OPTIONS.map((option) => {
                          const active = option === useCase;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setUseCase(option)}
                              aria-pressed={active}
                              className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-medium border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#11131A] shadow-[0_4px_12px_-4px_rgba(79,70,229,0.18)]'
                                  : 'bg-[#F9FAFD] border-[#E6E9F2] text-[#606575] hover:border-[#CFD5E6] hover:text-[#11131A]'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  )}

                  <div className="mt-5">
                    <label
                      htmlFor="workspace-work-email"
                      className="block text-xs font-semibold text-[#11131A]"
                    >
                      Work Email
                    </label>
                    <input
                      id="workspace-work-email"
                      type="email"
                      autoComplete="email"
                      value={workEmail}
                      onChange={(e) => {
                        setWorkEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="alex@company.com"
                      className="mt-2 w-full rounded-xl bg-[#F9FAFD] border border-[#E5E8F2] px-4 py-2.5 text-sm text-[#11131A] placeholder:text-[#8E94A8] focus:outline-none focus:border-[#6366F1] focus:bg-white transition-colors"
                    />
                    {error && (
                      <p
                        role="alert"
                        className="mt-2 font-mono text-xs text-[#4F46E5]"
                      >
                        {error}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-sm font-medium text-white cursor-pointer bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)] hover:brightness-105 active:scale-[0.99] transition-all"
                  >
                    <span>
                      {intent.mode === 'signin'
                        ? 'Send Sign-In Link'
                        : intent.mode === 'demo'
                        ? 'Request Architecture Review'
                        : 'Create Workspace'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
  );
}

interface WalkthroughModalProps {
  open: boolean;
  onClose: () => void;
  onStartBuilding: () => void;
}

const WALKTHROUGH_CHAPTERS = [
  {
    step: '01',
    duration: '0:00 – 0:28',
    title: 'Define Typed State-Machine Graphs',
    icon: GitBranch,
    detail:
      'Declare triggers, read-only lookup tools, and Zod output schemas in TypeScript. Every node transition is deterministic and version-controlled.',
    snippet: `export const invoiceAgent = weft.workflow({
  trigger: stripe.on('invoice.overdue'),
  steps: [queryLedger, draftSplitPlan, approveAndDispatch],
  maxSteps: 6,
});`,
  },
  {
    step: '02',
    duration: '0:28 – 0:58',
    title: 'Enforce Scoped Permissions & Idempotency',
    icon: ShieldCheck,
    detail:
      'Each node mints an ephemeral credential restricted strictly to its declared scope and attaches an idempotency lock so retries never duplicate writes.',
    snippet: `await step.tool('stripe.createSchedule', {
  scope: 'write:invoice_schedule',
  idempotencyKey: \`idem_\${ctx.invoiceId}_v1\`,
  schema: SplitTermProposalSchema,
});`,
  },
  {
    step: '03',
    duration: '0:58 – 1:30',
    title: 'Pause for Human Sign-Off & Audit Replay',
    icon: UserCheck,
    detail:
      'Hibernate runs cleanly until an authorized reviewer approves the exact write diff in Slack or the Web Inbox. Replay failed steps with zero re-execution of prior nodes.',
    snippet: `const decision = await step.approvalGate({
  channel: '#finance-approvals',
  approverRole: 'AR Controller',
  payloadDiff: proposal,
}); // Logs cryptographic Audit #WF-8841`,
  },
];

export function WalkthroughModal({
  open,
  onClose,
  onStartBuilding,
}: WalkthroughModalProps) {
  const [chapterIdx, setChapterIdx] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const chapter = WALKTHROUGH_CHAPTERS[chapterIdx];
  const Icon = chapter.icon;

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="walkthrough-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#11131A]/35 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE_PRECISION }}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-white border border-[#E5E8F2] shadow-[0_28px_70px_-20px_rgba(17,19,26,0.22)] overflow-hidden"
          >
            <div
              className="px-6 py-5 border-b border-[#EAEDF6] flex items-center justify-between gap-4"
              style={{
                background:
                  'linear-gradient(125deg, rgba(224,231,255,0.5) 0%, rgba(255,255,255,0.95) 55%, rgba(253,236,226,0.6) 100%)',
              }}
            >
              <div>
                <p className="font-mono text-[11px] text-[#4F46E5]">
                  90-Second Interactive Architecture Tour
                </p>
                <h3
                  id="walkthrough-modal-title"
                  className="mt-1 text-lg font-semibold text-[#11131A]"
                >
                  How weft executes deterministic agents
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close walkthrough modal"
                className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white border border-[#E5E8F2] text-[#606575] hover:text-[#11131A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              {/* Chapter Switcher */}
              <div className="grid sm:grid-cols-3 gap-2.5">
                {WALKTHROUGH_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.step}
                    type="button"
                    onClick={() => setChapterIdx(idx)}
                    className={`rounded-xl p-3 text-left border transition-all cursor-pointer ${
                      idx === chapterIdx
                        ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#11131A]'
                        : 'bg-[#F9FAFD] border-[#E6E9F2] text-[#606575] hover:text-[#11131A]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#4F46E5] font-medium">
                        {ch.step}
                      </span>
                      <span>{ch.duration}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold line-clamp-1">
                      {ch.title}
                    </p>
                  </button>
                ))}
              </div>

              {/* Active Chapter Detail */}
              <div className="mt-6 rounded-2xl bg-[#F9FAFD] border border-[#E6E9F2] p-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.38)]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-[#11131A]">
                      {chapter.title}
                    </h4>
                    <p className="font-mono text-[11px] text-[#606575]">
                      Chapter {chapter.step} · {chapter.duration}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm text-[#606575] leading-relaxed">
                  {chapter.detail}
                </p>

                <div className="mt-4 rounded-xl bg-white border border-[#E5E8F2] p-4 overflow-x-auto">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#606575] mb-2">
                    <Terminal className="w-3.5 h-3.5 text-[#4F46E5]" />
                    <span>workflow.ts</span>
                  </div>
                  <pre className="font-mono text-xs text-[#11131A] leading-relaxed">
                    <code>{chapter.snippet}</code>
                  </pre>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setChapterIdx((prev) =>
                      prev < WALKTHROUGH_CHAPTERS.length - 1 ? prev + 1 : 0
                    )
                  }
                  className="rounded-full px-4 py-2 text-xs font-medium text-[#11131A] bg-white border border-[#E5E8F2] hover:bg-[#F9FAFD] cursor-pointer"
                >
                  {chapterIdx < WALKTHROUGH_CHAPTERS.length - 1
                    ? 'Next Chapter →'
                    : 'Replay from Chapter 01'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartBuilding();
                  }}
                  className="rounded-full px-5 py-2.5 text-xs font-medium text-white cursor-pointer bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)] hover:brightness-105 transition-all"
                >
                  Start Building Free
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
