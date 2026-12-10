'use client';

import React, { useEffect, useRef } from 'react';
import { X, Flame, Droplets, ArrowRight } from 'lucide-react';
import type { FieldStory } from '../lib/catalog-data';

interface FieldDossierDrawerProps {
  story: FieldStory | null;
  onClose: () => void;
  onAddOriginalSkillet: () => void;
}

export default function FieldDossierDrawer({
  story,
  onClose,
  onAddOriginalSkillet,
}: FieldDossierDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = story !== null;

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[80] transition-opacity duration-300 ${
        isOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#121113]/72 backdrop-blur-xs"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={story ? `Field Dossier: ${story.title}` : 'Field Dossier'}
        style={{
          transform: isOpen ? 'translateX(0%)' : 'translateX(100%)',
          transition: 'transform 420ms var(--ease-wipe)',
        }}
        className="absolute top-0 right-0 bottom-0 w-full max-w-lg bg-[#F5F1E9] text-[#121113] border-l border-[#121113]/15 flex flex-col shadow-2xl"
      >
        {story && (
          <>
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#121113]/14">
              <div>
                <p className="font-foundry-mono text-[11px] uppercase tracking-[0.14em] text-[#9E3321] font-bold">
                  Kitchen &amp; Camp Dossier · {story.tempRating}
                </p>
                <p className="font-foundry-mono text-xs text-[#5A524B] mt-0.5">
                  {story.location}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close field dossier"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#121113]/18 hover:bg-[#121113] hover:text-[#F5F1E9] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#121113] border border-[#121113]/14">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <h2 className="font-serif-display text-3xl font-semibold leading-tight text-[#121113]">
                  {story.dossier.dish}
                </h2>
                <p className="text-sm text-[#5A524B] leading-relaxed">
                  {story.excerpt}
                </p>
              </div>

              {/* Heat & Oil Telemetry */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#E9E2D4] p-4 border border-[#121113]/12 font-foundry-mono text-xs">
                <div className="flex items-start gap-2">
                  <Flame
                    className="w-4 h-4 text-[#9E3321] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.1em] text-[#5A524B]">
                      Heat Profile
                    </span>
                    <span className="text-[#121113] font-bold">
                      {story.dossier.heatProfile}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Droplets
                    className="w-4 h-4 text-[#234B6E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.1em] text-[#5A524B]">
                      Fat &amp; Seasoning
                    </span>
                    <span className="text-[#121113] font-bold">
                      {story.dossier.oilNote}
                    </span>
                  </div>
                </div>
              </div>

              {/* Foundry Field Notes */}
              <div className="space-y-2.5">
                <h3 className="font-foundry-mono text-xs font-bold uppercase tracking-[0.14em] text-[#121113]">
                  Bench &amp; Field Observations
                </h3>
                <ul className="space-y-2 text-sm text-[#5A524B] leading-relaxed list-disc pl-5">
                  {story.dossier.fieldNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              {/* Step-by-Step Method */}
              <div className="space-y-2.5 pt-4 border-t border-[#121113]/14">
                <h3 className="font-foundry-mono text-xs font-bold uppercase tracking-[0.14em] text-[#121113]">
                  Execution Protocol
                </h3>
                <ol className="space-y-3 text-sm text-[#121113] leading-relaxed">
                  {story.dossier.method.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-foundry-mono text-xs font-bold text-[#9E3321] pt-0.5">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-6 py-4 bg-[#E9E2D4] border-t border-[#121113]/14">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAddOriginalSkillet();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#121113] hover:bg-[#9E3321] text-[#F5F1E9] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Shop The Original 11&quot; Skillet · $225</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
