'use client';

import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Check, Cpu } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  validateNodeRequest,
  generateAllocationId,
  type TierId,
  type DeploymentMode,
} from '../lib/talus-data';

interface RequestNodeModalProps {
  open: boolean;
  initialTier: TierId;
  onClose: () => void;
}

const TIER_OPTIONS: { id: TierId; label: string; spec: string }[] = [
  { id: 's1-desk', label: 'S1 Desk Node', spec: '128GB Unified · 25 seats' },
  { id: 'r2-rack', label: 'R2 Rack Appliance', spec: '512GB Unified · 200 seats' },
  { id: 'foundry-cluster', label: 'Foundry Cluster', spec: 'Multi-node · 1,000+ seats' },
];

const DEPLOYMENT_MODES: DeploymentMode[] = [
  'Air-Gapped On-Prem',
  'Private VPC',
];

export function RequestNodeModal({
  open,
  initialTier,
  onClose,
}: RequestNodeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <RequestNodeModalContent
          key={initialTier}
          initialTier={initialTier}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function RequestNodeModalContent({
  initialTier,
  onClose,
}: {
  initialTier: TierId;
  onClose: () => void;
}) {
  const prefersReduced = Boolean(useReducedMotion());
  const [tier, setTier] = useState<TierId>(initialTier);
  const [deploymentMode, setDeploymentMode] =
    useState<DeploymentMode>('Air-Gapped On-Prem');
  const [email, setEmail] = useState('');
  const [workloadNote, setWorkloadNote] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [allocationId, setAllocationId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateNodeRequest({
      tier,
      deploymentMode,
      email,
      workloadNote,
    });
    if (!validation.valid) {
      setEmailError(validation.errors.email ?? 'Please enter a valid work email.');
      return;
    }

    setEmailError(null);
    const id = generateAllocationId(tier, email);
    setAllocationId(id);
  };

  const selectedTierMeta =
    TIER_OPTIONS.find((t) => t.id === tier) ?? TIER_OPTIONS[1];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-node-title"
    >
      {/* Dark Frosted Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={onClose}
        className="absolute inset-0 bg-[#020408]/80 backdrop-blur-md"
      />

      {/* Obsidian Glass Modal */}
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
        transition={
          prefersReduced
            ? { duration: 0.15 }
            : { type: 'spring', stiffness: 340, damping: 28, mass: 0.85 }
        }
        className="relative z-10 w-full max-w-lg rounded-2xl bg-[#090D14] border border-white/[0.14] shadow-[0_32px_90px_-18px_rgba(37,99,235,0.45)] overflow-hidden"
      >
        {/* Subtle top steel-blue edge luminance */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(80%_100%_at_50%_0%,rgba(96,165,250,0.2)_0%,rgba(9,13,20,0)_100%)]"
        />

        <div className="relative p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#93C5FD]">
                <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hardware Allocation</span>
              </div>
              <h2
                id="request-node-title"
                className="mt-1.5 text-xl font-medium tracking-[-0.02em] text-white"
              >
                {allocationId
                  ? 'Allocation Slot Reserved'
                  : 'Request a Talus Node'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.10] text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {allocationId ? (
              <motion.div
                key="confirmation"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6"
                data-testid="allocation-confirmation"
              >
                <div className="rounded-xl bg-[#05070A] border border-[#60A5FA]/35 p-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#2563EB]/30 border border-[#60A5FA]/50 text-[#93C5FD]">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>Hardware engineering review queued</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                    We&apos;ve logged your evaluation request for{' '}
                    <strong className="text-slate-100 font-medium">
                      {selectedTierMeta.label}
                    </strong>{' '}
                    ({deploymentMode}) and sent commissioning specs to{' '}
                    <span className="font-mono text-xs text-[#DBEAFE]">
                      {email}
                    </span>
                    .
                  </p>
                  <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-slate-500">Allocation Reference</span>
                    <span className="font-mono font-medium text-[#93C5FD]">
                      {allocationId}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] text-white text-sm font-medium px-6 py-2.5 shadow-[0_0_20px_rgba(59,130,246,0.4)] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 space-y-5"
              >
                {/* Hardware Tier Selector */}
                <div>
                  <span className="block text-xs font-medium text-slate-300 mb-2">
                    Hardware Tier
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {TIER_OPTIONS.map((opt) => {
                      const active = tier === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTier(opt.id)}
                          aria-pressed={active}
                          className={`text-left p-3 rounded-xl border transition-all duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#2563EB]/20 border-[#60A5FA]/60 text-white shadow-[0_0_20px_rgba(59,130,246,0.2)]'
                              : 'bg-white/[0.03] border-white/[0.09] text-slate-300 hover:border-white/20'
                          }`}
                        >
                          <span className="block text-xs font-medium">
                            {opt.label}
                          </span>
                          <span className="block mt-0.5 text-[11px] text-slate-400">
                            {opt.spec}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Deployment Mode */}
                <div>
                  <span className="block text-xs font-medium text-slate-300 mb-2">
                    Deployment Mode
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {DEPLOYMENT_MODES.map((mode) => {
                      const active = deploymentMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setDeploymentMode(mode)}
                          aria-pressed={active}
                          className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#2563EB]/20 border-[#60A5FA]/60 text-white'
                              : 'bg-white/[0.03] border-white/[0.09] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Work Email */}
                <div>
                  <label
                    htmlFor="modal-work-email"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="modal-work-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="security@company.com"
                    className="w-full rounded-xl bg-[#05070A] border border-white/[0.12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#60A5FA]/70"
                  />
                  {emailError && (
                    <p role="alert" className="mt-1.5 text-xs text-[#93C5FD]">
                      {emailError}
                    </p>
                  )}
                </div>

                {/* Optional Workload Note */}
                <div>
                  <label
                    htmlFor="modal-workload-note"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Workload &amp; Corpus Notes{' '}
                    <span className="text-slate-500 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="modal-workload-note"
                    rows={2}
                    value={workloadNote}
                    onChange={(e) => setWorkloadNote(e.target.value)}
                    placeholder="e.g., 500k clinical PDFs, HIPAA air-gapped subnet, 80 seats..."
                    className="w-full resize-none rounded-xl bg-[#05070A] border border-white/[0.12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#60A5FA]/70"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>NDA &amp; air-gap security brief included</span>
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] hover:from-[#1D4ED8] hover:to-[#93C5FD] text-white text-sm font-medium px-6 py-2.5 shadow-[0_0_24px_rgba(59,130,246,0.45)] transition-all duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Confirm Hardware Request
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
