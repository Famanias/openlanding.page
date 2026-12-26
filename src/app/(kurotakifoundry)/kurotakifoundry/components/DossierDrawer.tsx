'use client';

import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PATINA_FINISHES,
  generateDossierRef,
  validateDossierForm,
  type DossierFormErrors,
  type DossierFormInput,
  type PatinaId,
  type SavedDossierRequest,
} from '../lib/foundry';
import { MagneticButton } from './MotionPrimitives';

interface DossierDrawerProps {
  open: boolean;
  initialPatina: PatinaId;
  initialNote: string;
  onClose: () => void;
}

const STORAGE_KEY = 'kurotaki_dossier_requests_v1';

const PROJECT_TYPES = [
  'Cultural / Museum Facade',
  'Coastal Residence Shutters',
  'Acoustic Courtyard Bell',
  'Commercial Shading Screen',
];

const TIMELINES = ['Under 6 months', '6–12 months', '12+ months'];

function readSavedCount(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as SavedDossierRequest[];
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

function DossierFormBody({
  initialPatina,
  initialNote,
  onClose,
}: {
  initialPatina: PatinaId;
  initialNote: string;
  onClose: () => void;
}) {
  const [form, setForm] = useState<DossierFormInput>(() => ({
    fullName: '',
    email: '',
    practice: '',
    projectType: '',
    patinaId: initialPatina,
    timeline: TIMELINES[1],
    notes: initialNote,
  }));
  const [errors, setErrors] = useState<DossierFormErrors>({});
  const [submitted, setSubmitted] = useState<SavedDossierRequest | null>(null);
  const [savedCount, setSavedCount] = useState<number>(() => readSavedCount());

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateDossierForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const nextSequence = savedCount + 1;
    const reference = generateDossierRef(nextSequence, form.patinaId);
    const record: SavedDossierRequest = {
      ...form,
      reference,
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const existing = raw ? (JSON.parse(raw) as SavedDossierRequest[]) : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota issues safely
    }

    setSavedCount(nextSequence);
    setErrors({});
    setSubmitted(record);
  };

  if (submitted) {
    return (
      <div data-testid="dossier-confirmation" className="space-y-6">
        <div className="flex h-12 w-12 items-center justify-center bg-[#161412] text-[#f3f0ea]">
          <Check className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-xs tracking-wider text-[#9a4b19]">
            Reference {submitted.reference}
          </p>
          <h3 className="mt-2 font-display text-3xl font-normal text-[#161412]">
            Your dossier request is recorded.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4b443c]">
            Thank you, {submitted.fullName}. Our Kanazawa studio prepares boxed sample
            plates for{' '}
            <span className="font-medium text-[#161412]">
              {PATINA_FINISHES.find((p) => p.id === submitted.patinaId)?.name}
            </span>{' '}
            every Tuesday and Thursday and will follow up at{' '}
            <span className="font-medium text-[#161412]">{submitted.email}</span>.
          </p>
        </div>

        <dl className="divide-y divide-[#161412]/14 border-y border-[#161412]/14 text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#6a6258]">Typology</dt>
            <dd className="text-right font-medium text-[#161412]">
              {submitted.projectType}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#6a6258]">Schedule</dt>
            <dd className="font-medium text-[#161412]">{submitted.timeline}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#6a6258]">Date logged</dt>
            <dd className="font-mono text-xs text-[#161412] tabular-nums">
              {submitted.submittedAt}
            </dd>
          </div>
        </dl>

        <MagneticButton
          type="button"
          onClick={onClose}
          className="w-full bg-[#161412] px-6 py-3.5 text-sm font-semibold text-[#f3f0ea] transition-colors hover:bg-[#c46a2b] hover:text-[#0c0b0a]"
          rippleColor="rgba(196, 106, 43, 0.48)"
          strength={0.14}
          maxOffsetPx={6}
        >
          Return to Foundry
        </MagneticButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label
          htmlFor="dossier-name"
          className="block text-xs font-medium tracking-[0.1em] text-[#524b42] uppercase"
        >
          Full Name *
        </label>
        <input
          id="dossier-name"
          type="text"
          value={form.fullName}
          onChange={(e) => {
            setForm({ ...form, fullName: e.target.value });
            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
          }}
          placeholder="Kenji Morimoto"
          className="mt-1.5 w-full border border-[#161412]/22 bg-white/70 px-3.5 py-2.5 text-sm text-[#161412] placeholder:text-[#8f8679] focus:border-[#161412] focus:outline-none focus:ring-2 focus:ring-[#c46a2b]/35"
        />
        {errors.fullName && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9a2e19]">
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="dossier-email"
          className="block text-xs font-medium tracking-[0.1em] text-[#524b42] uppercase"
        >
          Work Email *
        </label>
        <input
          id="dossier-email"
          type="email"
          value={form.email}
          onChange={(e) => {
            setForm({ ...form, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
          placeholder="studio@practice.jp"
          className="mt-1.5 w-full border border-[#161412]/22 bg-white/70 px-3.5 py-2.5 text-sm text-[#161412] placeholder:text-[#8f8679] focus:border-[#161412] focus:outline-none focus:ring-2 focus:ring-[#c46a2b]/35"
        />
        {errors.email && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9a2e19]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="dossier-practice"
          className="block text-xs font-medium tracking-[0.1em] text-[#524b42] uppercase"
        >
          Architecture Practice
        </label>
        <input
          id="dossier-practice"
          type="text"
          value={form.practice}
          onChange={(e) => setForm({ ...form, practice: e.target.value })}
          placeholder="Optional"
          className="mt-1.5 w-full border border-[#161412]/22 bg-white/70 px-3.5 py-2.5 text-sm text-[#161412] placeholder:text-[#8f8679] focus:border-[#161412] focus:outline-none focus:ring-2 focus:ring-[#c46a2b]/35"
        />
      </div>

      <div>
        <label
          htmlFor="dossier-type"
          className="block text-xs font-medium tracking-[0.1em] text-[#524b42] uppercase"
        >
          Project Typology *
        </label>
        <select
          id="dossier-type"
          value={form.projectType}
          onChange={(e) => {
            setForm({ ...form, projectType: e.target.value });
            if (errors.projectType) {
              setErrors({ ...errors, projectType: undefined });
            }
          }}
          className="mt-1.5 w-full border border-[#161412]/22 bg-white/70 px-3.5 py-2.5 text-sm text-[#161412] focus:border-[#161412] focus:outline-none focus:ring-2 focus:ring-[#c46a2b]/35"
        >
          <option value="">Select project typology</option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.projectType && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9a2e19]">
            {errors.projectType}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dossier-patina"
            className="block text-xs font-medium tracking-[0.1em] text-[#524b42] uppercase"
          >
            Primary Patina
          </label>
          <select
            id="dossier-patina"
            value={form.patinaId}
            onChange={(e) =>
              setForm({ ...form, patinaId: e.target.value as PatinaId })
            }
            className="mt-1.5 w-full border border-[#161412]/22 bg-white/70 px-3.5 py-2.5 text-sm text-[#161412] focus:border-[#161412] focus:outline-none focus:ring-2 focus:ring-[#c46a2b]/35"
          >
            {PATINA_FINISHES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="dossier-timeline"
            className="block text-xs font-medium tracking-[0.1em] text-[#524b42] uppercase"
          >
            Target Schedule
          </label>
          <select
            id="dossier-timeline"
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className="mt-1.5 w-full border border-[#161412]/22 bg-white/70 px-3.5 py-2.5 text-sm text-[#161412] focus:border-[#161412] focus:outline-none focus:ring-2 focus:ring-[#c46a2b]/35"
          >
            {TIMELINES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="dossier-notes"
          className="block text-xs font-medium tracking-[0.1em] text-[#524b42] uppercase"
        >
          Elevation Notes
        </label>
        <textarea
          id="dossier-notes"
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Coastal exposure, louver height, or acoustic goals."
          className="mt-1.5 w-full border border-[#161412]/22 bg-white/70 px-3.5 py-2.5 text-sm text-[#161412] placeholder:text-[#8f8679] focus:border-[#161412] focus:outline-none focus:ring-2 focus:ring-[#c46a2b]/35"
        />
      </div>

      <MagneticButton
        type="submit"
        className="w-full bg-[#161412] px-6 py-3.5 text-sm font-semibold text-[#f3f0ea] transition-colors duration-200 hover:bg-[#c46a2b] hover:text-[#0c0b0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
        rippleColor="rgba(196, 106, 43, 0.48)"
        strength={0.14}
        maxOffsetPx={6}
      >
        Submit Request
      </MagneticButton>

      {savedCount > 0 && (
        <p className="text-center text-xs text-[#6a6258]">
          {savedCount} saved {savedCount === 1 ? 'request' : 'requests'} stored
          locally in this browser.
        </p>
      )}
    </form>
  );
}

export default function DossierDrawer({
  open,
  initialPatina,
  initialNote,
  onClose,
}: DossierDrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#0c0b0a]/72 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-drawer-title"
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-[#f3f0ea] text-[#161412]"
          >
            <div className="flex items-start justify-between border-b border-[#161412]/14 px-6 py-6 sm:px-8">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#9a4b19] uppercase">
                  Sample Dossier
                </p>
                <h2
                  id="dossier-drawer-title"
                  className="mt-1 font-display text-3xl font-normal text-[#161412]"
                >
                  Request Material Plates
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dossier drawer"
                className="inline-flex h-10 w-10 items-center justify-center text-[#161412] transition-colors hover:bg-[#161412] hover:text-[#f3f0ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 px-6 py-8 sm:px-8">
              <DossierFormBody
                key={`${initialPatina}-${initialNote}`}
                initialPatina={initialPatina}
                initialNote={initialNote}
                onClose={onClose}
              />
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
