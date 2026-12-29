'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import {
  FACILITY_TYPES,
  generateTrialReference,
  validateTrialSubmission,
  type FacilityType,
} from '../lib/fleet-data';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

interface ScheduleTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ConfirmedTrial {
  reference: string;
  facilityType: FacilityType;
  siteAcreage: string;
  workEmail: string;
}

export function ScheduleTrialModal({
  isOpen,
  onClose,
}: ScheduleTrialModalProps) {
  const [facilityType, setFacilityType] = useState<FacilityType>('Substation');
  const [siteAcreage, setSiteAcreage] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [errors, setErrors] = useState<{
    siteAcreage?: string;
    workEmail?: string;
  }>({});
  const [confirmed, setConfirmed] = useState<ConfirmedTrial | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const confirmedRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return;

    const prevFocus = document.activeElement as HTMLElement | null;
    const overlay = overlayRef.current;
    const card = cardRef.current;

    const restores: Array<() => void> = [];
    if (overlay) {
      let cur: HTMLElement | null = overlay;
      while (cur && cur !== document.body) {
        const parent: HTMLElement | null = cur.parentElement;
        if (!parent) break;
        for (const sibling of Array.from(parent.children)) {
          if (sibling === cur || !(sibling instanceof HTMLElement)) continue;
          const el = sibling as HTMLElement & { inert: boolean };
          const prevInert = el.inert;
          const prevAriaHidden = el.getAttribute('aria-hidden');
          el.inert = true;
          el.setAttribute('aria-hidden', 'true');
          restores.push(() => {
            el.inert = prevInert;
            if (prevAriaHidden === null) el.removeAttribute('aria-hidden');
            else el.setAttribute('aria-hidden', prevAriaHidden);
          });
        }
        cur = parent;
      }
    }

    const focusTimer = window.setTimeout(() => {
      (closeButtonRef.current ?? cardRef.current)?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab' && card) {
        const focusables = Array.from(
          card.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => !el.hasAttribute('disabled') && el.tabIndex !== -1);
        if (focusables.length === 0) {
          e.preventDefault();
          card.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (!active || active === first || !card.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !card.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      for (const restore of restores) restore();
      prevFocus?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !confirmed) return;
    const focusTimer = window.setTimeout(() => {
      (confirmedRef.current ?? closeButtonRef.current)?.focus();
    }, 20);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen, confirmed]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setErrors({});
    }, 200);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateTrialSubmission({
      facilityType,
      siteAcreage,
      workEmail,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setConfirmed({
      reference: generateTrialReference(facilityType),
      facilityType,
      siteAcreage: siteAcreage.trim(),
      workEmail: workEmail.trim(),
    });
  };

  const handleReset = () => {
    setConfirmed(null);
    setSiteAcreage('');
    setWorkEmail('');
    setErrors({});
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="schedule-trial-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0D2140]/55 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            ref={cardRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-[#E5E9F0] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 sm:px-7 py-5 border-b border-[#E5E9F0] flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] text-[#1D5BBF] tracking-wide">
                  FIELD DEPLOYMENT INTAKE
                </p>
                <h2
                  id="schedule-trial-title"
                  className="mt-1 font-serif text-2xl sm:text-[28px] font-normal text-[#111827] tracking-[-0.02em]"
                >
                  Schedule a Field Trial
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close field trial modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E5E9F0] text-[#475569] hover:text-[#132D54] hover:bg-[#F7F9FC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              {confirmed ? (
                <div ref={confirmedRef} tabIndex={-1} role="status" className="space-y-5">
                  <div className="rounded-xl bg-[#F7F9FC] border border-[#E5E9F0] p-5 flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#1D5BBF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-[#111827]">
                        Site survey request confirmed
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                        A Cairn deployment engineer will contact{' '}
                        <span className="font-mono text-[#132D54]">
                          {confirmed.workEmail}
                        </span>{' '}
                        within one business day with a preliminary route survey
                        brief.
                      </p>
                    </div>
                  </div>

                  <dl className="border-t border-[#E5E9F0] divide-y divide-[#E5E9F0] text-sm">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#64748B]">Dossier Reference</dt>
                      <dd className="font-mono font-medium text-[#132D54]">
                        {confirmed.reference}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#64748B]">Facility Type</dt>
                      <dd className="font-medium text-[#111827]">
                        {confirmed.facilityType}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#64748B]">Site Acreage / Scope</dt>
                      <dd className="font-mono text-[#111827]">
                        {confirmed.siteAcreage}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 rounded-full border border-[#CBD5E1] text-sm font-medium text-[#132D54] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
                    >
                      Submit another site
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-6 py-2.5 rounded-full bg-[#132D54] hover:bg-[#1D4278] text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Facility Type Selection */}
                  <fieldset>
                    <legend className="text-xs font-semibold text-[#111827] mb-2.5">
                      Facility Type
                    </legend>
                    <div className="grid grid-cols-2 gap-2.5">
                      {FACILITY_TYPES.map((type) => {
                        const isSelected = facilityType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFacilityType(type)}
                            aria-pressed={isSelected}
                            className={`px-3.5 py-2.5 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF] ${
                              isSelected
                                ? 'bg-[#132D54] border-[#132D54] text-white'
                                : 'bg-white border-[#CBD5E1] text-[#111827] hover:border-[#1D5BBF]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Site Acreage */}
                  <div>
                    <label
                      htmlFor="trial-site-acreage"
                      className="block text-xs font-semibold text-[#111827] mb-1.5"
                    >
                      Site Acreage or Corridor Length
                    </label>
                    <input
                      id="trial-site-acreage"
                      name="siteAcreage"
                      type="text"
                      value={siteAcreage}
                      onChange={(e) => {
                        setSiteAcreage(e.target.value);
                        if (errors.siteAcreage) {
                          setErrors((prev) => ({
                            ...prev,
                            siteAcreage: undefined,
                          }));
                        }
                      }}
                      placeholder="e.g. 240 acres or 18 km ridge corridor"
                      aria-invalid={errors.siteAcreage ? 'true' : 'false'}
                      aria-describedby={
                        errors.siteAcreage ? 'acreage-error' : undefined
                      }
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D5BBF]"
                    />
                    {errors.siteAcreage && (
                      <p
                        id="acreage-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B45309]"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.siteAcreage}</span>
                      </p>
                    )}
                  </div>

                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="trial-work-email"
                      className="block text-xs font-semibold text-[#111827] mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="trial-work-email"
                      name="workEmail"
                      type="email"
                      value={workEmail}
                      onChange={(e) => {
                        setWorkEmail(e.target.value);
                        if (errors.workEmail) {
                          setErrors((prev) => ({
                            ...prev,
                            workEmail: undefined,
                          }));
                        }
                      }}
                      placeholder="operations@utility.com"
                      aria-invalid={errors.workEmail ? 'true' : 'false'}
                      aria-describedby={
                        errors.workEmail ? 'work-email-error' : undefined
                      }
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D5BBF]"
                    />
                    {errors.workEmail && (
                      <p
                        id="work-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B45309]"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.workEmail}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E5E9F0]">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-4 py-2.5 rounded-full border border-[#CBD5E1] text-sm font-medium text-[#475569] hover:text-[#132D54] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#132D54] hover:bg-[#1D4278] text-white text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF]"
                    >
                      Request Field Trial
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
