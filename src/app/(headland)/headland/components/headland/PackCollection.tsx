'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import {
  FINISH_OPTIONS,
  FinishId,
  PACKS,
  PackSpec,
} from '../../data/headlandData';
import { MediaSlotKey } from '../../data/mediaManifest';
import { MediaSlot } from './MediaSlot';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  MaskedHeadline,
  MaskedTextBlock,
  RollingNumber,
  SPRING_TACTILE,
  ScrollMediaFrame,
} from './MotionPrimitives';

const PACK_MEDIA_SLOT: Record<PackSpec['id'], MediaSlotKey> = {
  'harbor-38l': 'pack-harbor-38l',
  'rolltop-24l': 'pack-rolltop-24l',
  'locker-45l': 'pack-locker-45l',
};

interface PackCollectionProps {
  heroFinish: FinishId;
  onAddPack: (pack: PackSpec, finishId: FinishId) => void;
}

export function PackCollection({
  heroFinish,
  onAddPack,
}: PackCollectionProps) {
  const [packFinishes, setPackFinishes] = useState<Record<string, FinishId>>({
    'rolltop-24l': 'slate',
    'locker-45l': 'ochre',
  });
  const [openSpecs, setOpenSpecs] = useState<Record<string, boolean>>({});

  const getFinish = (packId: string): FinishId => {
    if (packId === 'harbor-38l' && packFinishes[packId] === undefined) {
      return heroFinish;
    }
    return packFinishes[packId] ?? 'olive';
  };

  const setFinishForPack = (packId: string, finish: FinishId) => {
    setPackFinishes((prev) => ({ ...prev, [packId]: finish }));
  };

  const toggleSpec = (packId: string) => {
    setOpenSpecs((prev) => ({ ...prev, [packId]: !prev[packId] }));
  };

  const leadPack = PACKS[0];
  const secondaryPacks = PACKS.slice(1);

  const renderCardBody = (pack: PackSpec, isLead: boolean) => {
    const selectedFinish = getFinish(pack.id);
    const isExpanded = Boolean(openSpecs[pack.id]);

    return (
      <div className="flex flex-col gap-4 min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="hl-h3">{pack.name}</h3>
          <span className="text-lg font-medium hl-tabular">
            <RollingNumber value={pack.price} prefix="$" duration={0.8} />
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm hl-ink-muted hl-tabular">
          <span>{pack.dimensionsIn}</span>
          <span className="hl-datum-divider" aria-hidden="true" />
          <span>{pack.weightLbs} lbs</span>
          <span className="hl-datum-divider" aria-hidden="true" />
          <span>{pack.carryClass}</span>
        </div>

        <p className="hl-prose hl-ink-secondary m-0">{pack.summary}</p>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label={`${pack.name} finish colorway`}
            className="flex flex-wrap items-center gap-2"
          >
            {FINISH_OPTIONS.map((option) => {
              const isActive = selectedFinish === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  className="hl-swatch-btn hl-motion-pill-btn hl-focus-light"
                  onClick={() => setFinishForPack(pack.id, option.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`pack-finish-${pack.id}`}
                      className="hl-swatch-active-bg"
                      transition={SPRING_TACTILE}
                      aria-hidden="true"
                    />
                  )}
                  <span className="hl-motion-pill-label">
                    <span
                      className={`hl-swatch-chip ${option.swatchClass}`}
                      aria-hidden="true"
                    />
                    <span>{option.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <button
            type="button"
            className="hl-disclosure-trigger hl-focus-light"
            aria-expanded={isExpanded}
            aria-controls={`specs-${pack.id}`}
            onClick={() => toggleSpec(pack.id)}
          >
            <span>Specs and airline fit</span>
            <motion.span
              className="inline-flex items-center"
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            >
              <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                id={`specs-${pack.id}`}
                key={`specs-body-${pack.id}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                className="overflow-hidden"
              >
                <div className="flex flex-col gap-2 pb-3 pt-1 text-sm hl-ink-secondary">
                  <p className="m-0">
                    <span className="font-medium text-inherit">Closure:</span>{' '}
                    {pack.closureNote}
                  </p>
                  <p className="m-0">
                    <span className="font-medium text-inherit">Hardware:</span>{' '}
                    {pack.hardwareSpec}
                  </p>
                  <ul className="m-0 pl-5 flex flex-col gap-1">
                    {pack.airlineNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pt-1">
          <button
            type="button"
            className={isLead ? 'btn-primary' : 'btn-outline-light'}
            onClick={() => onAddPack(pack, selectedFinish)}
            aria-label={`Add ${pack.name} to bag`}
          >
            Add to bag
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      id="packs"
      className="band-paper hl-section hl-anchor hl-border-b-light"
    >
      <div className="container-hl">
        <div className="hl-section-head">
          <MaskedHeadline
            as="h2"
            text="Three waterproof packs"
            className="hl-h2"
          />
          <MaskedTextBlock delay={0.12}>
            <p className="hl-prose hl-ink-secondary m-0">
              18 oz waxed duck, welded TPU liners, and solid brass across every size.
            </p>
          </MaskedTextBlock>
        </div>

        <div className="hl-packs-grid">
          {/* Asymmetric Lead Flagship Card */}
          <EditorialReveal className="hl-pack-lead-span" yOffset={32}>
            <article className="hl-pack-lead">
              <figure className="m-0">
                <ScrollMediaFrame className="hl-plate-43" parallaxStrength={3}>
                  <MediaSlot
                    slot={PACK_MEDIA_SLOT[leadPack.id]}
                    finishId={getFinish(leadPack.id)}
                    sizes="(max-width: 960px) 100vw, 620px"
                  />
                </ScrollMediaFrame>
              </figure>
              {renderCardBody(leadPack, true)}
            </article>
          </EditorialReveal>

          {/* Secondary Asymmetric Pair */}
          {secondaryPacks.map((pack, index) => (
            <EditorialReveal
              key={pack.id}
              delay={index * 0.12}
              yOffset={32}
              className="flex"
            >
              <article className="hl-pack-card w-full">
                <figure className="m-0">
                  <ScrollMediaFrame
                    className="hl-plate-43"
                    delay={index * 0.08}
                    parallaxStrength={3}
                  >
                    <MediaSlot
                      slot={PACK_MEDIA_SLOT[pack.id]}
                      finishId={getFinish(pack.id)}
                      sizes="(max-width: 960px) 100vw, 560px"
                    />
                  </ScrollMediaFrame>
                </figure>
                {renderCardBody(pack, false)}
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
