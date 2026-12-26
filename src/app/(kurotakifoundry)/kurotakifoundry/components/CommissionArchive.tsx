'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  COMMISSIONS,
  PATINA_FINISHES,
  filterCommissions,
  type CommissionCategory,
  type CommissionWork,
  type PatinaId,
} from '../lib/foundry';
import { MagneticButton, SheenFrame } from './MotionPrimitives';

interface CommissionArchiveProps {
  onRequestMatchingSample: (patinaId: PatinaId, commissionTitle: string) => void;
}

const FILTER_TABS: { id: CommissionCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'facade', label: 'Facades' },
  { id: 'acoustic', label: 'Acoustic Bells' },
  { id: 'residence', label: 'Residences' },
];

export default function CommissionArchive({
  onRequestMatchingSample,
}: CommissionArchiveProps) {
  const [filter, setFilter] = useState<CommissionCategory>('all');
  const [activeWork, setActiveWork] = useState<CommissionWork | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleWorks = filterCommissions(COMMISSIONS, filter);

  useEffect(() => {
    if (!activeWork) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveWork(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeWork]);

  const activePatina = activeWork
    ? PATINA_FINISHES.find((p) => p.id === activeWork.patinaId) ?? PATINA_FINISHES[0]
    : null;

  return (
    <section
      id="archive"
      className="border-t border-[#161412]/14 bg-transparent py-24 text-[#161412] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#9a4b19] uppercase">
              04 · Archive
            </p>
            <h2
              className="mt-4 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] font-normal text-[#161412]"
              style={{ textWrap: 'balance' }}
            >
              Selected works.
            </h2>
          </div>

          {/* Functional filter tabs with shared-element layoutId indicator */}
          <div
            role="tablist"
            aria-label="Filter architectural commissions"
            className="flex shrink-0 flex-nowrap items-center gap-1 overflow-x-auto bg-[#e6e0d6] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b] ${
                    isSelected
                      ? 'text-[#f3f0ea]'
                      : 'text-[#4d463e] hover:text-[#161412]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="archive-active-tab"
                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#161412]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleWorks.map((work, index) => {
              const isWide =
                visibleWorks.length > 1 && (index === 0 || index === 3);
              return (
                <motion.article
                  key={work.id}
                  layout
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={isWide ? 'md:col-span-7' : 'md:col-span-5'}
                >
                  <button
                    type="button"
                    onClick={() => setActiveWork(work)}
                    className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
                  >
                    <SheenFrame className="aspect-[4/3] w-full bg-[#ded7cc] md:aspect-auto md:h-[420px] lg:h-[460px]">
                      <Image
                        src={work.image}
                        alt={work.imageAlt}
                        fill
                        sizes={
                          isWide
                            ? '(max-width: 768px) 100vw, 58vw'
                            : '(max-width: 768px) 100vw, 42vw'
                        }
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </SheenFrame>

                    <div className="mt-5 flex items-start justify-between gap-4 border-t border-[#161412]/16 pt-4 transition-colors group-hover:border-[#c46a2b]/55">
                      <div>
                        <p className="text-xs text-[#61594f]">
                          <span className="font-mono tabular-nums">
                            Fig. 0{index + 1}
                          </span>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span>{work.location}</span>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{work.year}</span>
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-normal text-[#161412] transition-colors group-hover:text-[#9a4b19] sm:text-3xl">
                          {work.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#595147] tabular-nums">
                          {work.performanceValue}
                        </p>
                      </div>

                      <ArrowUpRight
                        className="mt-1 h-5 w-5 shrink-0 text-[#524b42] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#9a4b19]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accession Monograph Modal */}
      <AnimatePresence>
        {activeWork && activePatina && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0b0a]/78 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setActiveWork(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="monograph-title"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#f3f0ea] text-[#161412]"
            >
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                aria-label="Close commission monograph"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#f3f0ea]/92 text-[#161412] transition-colors hover:bg-[#161412] hover:text-[#f3f0ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-[#ded7cc]">
                <Image
                  src={activeWork.image}
                  alt={activeWork.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs tracking-wider text-[#9a4b19] uppercase">
                    {activeWork.accessionNo} · {activeWork.categoryLabel}
                  </p>
                  <h3
                    id="monograph-title"
                    className="mt-2 font-display text-3xl font-normal text-[#161412] sm:text-4xl"
                  >
                    {activeWork.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#3f3932] sm:text-base">
                    {activeWork.summary}
                  </p>

                  <p className="mt-6 text-xs font-medium tracking-[0.14em] text-[#5d564d] uppercase">
                    Foundry Notes
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3f3932]">
                    {activeWork.technicalNotes.map((note) => (
                      <li key={note} className="border-t border-[#161412]/12 pt-2.5">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                  <dl className="divide-y divide-[#161412]/14 border-y border-[#161412]/14 text-sm">
                    <div className="py-3">
                      <dt className="text-xs text-[#6a6258]">Architect</dt>
                      <dd className="mt-0.5 font-medium text-[#161412]">
                        {activeWork.architect}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#6a6258]">Dimensions</dt>
                      <dd className="mt-0.5 font-mono text-xs text-[#161412] tabular-nums">
                        {activeWork.dimensions}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#6a6258]">Alloy &amp; Patina</dt>
                      <dd className="mt-0.5 font-medium text-[#161412]">
                        {activePatina.name} ({activePatina.japaneseName})
                      </dd>
                      <dd className="font-mono text-xs text-[#5d564d]">
                        {activeWork.alloyFormula}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#6a6258]">
                        {activeWork.performanceLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-[#161412] tabular-nums">
                        {activeWork.performanceValue}
                      </dd>
                    </div>
                  </dl>

                  <MagneticButton
                    type="button"
                    onClick={() => {
                      const title = activeWork.title;
                      const patina = activeWork.patinaId;
                      setActiveWork(null);
                      onRequestMatchingSample(patina, title);
                    }}
                    className="w-full bg-[#161412] px-5 py-3.5 text-sm font-semibold text-[#f3f0ea] transition-colors hover:bg-[#c46a2b] hover:text-[#0c0b0a]"
                    rippleColor="rgba(196, 106, 43, 0.48)"
                    strength={0.14}
                    maxOffsetPx={6}
                  >
                    Request {activePatina.name} Sample
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
