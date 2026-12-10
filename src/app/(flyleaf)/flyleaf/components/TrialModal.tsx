'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Mail, ShieldCheck, X } from 'lucide-react';
import {
  estimateWarmupPlan,
  validateSendingDomain,
  validateWorkEmail,
  type BillingCycle,
  type PricingTierId,
} from '../lib/flyleaf-logic';

export type ModalMode = 'trial' | 'audit' | 'signin';

interface TrialModalProps {
  isOpen: boolean;
  mode: ModalMode;
  selectedPlan?: { tier: PricingTierId; billing: BillingCycle } | null;
  onClose: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const VOLUME_OPTIONS = [
  { value: 'under-25k', label: 'Under 25,000 emails / mo' },
  { value: '25k-150k', label: '25,000 – 150,000 emails / mo' },
  { value: '150k-500k', label: '150,000 – 500,000 emails / mo' },
  { value: 'over-500k', label: '500,000+ emails / mo' },
] as const;

export function TrialModal({
  isOpen,
  mode,
  selectedPlan,
  onClose,
}: TrialModalProps) {
  const [sendingDomain, setSendingDomain] = useState('');
  const [monthlyVolume, setMonthlyVolume] = useState('25k-150k');
  const [workEmail, setWorkEmail] = useState('');
  const [errors, setErrors] = useState<{ domain?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setErrors({});
    setSubmitted(false);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setErrors({});
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { domain?: string; email?: string } = {};

    if (mode !== 'signin') {
      const domainCheck = validateSendingDomain(sendingDomain);
      if (!domainCheck.valid) {
        nextErrors.domain = domainCheck.error;
      }
    }

    const emailCheck = validateWorkEmail(workEmail);
    if (!emailCheck.valid) {
      nextErrors.email = emailCheck.error;
    }

    if (nextErrors.domain || nextErrors.email) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const warmupEstimate = estimateWarmupPlan(monthlyVolume);
  const cleanDomain = sendingDomain
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '');

  const headingCopy =
    mode === 'audit'
      ? 'Book a Deliverability Audit'
      : mode === 'signin'
        ? 'Sign in to your workspace'
        : 'Start your 14-day free trial';

  const subtitleCopy =
    mode === 'audit'
      ? 'Share your sending domain and volume. We’ll run an automated SPF, DKIM, and inbox placement check before our review.'
      : mode === 'signin'
        ? 'Enter your work email and we’ll send a one-time quiet sign-in link to your primary inbox.'
        : selectedPlan
          ? `Pre-configured for the ${selectedPlan.tier.charAt(0).toUpperCase() + selectedPlan.tier.slice(1)} plan (${selectedPlan.billing} billing). No card required today.`
          : 'Connect your domain in minutes. Automated warm-up, behavioral journeys, and DNS verification included.';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="flyleaf-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#15362B]/40 backdrop-blur-[3px]"
          />

          {/* Warm Alabaster Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-[#DCE4DF] bg-[#FBFBF8] p-6 sm:p-8 shadow-[0_28px_64px_-20px_rgba(21,54,43,0.32)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#DCE4DF] bg-white text-[#4C6158] hover:text-[#15362B] hover:bg-[#F4F6F3] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-2">
                <div className="w-11 h-11 rounded-full bg-[#E6EFEA] border border-[#D5E1DB] flex items-center justify-center text-[#15362B]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>

                <h2
                  id="flyleaf-modal-title"
                  className="mt-5 font-serif text-[30px] leading-[1.15] tracking-[-0.02em] font-normal text-[#15362B]"
                >
                  {mode === 'signin'
                    ? 'Check your primary inbox'
                    : mode === 'audit'
                      ? 'Deliverability audit queued'
                      : 'Your quiet workspace is ready'}
                </h2>

                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#43554D]">
                  {mode === 'signin' ? (
                    <>
                      We dispatched a single-use sign-in link to{' '}
                      <span className="font-mono text-[#15362B]">{workEmail}</span>.
                    </>
                  ) : (
                    <>
                      We sent your workspace invite and DNS records for{' '}
                      <span className="font-mono text-[#15362B]">{cleanDomain}</span> to{' '}
                      <span className="font-mono text-[#15362B]">{workEmail}</span>.
                    </>
                  )}
                </p>

                {mode !== 'signin' && (
                  <div className="mt-6 rounded-xl border border-[#DCE4DF] bg-white p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-[12px] font-mono">
                      <span className="text-[#5F736B]">Recommended Starting Cap</span>
                      <span className="text-[#15362B] font-medium tabular-nums">
                        {warmupEstimate.initialDailyCap}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[12px] font-mono">
                      <span className="text-[#5F736B]">Automated Warm-Up Window</span>
                      <span className="text-[#15362B] font-medium tabular-nums">
                        {warmupEstimate.rampDays} days
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[12px] font-mono">
                      <span className="text-[#5F736B]">Target Primary Placement</span>
                      <span className="text-[#15362B] font-medium tabular-nums">
                        {warmupEstimate.projectedInboxRate}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 w-full rounded-full bg-[#15362B] hover:bg-[#1E4A3B] text-[#FBFBF8] text-[14px] font-medium py-3 px-5 transition-colors cursor-pointer"
                >
                  Return to flyleaf
                </button>
              </div>
            ) : (
              <div>
                <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5F736B]">
                  {mode === 'audit'
                    ? 'Deliverability Desk'
                    : mode === 'signin'
                      ? 'Workspace Access'
                      : '14-Day Free Trial'}
                </p>

                <h2
                  id="flyleaf-modal-title"
                  className="mt-2 font-serif text-[30px] sm:text-[32px] leading-[1.12] tracking-[-0.02em] font-normal text-[#15362B] pr-8"
                >
                  {headingCopy}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#43554D]">
                  {subtitleCopy}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {mode !== 'signin' && (
                    <>
                      <div>
                        <label
                          htmlFor="flyleaf-domain"
                          className="block text-[13px] font-medium text-[#15362B] mb-1.5"
                        >
                          Sending Domain
                        </label>
                        <input
                          id="flyleaf-domain"
                          type="text"
                          value={sendingDomain}
                          onChange={(e) => {
                            setSendingDomain(e.target.value);
                            if (errors.domain) {
                              setErrors((prev) => ({ ...prev, domain: undefined }));
                            }
                          }}
                          placeholder="mail.northwood.io"
                          className="w-full rounded-xl border border-[#DCE4DF] bg-white px-4 py-2.5 text-[14px] font-mono text-[#15362B] placeholder:text-[#8BA096] focus:outline-none focus:border-[#15362B]"
                        />
                        {errors.domain && (
                          <p role="alert" className="mt-1.5 text-[12px] text-[#15362B] font-medium">
                            {errors.domain}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="flyleaf-volume"
                          className="block text-[13px] font-medium text-[#15362B] mb-1.5"
                        >
                          Monthly Email Volume
                        </label>
                        <select
                          id="flyleaf-volume"
                          value={monthlyVolume}
                          onChange={(e) => setMonthlyVolume(e.target.value)}
                          className="w-full rounded-xl border border-[#DCE4DF] bg-white px-4 py-2.5 text-[14px] text-[#15362B] focus:outline-none focus:border-[#15362B]"
                        >
                          {VOLUME_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}

                  <div>
                    <label
                      htmlFor="flyleaf-email"
                      className="block text-[13px] font-medium text-[#15362B] mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="flyleaf-email"
                      type="email"
                      value={workEmail}
                      onChange={(e) => {
                        setWorkEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="claire@northwood.io"
                      className="w-full rounded-xl border border-[#DCE4DF] bg-white px-4 py-2.5 text-[14px] text-[#15362B] placeholder:text-[#8BA096] focus:outline-none focus:border-[#15362B]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#15362B] font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#15362B] hover:bg-[#1E4A3B] text-[#FBFBF8] text-[14px] font-medium py-3 px-6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15362B]"
                  >
                    <span>
                      {mode === 'audit'
                        ? 'Request Deliverability Audit'
                        : mode === 'signin'
                          ? 'Send Magic Link'
                          : 'Create Trial Workspace'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-mono text-[#5F736B]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#15362B]" aria-hidden="true" />
                      SPF · DKIM · DMARC guided setup
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#15362B]" aria-hidden="true" />
                      No credit card required
                    </span>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
