'use client';

import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { SpecDossier } from '../../data/caleraData';
import { ApertureFrame, KILN_EASE } from './KilnMotion';
import { MediaSlot } from './MediaSlot';
import { useOverlayA11y } from './useOverlayA11y';

interface SpecificationDrawerProps {
  dossier: SpecDossier | null;
  mediaMap: Record<string, string>;
  onClose: () => void;
  onLoadSamples: (dossier: SpecDossier) => void;
}

export function SpecificationDrawer({
  dossier,
  mediaMap,
  onClose,
  onLoadSamples,
}: SpecificationDrawerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useOverlayA11y(Boolean(dossier), panelRef, onClose, closeBtnRef);

  return (
    <AnimatePresence>
      {dossier && (
        <React.Fragment key={dossier.id}>
          <motion.div
            className="overlay-scrim"
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: KILN_EASE }}
          />
          <div className="drawer-root">
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Specification sheet for ${dossier.title}`}
              className="drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: KILN_EASE }}
            >
              <div
                className="flex items-center justify-between gap-3 px-5 py-4"
                style={{ borderBottom: '1px solid var(--color-rule-light)' }}
              >
                <h3 className="min-w-0">{dossier.title}</h3>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="btn btn-outline-light btn-icon-sq"
                  onClick={onClose}
                  aria-label="Close specification sheet"
                >
                  <X size={16} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
                <div
                  className="w-full overflow-hidden rounded"
                  style={{
                    aspectRatio: '16 / 10',
                    border: '1px solid var(--color-rule-light)',
                  }}
                >
                  <ApertureFrame mount direction="bottom" delay={0.12} duration={0.68}>
                    <MediaSlot
                      plateId={dossier.plateId}
                      ariaLabel={dossier.ariaLabel}
                      imagePrompt={dossier.imagePrompt}
                      mediaMap={mediaMap}
                    />
                  </ApertureFrame>
                </div>

                <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
                  Representative studio specification pairing extruded Calera tile
                  with mortar and lighting notes.
                </p>

                <dl className="flex flex-col m-0">
                  {[
                    ['Shape', dossier.shapeLabel],
                    ['Glaze formula', `${dossier.glazeName} (${dossier.colorLevelCode})`],
                    ['Variation rating', dossier.variationRating],
                    ['Grout pairing', dossier.groutPairing],
                    ['Firing note', dossier.firingNote],
                    ['Installation note', dossier.installationNote],
                  ].map(([term, desc], idx) => (
                    <motion.div
                      key={term}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.34,
                        delay: 0.1 + idx * 0.035,
                        ease: KILN_EASE,
                      }}
                      className="py-3 flex flex-col gap-1"
                      style={{ borderBottom: '1px solid var(--color-rule-light)' }}
                    >
                      <dt
                        className="text-xs font-medium"
                        style={{ color: 'var(--color-ink-muted)' }}
                      >
                        {term}
                      </dt>
                      <dd
                        className="m-0 text-sm"
                        style={{ color: 'var(--color-ink)' }}
                      >
                        {desc}
                      </dd>
                    </motion.div>
                  ))}
                </dl>

                <div className="pt-2">
                  <button
                    type="button"
                    className="btn btn-primary-light btn-lg w-full"
                    onClick={() => onLoadSamples(dossier)}
                  >
                    <span>Load samples into box</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
