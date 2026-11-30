'use client';

import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SandboxDomain,
  generateAccessReceiptCode,
  validateEmail,
} from '../lib/simulation';

interface SandboxModalProps {
  open: boolean;
  domain: SandboxDomain;
  onDomainChange: (domain: SandboxDomain) => void;
  contextLabel: string | null;
  onClose: () => void;
}

const DOMAINS: SandboxDomain[] = ['Autonomy', 'Robotics', 'Digital Twins'];
const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SandboxModal({
  open,
  domain,
  onDomainChange,
  contextLabel,
  onClose,
}: SandboxModalProps) {
  const [email, setEmail] = useState('');
  const [teamSize, setTeamSize] = useState('4–15 engineers');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    code: string;
    email: string;
    domain: SandboxDomain;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleResetAndClose = () => {
    setError(null);
    setReceipt(null);
    setEmail('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateEmail(email);
    if (!result.valid) {
      setError(result.error);
      return;
    }
    setError(null);
    const cleaned = email.trim();
    setReceipt({
      code: generateAccessReceiptCode(cleaned, domain),
      email: cleaned,
      domain,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sandbox-modal-title"
        >
          {/* Frosted Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-[#17191C]/35 backdrop-blur-sm"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: EASE_CRISP }}
            className="relative z-10 w-full max-w-[480px] rounded-3xl bg-[#F4F6F9]/95 backdrop-blur-xl border border-white/80 shadow-[0_24px_64px_-20px_rgba(23,25,28,0.34)] overflow-hidden"
          >
            {/* Top subtle periwinkle bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#3B6FE8] via-[#6E9BF5] to-[#DCE8FD]" />

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-medium text-[#3B6FE8]">
                    albedo v4.2 Sandbox Provisioning
                  </p>
                  <h2
                    id="sandbox-modal-title"
                    className="mt-1.5 text-[22px] font-semibold tracking-[-0.025em] text-[#17191C]"
                  >
                    Request Sandbox Access
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  aria-label="Close sandbox request modal"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/[0.05] hover:bg-black/[0.09] text-[#17191C] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {contextLabel && !receipt && (
                <div className="mt-4 px-3.5 py-2 rounded-xl bg-white/85 border border-[#3B6FE8]/20 font-mono text-[11.5px] text-[#374151]">
                  Pre-loaded workspace: <span className="text-[#3B6FE8] font-medium">{contextLabel}</span>
                </div>
              )}

              {receipt ? (
                <div
                  data-testid="sandbox-receipt"
                  className="mt-6 rounded-2xl bg-white border border-[#3B6FE8]/25 p-5 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#3B6FE8] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[15px] font-semibold text-[#17191C]">
                        Sandbox credentials queued
                      </p>
                      <p className="mt-1 text-[13.5px] text-[#555B65] leading-relaxed">
                        Your deterministic workspace token has been reserved for{' '}
                        <span className="font-mono text-[#17191C]">{receipt.email}</span>.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-black/[0.06] font-mono text-[12px]">
                    <div>
                      <dt className="text-[#6B7280] text-[11px]">Receipt ID</dt>
                      <dd className="text-[#3B6FE8] font-medium mt-0.5 tabular-nums">
                        {receipt.code}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#6B7280] text-[11px]">Domain Profile</dt>
                      <dd className="text-[#17191C] font-medium mt-0.5">
                        {receipt.domain}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="w-full h-10 rounded-full bg-[#22252A] hover:bg-[#17191C] text-white text-[13px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {/* Domain Selector */}
                  <div>
                    <span className="block text-[13px] font-medium text-[#17191C] mb-2">
                      Primary simulation domain
                    </span>
                    <div
                      role="group"
                      aria-label="Primary simulation domain"
                      className="grid grid-cols-3 gap-2"
                    >
                      {DOMAINS.map((item) => {
                        const active = domain === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onDomainChange(item)}
                            className={`h-10 px-3 rounded-xl text-[13px] font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                              active
                                ? 'bg-[#1C1F24] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                                : 'bg-white text-[#555B65] hover:text-[#17191C] border border-black/[0.08]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="sandbox-work-email"
                      className="block text-[13px] font-medium text-[#17191C] mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="sandbox-work-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="alex@frontier-robotics.ai"
                      className="w-full h-11 px-4 rounded-xl bg-white border border-black/[0.1] text-[14px] text-[#17191C] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#3B6FE8] focus:ring-2 focus:ring-[#DCE8FD]"
                    />
                    {error && (
                      <p
                        role="alert"
                        data-testid="sandbox-email-error"
                        className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1C1F24]"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 text-[#3B6FE8] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{error}</span>
                      </p>
                    )}
                  </div>

                  {/* Engineering Team Size */}
                  <div>
                    <label
                      htmlFor="sandbox-team-size"
                      className="block text-[13px] font-medium text-[#17191C] mb-1.5"
                    >
                      Simulation team size
                    </label>
                    <select
                      id="sandbox-team-size"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/[0.1] text-[14px] text-[#17191C] focus:outline-none focus:border-[#3B6FE8] focus:ring-2 focus:ring-[#DCE8FD]"
                    >
                      <option value="1–3 researchers">1–3 researchers</option>
                      <option value="4–15 engineers">4–15 engineers</option>
                      <option value="16–50 autonomy team">16–50 autonomy team</option>
                      <option value="50+ enterprise fleet">50+ enterprise fleet</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-full bg-[#22252A] hover:bg-[#17191C] text-white text-[14px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_6px_rgba(0,0,0,0.14)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F9]"
                  >
                    <span>Provision Sandbox Workspace</span>
                    <ChevronRight className="w-4 h-4 text-white/75" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
