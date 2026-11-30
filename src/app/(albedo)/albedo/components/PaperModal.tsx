'use client';

import { useEffect, useState } from 'react';
import { Check, ChevronRight, Copy, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface PaperModalProps {
  open: boolean;
  onClose: () => void;
  onLaunchSandbox: () => void;
}

const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

const BIBTEX = `@article{albedo2026worldmodels,
  title   = {Albedo v4.2: Deterministic Differentiable World Models at 120 Hz},
  author  = {albedo Spatial Research Group},
  journal = {arXiv preprint arXiv:2604.09420},
  year    = {2026}
}`;

export default function PaperModal({
  open,
  onClose,
  onLaunchSandbox,
}: PaperModalProps) {
  const [copiedBib, setCopiedBib] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleCopyBib = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX);
    } catch {
      // Fallback safely
    }
    setCopiedBib(true);
    window.setTimeout(() => setCopiedBib(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="paper-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#17191C]/35 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: EASE_CRISP }}
            className="relative z-10 w-full max-w-[580px] rounded-3xl bg-[#F4F6F9]/95 backdrop-blur-xl border border-white/80 shadow-[0_24px_64px_-20px_rgba(23,25,28,0.34)] overflow-hidden"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#3B6FE8] via-[#6E9BF5] to-[#DCE8FD]" />

            <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-medium text-[#3B6FE8]">
                    Technical Report · arXiv:2604.09420
                  </p>
                  <h2
                    id="paper-modal-title"
                    className="mt-1.5 text-[21px] font-semibold tracking-[-0.025em] text-[#17191C] leading-snug"
                  >
                    Albedo v4.2: Deterministic Differentiable World Models at 120 Hz
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close technical paper preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/[0.05] hover:bg-black/[0.09] text-[#17191C] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 rounded-2xl bg-white border border-black/[0.06] p-5">
                <h3 className="font-mono text-[11px] font-medium text-[#6B7280]">
                  Abstract
                </h3>
                <p className="mt-2 text-[14px] text-[#374151] leading-relaxed">
                  We introduce Albedo v4.2, a hybrid neural-symbolic spatial
                  world engine that couples generative scene synthesis with an
                  implicit XPBD rigid-and-soft-body physics core. Trained across
                  14 billion calibrated physical frames, Albedo achieves 94.2%
                  zero-shot sim-to-real policy transfer on wet-asphalt urban
                  intersections and bimanual manipulation benchmarks while
                  maintaining bit-exact deterministic replay at 0.8 ms per step.
                </p>

                <dl className="mt-4 pt-4 border-t border-black/[0.06] grid grid-cols-3 gap-3 font-mono text-[12px] tabular-nums">
                  <div>
                    <dt className="text-[11px] text-[#6B7280]">Training Corpus</dt>
                    <dd className="text-[#17191C] font-medium mt-0.5">14B frames</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#6B7280]">Transfer Score</dt>
                    <dd className="text-[#3B6FE8] font-medium mt-0.5">94.2% ZST</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#6B7280]">Replay Drift</dt>
                    <dd className="text-[#17191C] font-medium mt-0.5">0.000 bits</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 rounded-2xl bg-white border border-black/[0.06] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-black/[0.06] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#555B65]">
                    BibTeX Citation
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBib}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#17191C] hover:text-[#3B6FE8] transition-colors"
                  >
                    {copiedBib ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#3B6FE8]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#555B65]" aria-hidden="true" />
                        <span>Copy BibTeX</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 font-mono text-[11.5px] leading-relaxed text-[#374151] overflow-x-auto">
                  {BIBTEX}
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-5 rounded-full bg-black/[0.05] hover:bg-black/[0.09] text-[#17191C] text-[13px] font-medium transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLaunchSandbox();
                  }}
                  className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#22252A] hover:bg-[#17191C] text-white text-[13px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all"
                >
                  <span>Reproduce in Sandbox</span>
                  <ChevronRight className="w-3.5 h-3.5 text-white/75" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
