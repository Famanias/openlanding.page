'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  calculateBagSummary,
  type AccessWidthId,
  type BagItem,
  type RegionId,
} from '../lib/estimator';
import type { FieldSurveyProject } from '../lib/data';

interface ScopeBagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: BagItem[];
  region: RegionId;
  accessWidth: AccessWidthId;
  onChangeRegion: (r: RegionId) => void;
  onChangeAccessWidth: (w: AccessWidthId) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onAddSampleBox: () => void;
  onProceedToWalk: () => void;
}

export function ScopeBagDrawer({
  open,
  onClose,
  items,
  region,
  accessWidth,
  onChangeRegion,
  onChangeAccessWidth,
  onUpdateQty,
  onRemoveItem,
  onAddSampleBox,
  onProceedToWalk,
}: ScopeBagDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const summary = calculateBagSummary(items, accessWidth, region);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const formatUsd = (n: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131714]/70 backdrop-blur-[2px]"
      />

      {/* Slide-Over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Scope and Stone Sample Bag"
        data-open={open ? 'true' : 'false'}
        className="drawer-panel absolute top-0 right-0 bottom-0 flex w-full max-w-[460px] flex-col border-l border-[#F5F3EE]/16 bg-[#131714] text-[#F5F3EE]"
      >
        <div className="flex items-center justify-between border-b border-[#F5F3EE]/14 px-6 py-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#B8532A]">
              Project Packet &amp; Material Kit
            </p>
            <h2 className="mt-0.5 font-serif text-[24px] font-bold text-[#F5F3EE]">
              Scope &amp; Sample Bag
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Scope and Sample Bag"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#F5F3EE]/22 text-[#F5F3EE] hover:border-[#B8532A] hover:text-[#B8532A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Region & Excavation Access Selectors */}
          <div className="grid grid-cols-1 gap-4 border-b border-[#F5F3EE]/14 pb-5">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/65">
                Crew Dispatch Region
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  { id: 'asheville-nc' as RegionId, label: 'Asheville, NC' },
                  { id: 'charlottesville-va' as RegionId, label: 'Charlottesville, VA' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-pressed={region === r.id}
                    onClick={() => onChangeRegion(r.id)}
                    className={`border px-3 py-2 font-mono text-[11px] transition-colors cursor-pointer ${
                      region === r.id
                        ? 'border-[#B8532A] bg-[#B8532A]/20 text-[#F5F3EE]'
                        : 'border-[#F5F3EE]/18 text-[#E6E4DC]/75 hover:border-[#F5F3EE]/45'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/65">
                Excavation Access Width
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  { id: 'open-yard' as AccessWidthId, label: 'Open Yard (60"+)' },
                  { id: 'narrow-36-gate' as AccessWidthId, label: 'Narrow 36" Gate' },
                ].map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    aria-pressed={accessWidth === a.id}
                    onClick={() => onChangeAccessWidth(a.id)}
                    className={`border px-3 py-2 font-mono text-[11px] transition-colors cursor-pointer ${
                      accessWidth === a.id
                        ? 'border-[#B8532A] bg-[#B8532A]/20 text-[#F5F3EE]'
                        : 'border-[#F5F3EE]/18 text-[#E6E4DC]/75 hover:border-[#F5F3EE]/45'
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Items List */}
          {items.length === 0 ? (
            <div className="border border-[#F5F3EE]/14 bg-[#1E2420] p-5 space-y-3">
              <p className="font-serif text-[19px] font-semibold text-[#F5F3EE]">
                Your project bag is currently empty.
              </p>
              <p className="text-[13px] leading-relaxed text-[#E6E4DC]/75">
                Add a flat-rate design-build scope or order the $65 Architectural Stone &amp;
                Aggregate Sample Box (100% credited toward any build).
              </p>
              <button
                type="button"
                onClick={onAddSampleBox}
                className="inline-flex items-center gap-2 border border-[#B8532A] bg-[#B8532A] px-4 py-2.5 text-[12px] font-semibold text-[#F5F3EE] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Stone Sample Box — $65
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="border border-[#F5F3EE]/14 bg-[#1E2420] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#B8532A]">
                        {item.kind === 'sample-box' ? 'Material Kit · Credited' : 'Build Scope'}
                      </span>
                      <h3 className="mt-0.5 font-serif text-[18px] font-semibold text-[#F5F3EE]">
                        {item.title}
                      </h3>
                      <p className="font-mono text-[11px] text-[#E6E4DC]/70 tabular-nums">
                        {item.unitLabel} · {formatUsd(item.unitPrice)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="p-1.5 text-[#E6E4DC]/60 hover:text-[#B8532A] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#F5F3EE]/10 pt-3">
                    <div className="inline-flex items-center border border-[#F5F3EE]/20">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="px-2.5 py-1 text-[#F5F3EE] hover:bg-[#131714] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 font-mono text-[12px] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Increase quantity of ${item.title}`}
                        className="px-2.5 py-1 text-[#F5F3EE] hover:bg-[#131714] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="font-mono text-[14px] font-bold text-[#F5F3EE] tabular-nums">
                      {formatUsd(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Bag Totals Footer */}
        <div className="border-t border-[#F5F3EE]/16 bg-[#1E2420] px-6 py-5 space-y-3">
          <dl className="space-y-2 font-mono text-[12px] tabular-nums">
            <div className="flex justify-between text-[#E6E4DC]/80">
              <dt>Sample Box Due Today</dt>
              <dd data-testid="bag-sample-subtotal">{formatUsd(summary.totalDueToday)}</dd>
            </div>
            {summary.scopeEstimateSubtotal > 0 && (
              <>
                <div className="flex justify-between text-[#E6E4DC]/80">
                  <dt>Baseline Scope Estimate</dt>
                  <dd>{formatUsd(summary.scopeEstimateSubtotal)}</dd>
                </div>
                {summary.accessAdjustment > 0 && (
                  <div className="flex justify-between text-[#E6E4DC]/80">
                    <dt>36&quot; Gate Hand-Buggy Factor</dt>
                    <dd>+{formatUsd(summary.accessAdjustment)}</dd>
                  </div>
                )}
                {summary.sampleCreditApplied > 0 && (
                  <div className="flex justify-between text-[#4BA67A]">
                    <dt>100% Sample Box Build Credit</dt>
                    <dd>-{formatUsd(summary.sampleCreditApplied)}</dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#F5F3EE]/14 pt-2 text-[14px] font-bold text-[#F5F3EE]">
                  <dt>Projected Build Net</dt>
                  <dd data-testid="bag-projected-total">
                    {formatUsd(summary.projectedBuildTotal)}
                  </dd>
                </div>
              </>
            )}
          </dl>

          <button
            type="button"
            onClick={onProceedToWalk}
            className="btn-terracotta flex w-full items-center justify-center gap-2 bg-[#B8532A] px-5 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-[#F5F3EE] cursor-pointer"
          >
            <span>Lock Packet into Site Walk</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  );
}

interface SurveyDossierDrawerProps {
  project: FieldSurveyProject | null;
  onClose: () => void;
  onBookSimilar: () => void;
}

export function SurveyDossierDrawer({
  project,
  onClose,
  onBookSimilar,
}: SurveyDossierDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const open = !!project;

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131714]/72 backdrop-blur-[2px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={project ? `Field Survey Dossier for ${project.title}` : 'Field Survey Dossier'}
        data-open={open ? 'true' : 'false'}
        className="drawer-panel absolute top-0 right-0 bottom-0 flex w-full max-w-[540px] flex-col border-l border-[#F5F3EE]/16 bg-[#131714] text-[#F5F3EE]"
      >
        {project && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[#F5F3EE]/14 px-6 py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8532A] tabular-nums">
                  {project.code} · {project.location}
                </p>
                <h2 className="mt-1 font-serif text-[25px] font-bold leading-tight text-[#F5F3EE]">
                  {project.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close Field Survey Dossier"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#F5F3EE]/22 text-[#F5F3EE] hover:border-[#B8532A] hover:text-[#B8532A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="aspect-[16/10] w-full overflow-hidden border border-[#F5F3EE]/14 bg-[#1E2420]">
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${project.imagePosition}`}
                />
              </div>

              <dl className="grid grid-cols-1 gap-4 border-y border-[#F5F3EE]/14 py-4 sm:grid-cols-2 font-mono text-[12px] tabular-nums">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/55">
                    Soil &amp; Subgrade Encountered
                  </dt>
                  <dd className="mt-1 text-[#E6E4DC] leading-relaxed">
                    {project.dossier.soilEncountered}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/55">
                    Elevation Cut &amp; Plane
                  </dt>
                  <dd className="mt-1 text-[#E6E4DC] leading-relaxed">
                    {project.dossier.elevationDelta}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/55">
                    Installed Base Assembly
                  </dt>
                  <dd className="mt-1 text-[#E6E4DC] leading-relaxed">
                    {project.dossier.subgradeAssembly}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/55">
                    Peak Storm Test Result
                  </dt>
                  <dd className="mt-1 text-[#4BA67A] leading-relaxed">
                    {project.dossier.peakStormTest}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B8532A]">
                  Topographic Elevation Field Notes
                </h3>
                <ol className="space-y-2.5 text-[14px] leading-[1.58] text-[#E6E4DC]/85">
                  {project.dossier.elevationNotes.map((note, idx) => (
                    <li key={note} className="flex gap-3">
                      <span className="font-mono text-[11px] text-[#B8532A] tabular-nums pt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-[#2B6E4F]/60 bg-[#1E2420] p-4 space-y-1.5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4BA67A]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Inspection Sign-Off
                </p>
                <p className="text-[14px] font-medium text-[#F5F3EE]">
                  {project.dossier.inspectorSignOff}
                </p>
                <p className="font-mono text-[11px] text-[#E6E4DC]/65 tabular-nums">
                  {project.dossier.licenseStamp} · Completed {project.dossier.completedDate}
                </p>
              </div>
            </div>

            <div className="border-t border-[#F5F3EE]/16 bg-[#1E2420] px-6 py-4">
              <button
                type="button"
                onClick={onBookSimilar}
                className="btn-terracotta flex w-full items-center justify-center gap-2 bg-[#B8532A] px-5 py-3.5 text-[13px] font-semibold text-[#F5F3EE] cursor-pointer"
              >
                <span>Price a Similar Site Walk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
