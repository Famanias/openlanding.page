'use client';

import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ALLOCATION_MODELS,
  AllocationFormState,
  AllocationModel,
  AllocationReceipt,
  JURISDICTION_OPTIONS,
  JurisdictionOption,
  RACK_ALLOCATION_TIERS,
  RackAllocationTier,
  createAllocationReceipt,
  validateAllocationForm,
} from '../lib/corbel-data';
import { IndustrialButton, SectionIndex } from './CorbelMarks';
import { ARCH_EASE } from './MotionPrimitives';

export interface AllocationPreset {
  deploymentModel?: AllocationModel;
  jurisdiction?: JurisdictionOption;
}

interface AllocationModalProps {
  preset?: AllocationPreset;
  onClose: () => void;
}

const DEFAULT_FORM: AllocationFormState = {
  deploymentModel: 'Hydro-Cooled Cluster',
  rackAllocation: '32–64 Racks',
  jurisdiction: 'Norway',
  email: '',
  organization: '',
};

export function AllocationModal({ preset, onClose }: AllocationModalProps) {
  const [form, setForm] = useState<AllocationFormState>(() => ({
    ...DEFAULT_FORM,
    deploymentModel: preset?.deploymentModel ?? DEFAULT_FORM.deploymentModel,
    jurisdiction: preset?.jurisdiction ?? DEFAULT_FORM.jurisdiction,
  }));
  const [errors, setErrors] = useState<
    Partial<Record<keyof AllocationFormState, string>>
  >({});
  const [receipt, setReceipt] = useState<AllocationReceipt | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateAllocationForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setReceipt(createAllocationReceipt(form));
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="allocation-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: ARCH_EASE }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0D0F]/75 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.32, ease: ARCH_EASE }}
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-md bg-[#FFFFFF] text-[#111315] border border-[#111315]/20 shadow-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#111315]/10">
          <div>
            <SectionIndex
              index="00"
              label="REQUEST ALLOCATION"
              tone="light"
              mode="mount"
            />
            <h2
              id="allocation-modal-title"
              className="mt-4 text-2xl sm:text-[28px] font-medium tracking-[-0.03em] leading-[1.12]"
            >
              {receipt ? (
                <span>Allocation brief registered</span>
              ) : (
                <>
                  <span className="text-[#111315]">Configure sovereign </span>
                  <span className="text-[#9CA3AF]">rack allocation</span>
                </>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cluster allocation modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#111315]/20 text-[#111315] hover:bg-[#111315] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4 stroke-[1.75]" />
          </button>
        </div>

        {receipt ? (
          <div data-testid="allocation-receipt" className="mt-6">
            <div className="flex items-start gap-3.5 rounded-sm border border-[#111315]/15 bg-[#F6F6F7] p-5">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#111315] text-white">
                <Check className="h-4 w-4 stroke-[2]" />
              </span>
              <div>
                <p className="text-[15px] font-semibold text-[#111315]">
                  Engineering intake confirmed
                </p>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#5A616A]">
                  A regional infrastructure architect will dispatch thermal CAD
                  envelopes and interconnect availability to{' '}
                  <span className="font-medium text-[#111315]">
                    {receipt.email}
                  </span>
                  .
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-[#111315]/10 border-y border-[#111315]/10 text-[13px]">
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                  Reference ID
                </dt>
                <dd className="font-mono font-medium text-[#111315] tabular-nums">
                  {receipt.referenceId}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                  Deployment Model
                </dt>
                <dd className="font-medium text-[#111315]">
                  {receipt.deploymentModel}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                  Rack Allocation
                </dt>
                <dd className="font-mono font-medium text-[#111315] tabular-nums">
                  {receipt.rackAllocation}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                  Preferred Jurisdiction
                </dt>
                <dd className="font-medium text-[#111315]">
                  {receipt.jurisdiction}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                  Response SLA
                </dt>
                <dd className="text-right text-[#5A616A]">
                  {receipt.responseWindow}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="text-[13px] font-medium text-[#5A616A] hover:text-[#111315] transition-colors cursor-pointer"
              >
                Submit another request
              </button>
              <IndustrialButton label="Done" onClick={onClose} variant="dark" />
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
            {/* Deployment Model */}
            <fieldset>
              <legend className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                Deployment Model
              </legend>
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {ALLOCATION_MODELS.map((model) => {
                  const selected = form.deploymentModel === model;
                  return (
                    <button
                      key={model}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        setForm((prev) => ({ ...prev, deploymentModel: model }))
                      }
                      className={`rounded-sm border px-3.5 py-2.5 text-[12px] font-medium text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#111315] text-white border-[#111315]'
                          : 'bg-[#FFFFFF] text-[#111315] border-[#111315]/20 hover:border-[#111315]/50'
                      }`}
                    >
                      {model}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Rack Allocation */}
            <fieldset>
              <legend className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                Rack Allocation
              </legend>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {RACK_ALLOCATION_TIERS.map((tier: RackAllocationTier) => {
                  const selected = form.rackAllocation === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        setForm((prev) => ({ ...prev, rackAllocation: tier }))
                      }
                      className={`rounded-sm border px-3 py-2.5 font-mono text-[12px] text-center tabular-nums transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#111315] text-white border-[#111315]'
                          : 'bg-[#FFFFFF] text-[#111315] border-[#111315]/20 hover:border-[#111315]/50'
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Preferred Jurisdiction */}
            <fieldset>
              <legend className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                Preferred Jurisdiction
              </legend>
              <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {JURISDICTION_OPTIONS.map((jurisdiction) => {
                  const selected = form.jurisdiction === jurisdiction;
                  return (
                    <button
                      key={jurisdiction}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        setForm((prev) => ({ ...prev, jurisdiction }))
                      }
                      className={`rounded-sm border px-3 py-2.5 text-[12px] font-medium text-center transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#111315] text-white border-[#111315]'
                          : 'bg-[#FFFFFF] text-[#111315] border-[#111315]/20 hover:border-[#111315]/50'
                      }`}
                    >
                      {jurisdiction}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Organization + Work Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="allocation-org"
                  className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]"
                >
                  Institution (Optional)
                </label>
                <input
                  id="allocation-org"
                  name="organization"
                  type="text"
                  value={form.organization}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      organization: e.target.value,
                    }))
                  }
                  placeholder="Nordic Research Lab"
                  className="mt-2 w-full rounded-sm border border-[#111315]/20 bg-[#F6F6F7] px-3.5 py-2.5 text-[14px] text-[#111315] placeholder:text-[#9CA3AF] focus:border-[#111315] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="allocation-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]"
                >
                  Work Email *
                </label>
                <input
                  id="allocation-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="infra@institution.org"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'allocation-email-error' : undefined
                  }
                  className="mt-2 w-full rounded-sm border border-[#111315]/20 bg-[#F6F6F7] px-3.5 py-2.5 text-[14px] text-[#111315] placeholder:text-[#9CA3AF] focus:border-[#111315] focus:bg-white focus:outline-none transition-colors"
                />
                {errors.email && (
                  <p
                    id="allocation-email-error"
                    role="alert"
                    className="mt-1.5 font-mono text-[11px] text-[#111315]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-[#111315]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-mono text-[11px] text-[#5A616A]">
                Zero cloud bleed · Direct NDA intake
              </p>
              <IndustrialButton
                type="submit"
                label="Submit Allocation Brief"
                variant="dark"
              />
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
