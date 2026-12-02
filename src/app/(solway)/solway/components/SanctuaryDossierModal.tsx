'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import type { Sanctuary } from '../lib/solway';
import { EDITORIAL_EASE, EditorialPhoto } from './EditorialPrimitives';

export default function SanctuaryDossierModal({
  sanctuary,
  onClose,
  onRequestDates,
}: {
  sanctuary: Sanctuary | null;
  onClose: () => void;
  onRequestDates: (sanctuary: Sanctuary) => void;
}) {
  useEffect(() => {
    if (!sanctuary) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sanctuary, onClose]);

  return (
    <AnimatePresence>
      {sanctuary && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-sanctuary-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060706]/82 p-4 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#101210] shadow-2xl"
          >
            {/* Top Sticky Close Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#101210]/92 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-[#A3A69E] uppercase">
                <span>Architectural Dossier</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#F4F2EC]">
                  {sanctuary.dossierCode}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sanctuary dossier"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#F4F2EC] transition-colors hover:bg-white/[0.1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Large Photography */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]">
              <EditorialPhoto
                src={sanctuary.image}
                alt={sanctuary.imageAlt}
                fallbackTitle={sanctuary.name}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101210] via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-[#C6C9C1] uppercase">
                    {sanctuary.landscape} · {sanctuary.locationLabel}
                  </p>
                  <h3
                    id="dossier-sanctuary-title"
                    className="mt-1.5 font-serif text-3xl sm:text-4xl font-normal text-[#F4F2EC]"
                  >
                    {sanctuary.name}
                  </h3>
                </div>
                <div className="font-mono text-xs tabular-nums text-[#E6E3DC]">
                  {sanctuary.coordinates} · {sanctuary.elevation}
                </div>
              </div>
            </div>

            {/* Architectural Body */}
            <div className="grid grid-cols-1 gap-10 p-6 sm:p-8 lg:grid-cols-12">
              {/* Left 7 Cols: Notes & Specs */}
              <div className="space-y-8 lg:col-span-7">
                <div>
                  <p className="text-base leading-relaxed text-[#E6E3DC]">
                    {sanctuary.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A69E]">
                    {sanctuary.architecturalNotes}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#72766D] uppercase">
                    Architectural Specifications
                  </h4>
                  <dl className="mt-3 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {sanctuary.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="font-mono text-xs text-[#72766D] sm:col-span-5">
                          {spec.label}
                        </dt>
                        <dd className="text-sm text-[#E6E3DC] sm:col-span-7">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Right 5 Cols: Seasonal Nightly Rates & CTA */}
              <div className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#141714]/70 p-6 lg:col-span-5">
                <div>
                  <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-4">
                    <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#A3A69E] uppercase">
                      Seasonal Nightly Rates
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-[#72766D]">
                      Sleeps {sanctuary.sleeps}
                    </span>
                  </div>

                  <dl className="mt-4 divide-y divide-white/[0.07]">
                    {sanctuary.seasonalRates.map((item) => (
                      <div
                        key={item.season}
                        className="flex items-baseline justify-between gap-3 py-3 text-sm"
                      >
                        <dt className="text-[#A3A69E]">{item.season}</dt>
                        <dd className="text-right font-mono tabular-nums text-[#F4F2EC]">
                          <span>{item.rate}</span>
                          <span className="block text-[11px] text-[#72766D]">
                            {item.minimum}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-5">
                  <p className="text-xs leading-relaxed text-[#72766D]">
                    Includes regional larder box on arrival, seasoned birch
                    hearth fuel, and optional private highland or ferry transfer.
                  </p>
                  <button
                    type="button"
                    onClick={() => onRequestDates(sanctuary)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2EFE9] px-5 py-3 text-sm font-medium text-[#0D0E0D] transition-colors hover:bg-white cursor-pointer"
                  >
                    Request Dates for {sanctuary.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
