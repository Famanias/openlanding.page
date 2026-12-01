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
import { EASE_PRECISION } from './MotionPrimitives';

export interface ModalIntent {
  mode: 'start' | 'demo' | 'signin';
  planName?: string;
  clonedPlaybook?: PlaybookItem;
}

interface WorkspaceModalProps {
  intent: ModalIntent | null;
  onClose: () => void;
}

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

  const contextTag = intent.clonedPlaybook
    ? `Blueprint · ${intent.clonedPlaybook.title}`
    : intent.planName
    ? `${intent.planName} Plan`
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (intent.mode === 'signin') {
      const check = validateEmail(workEmail);
      if (!check.valid) {
        setError(check.error ?? 'Enter a valid work email.');
        return;
      }
      setError(null);
      setSubmitted(true);
      return;
    }

    const check = validateWorkspaceSubmission({ email: workEmail, useCase });
    if (!check.valid) {
      setError(check.error ?? 'Complete all required fields.');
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
        className="relative z-10 w-full max-w-lg rounded-2xl bg-white border border-[#E5E8F2] shadow-[0_28px_70px_-20px_rgba(17,19,26,0.22)] overflow-hidden"
      >
        <div
          className="px-6 py-4 border-b border-[#EAEDF6] flex items-center justify-between gap-4"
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

        <div className="p-6">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto inline-flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white">
                <Check className="w-5 h-5" />
              </div>
              <h3
                id="workspace-modal-title"
                className="mt-4 text-xl font-semibold tracking-[-0.025em] text-[#11131A]"
              >
                {intent.mode === 'signin'
                  ? 'Sign-in link sent'
                  : intent.mode === 'demo'
                  ? 'Review scheduled'
                  : 'Workspace ready'}
              </h3>
              <p className="mt-2 text-sm text-[#606575]">
                Sent to{' '}
                <span className="font-mono text-[#11131A]">
                  {workEmail.trim()}
                </span>
                {intent.mode !== 'signin' && (
                  <>
                    {' '}
                    · <span className="text-[#11131A]">{useCase}</span>
                  </>
                )}
                .
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full px-6 py-2.5 text-sm font-medium text-white cursor-pointer bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)] hover:brightness-105 transition-all"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {contextTag && (
                <p className="font-mono text-[11px] text-[#4F46E5] mb-1">
                  {contextTag}
                </p>
              )}
              <h3
                id="workspace-modal-title"
                className="text-2xl font-semibold tracking-[-0.025em] text-[#11131A]"
              >
                {intent.mode === 'signin'
                  ? 'Sign in to weft'
                  : intent.mode === 'demo'
                  ? 'Book an Architecture Review'
                  : 'Create your workspace'}
              </h3>

              {intent.mode !== 'signin' && (
                <fieldset className="mt-5">
                  <legend className="text-xs font-semibold text-[#11131A]">
                    Primary Use Case
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-2">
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
                              ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#11131A]'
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

              <div className="mt-4">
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
                  className="mt-1.5 w-full rounded-xl bg-[#F9FAFD] border border-[#E5E8F2] px-4 py-2.5 text-sm text-[#11131A] placeholder:text-[#666D80] focus:outline-none focus:border-[#6366F1] focus:bg-white transition-colors"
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
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-sm font-medium text-white cursor-pointer bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)] hover:brightness-105 active:scale-[0.99] transition-all"
              >
                <span>
                  {intent.mode === 'signin'
                    ? 'Send Sign-In Link'
                    : intent.mode === 'demo'
                    ? 'Request Review'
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
    title: 'Typed State Graph',
    icon: GitBranch,
    detail:
      'Declare triggers, read-only tools, and Zod schemas in TypeScript.',
    snippet: `export const invoiceAgent = weft.workflow({
  trigger: stripe.on('invoice.overdue'),
  steps: [queryLedger, draftSplitPlan, approveAndDispatch],
  maxSteps: 6,
});`,
  },
  {
    step: '02',
    duration: '0:28 – 0:58',
    title: 'Scoped Idempotency',
    icon: ShieldCheck,
    detail:
      'Mint short-lived per-step tokens and lock writes with idempotency keys.',
    snippet: `await step.tool('stripe.createSchedule', {
  scope: 'write:invoice_schedule',
  idempotencyKey: \`idem_\${ctx.invoiceId}_v1\`,
  schema: SplitTermProposalSchema,
});`,
  },
  {
    step: '03',
    duration: '0:58 – 1:30',
    title: 'Human Gate & Replay',
    icon: UserCheck,
    detail:
      'Pause runs until approved in Slack, and replay failed nodes cleanly.',
    snippet: `const decision = await step.approvalGate({
  channel: '#finance-approvals',
  approverRole: 'Controller',
  payloadDiff: proposal,
});`,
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
            className="relative z-10 w-full max-w-2xl rounded-2xl bg-white border border-[#E5E8F2] shadow-[0_28px_70px_-20px_rgba(17,19,26,0.22)] overflow-hidden"
          >
            <div
              className="px-6 py-4 border-b border-[#EAEDF6] flex items-center justify-between gap-4"
              style={{
                background:
                  'linear-gradient(125deg, rgba(224,231,255,0.5) 0%, rgba(255,255,255,0.95) 55%, rgba(253,236,226,0.6) 100%)',
              }}
            >
              <h3
                id="walkthrough-modal-title"
                className="text-lg font-semibold text-[#11131A]"
              >
                How weft executes deterministic agents
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close walkthrough modal"
                className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white border border-[#E5E8F2] text-[#606575] hover:text-[#11131A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="grid sm:grid-cols-3 gap-2">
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
                    <p className="mt-1 text-xs font-semibold truncate">
                      {ch.title}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-[#F9FAFD] border border-[#E6E9F2] p-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-b from-[#6366F1] to-[#4F46E5] text-white">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h4 className="text-base font-semibold text-[#11131A]">
                    {chapter.title}
                  </h4>
                </div>

                <p className="mt-2 text-sm text-[#606575]">{chapter.detail}</p>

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

              <div className="mt-5 flex items-center justify-between gap-3">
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
                    ? 'Next Chapter'
                    : 'Replay 01'}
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
