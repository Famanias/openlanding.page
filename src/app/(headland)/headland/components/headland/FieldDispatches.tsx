'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  FIELD_DISPATCHES,
  FieldDispatch,
  PACKS,
  PackSpec,
  FinishId,
} from '../../data/headlandData';
import { MediaSlotKey } from '../../data/mediaManifest';
import { MediaSlot } from './MediaSlot';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  HairlineDraw,
  MaskedHeadline,
  MaskedTextBlock,
  ScrollMediaFrame,
} from './MotionPrimitives';

interface FieldDispatchesProps {
  onOpenDossier: (dispatch: FieldDispatch) => void;
}

export function FieldDispatches({ onOpenDossier }: FieldDispatchesProps) {
  return (
    <section
      id="dispatches"
      className="band-paper hl-section-tight hl-anchor hl-border-b-light"
    >
      <div className="container-hl">
        <div className="hl-section-head">
          <MaskedHeadline
            as="h2"
            text="Field dispatches"
            className="hl-h2"
          />
          <MaskedTextBlock delay={0.12}>
            <p className="hl-prose hl-ink-secondary m-0">
              Service logs from our Portland and Aberdeen benches.
            </p>
          </MaskedTextBlock>
        </div>

        <HairlineDraw delay={0.06} />

        <div className="flex flex-col">
          {FIELD_DISPATCHES.map((dispatch, index) => (
            <EditorialReveal
              key={dispatch.id}
              delay={index * 0.08}
              yOffset={24}
            >
              <article className="hl-ledger-row">
                <figure className="m-0">
                  <ScrollMediaFrame
                    className="hl-plate-1610"
                    delay={index * 0.06}
                    parallaxStrength={2.6}
                  >
                    <MediaSlot
                      slot={dispatch.id as MediaSlotKey}
                      sizes="(max-width: 960px) 100vw, 260px"
                      compactControls
                    />
                  </ScrollMediaFrame>
                </figure>

                <div className="flex flex-col gap-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="hl-mono">{dispatch.serial}</span>
                    <span className="hl-datum-divider" aria-hidden="true" />
                    <span className="font-medium">{dispatch.packName}</span>
                    <span className="hl-datum-divider" aria-hidden="true" />
                    <span className="hl-ink-muted">{dispatch.workshop}</span>
                  </div>
                  <h3 className="hl-h3">{dispatch.title}</h3>
                  <p className="hl-prose hl-ink-secondary m-0">
                    {dispatch.benchSummary}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    className="btn-outline-light hl-ledger-btn"
                    onClick={() => onOpenDossier(dispatch)}
                    aria-label={`Open dossier for ${dispatch.serial}`}
                  >
                    <span>Open dossier</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="hl-ledger-arrow"
                    />
                  </button>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

interface FieldDispatchDrawerProps {
  activeDossier: FieldDispatch | null;
  onCloseDossier: () => void;
  onAddMatchingPack: (pack: PackSpec, finishId: FinishId) => void;
}

export function FieldDispatchDrawer({
  activeDossier,
  onCloseDossier,
  onAddMatchingPack,
}: FieldDispatchDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeDossier) {
      closeBtnRef.current?.focus();
    }
  }, [activeDossier]);

  const matchingPack = activeDossier
    ? PACKS.find((p) => p.id === activeDossier.packId) ?? PACKS[0]
    : PACKS[0];

  return (
    <AnimatePresence>
      {activeDossier && (
        <motion.div
          key="dossier-portal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
        >
          <motion.div
            className="hl-drawer-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            onClick={onCloseDossier}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
            className="hl-drawer"
            data-testid="field-dossier-drawer"
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
          >
            <div className="hl-drawer-head">
              <div className="flex flex-col gap-1">
                <span className="hl-mono text-sm">{activeDossier.serial}</span>
                <h3 id="dossier-title" className="hl-h3">
                  {activeDossier.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="hl-stepper-btn hl-focus-light"
                aria-label="Close field dispatch dossier"
                onClick={onCloseDossier}
              >
                <X size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="hl-drawer-body flex flex-col gap-6">
              <motion.figure
                className="hl-plate-1610 shrink-0 m-0"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
              >
                <MediaSlot
                  slot={activeDossier.id as MediaSlotKey}
                  sizes="400px"
                  priority
                />
              </motion.figure>

              <motion.div
                className="grid grid-cols-2 gap-4 pb-4 hl-border-b-light text-sm"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.14, ease: EDITORIAL_EASE }}
              >
                <div>
                  <div className="hl-ink-muted">Pack model</div>
                  <div className="font-medium mt-1">{matchingPack.name}</div>
                </div>
                <div>
                  <div className="hl-ink-muted">Dimensions</div>
                  <div className="font-medium hl-tabular mt-1">
                    {matchingPack.dimensionsIn}
                  </div>
                </div>
                <div>
                  <div className="hl-ink-muted">Service bench</div>
                  <div className="font-medium mt-1">{activeDossier.workshop}</div>
                </div>
                <div>
                  <div className="hl-ink-muted">Logged route</div>
                  <div className="font-medium mt-1">{activeDossier.fieldRoute}</div>
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col gap-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.19, ease: EDITORIAL_EASE }}
              >
                <h4 className="text-base font-medium m-0">
                  Bench inspection notes
                </h4>
                <p className="hl-prose hl-ink-secondary m-0 text-sm">
                  {activeDossier.inspectionNotes}
                </p>
              </motion.div>

              <div className="flex flex-col gap-2">
                <h4 className="text-base font-medium m-0">
                  Stitch and hardware checklist
                </h4>
                <ul className="m-0 p-0 list-none flex flex-col gap-2 text-sm hl-ink-secondary">
                  {activeDossier.checklist.map((item, idx) => (
                    <motion.li
                      key={item}
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.36,
                        delay: 0.24 + idx * 0.05,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <Check
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="hl-drawer-foot flex flex-col gap-2">
              <button
                type="button"
                className="btn-primary w-full"
                onClick={() =>
                  onAddMatchingPack(matchingPack, activeDossier.finishId)
                }
              >
                Add matching pack
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
