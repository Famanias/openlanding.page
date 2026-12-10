'use client';

import { motion } from 'motion/react';
import { FINISH_OPTIONS, FinishId, PACKS } from '../../data/headlandData';
import { MediaSlot } from './MediaSlot';
import {
  EDITORIAL_EASE,
  HairlineDraw,
  MaskedHeadline,
  MaskedTextBlock,
  RollingNumber,
  SPRING_TACTILE,
  ScrollMediaFrame,
} from './MotionPrimitives';

interface HeroFoldProps {
  activeFinish: FinishId;
  onSelectFinish: (finish: FinishId) => void;
  onQuickAddHeroPack: () => void;
}

export function HeroFold({
  activeFinish,
  onSelectFinish,
  onQuickAddHeroPack,
}: HeroFoldProps) {
  const harborPack = PACKS[0];

  return (
    <section id="top" className="band-paper hl-hero hl-anchor">
      <div className="container-hl">
        <div className="hl-hero-top">
          <div className="flex flex-col gap-4 min-w-0">
            <MaskedHeadline
              as="h1"
              text="Built for wet crossings"
              className="hl-h1"
              immediate
              delay={0.04}
              stagger={0.06}
            />
            <MaskedTextBlock immediate delay={0.22}>
              <p className="hl-prose hl-ink-secondary m-0">
                18 oz waxed canvas, RF-welded TPU, lifetime repair.
              </p>
            </MaskedTextBlock>
            <motion.div
              className="flex flex-wrap items-center gap-3 pt-1"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.3, ease: EDITORIAL_EASE }}
            >
              <a href="#packs" className="btn-primary">
                Shop packs
              </a>
              <a href="#craft" className="btn-outline-light">
                Craft anatomy
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hl-hero-stat-col"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: EDITORIAL_EASE }}
          >
            <p
              className="hl-stat-display"
              aria-label="12,000 millimeters hydrostatic head"
            >
              <RollingNumber
                value={12000}
                suffix=" mm"
                startFrom={2400}
                duration={1.15}
                delay={0.18}
                immediate
              />
            </p>
            <MaskedTextBlock immediate delay={0.26}>
              <p className="text-sm hl-ink-secondary m-0 max-w-xs">
                Hydrostatic head across waxed duck and welded TPU
              </p>
            </MaskedTextBlock>
            <HairlineDraw immediate delay={0.34} className="mt-1" />
            <motion.div
              className="flex flex-wrap items-center gap-4 pt-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.38, ease: EDITORIAL_EASE }}
            >
              <span className="text-sm font-medium hl-tabular">
                18 oz shelter duck
              </span>
              <span className="hl-datum-divider" aria-hidden="true" />
              <span className="text-sm font-medium hl-tabular">
                8 SPI #69 nylon
              </span>
            </motion.div>
          </motion.div>
        </div>

        <figure className="hl-hero-plate-wrap m-0">
          <ScrollMediaFrame
            className="hl-hero-plate-frame"
            immediate
            delay={0.2}
            parallaxStrength={3.5}
          >
            <MediaSlot
              slot="hero-weekender"
              finishId={activeFinish}
              priority
              sizes="(max-width: 768px) 100vw, 1280px"
            />
          </ScrollMediaFrame>

          <motion.figcaption
            className="hl-hero-rail"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE }}
          >
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-medium">{harborPack.name}</span>
              <span className="font-medium hl-tabular">${harborPack.price}</span>
              <span className="text-sm hl-ink-muted hl-tabular">
                {harborPack.dimensionsIn}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Hero finish colorway"
                className="flex flex-wrap items-center gap-2"
              >
                {FINISH_OPTIONS.map((option) => {
                  const isActive = activeFinish === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isActive}
                      className="hl-swatch-btn hl-motion-pill-btn hl-focus-light"
                      onClick={() => onSelectFinish(option.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-finish-pill"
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

              <button
                type="button"
                className="btn-outline-light"
                onClick={onQuickAddHeroPack}
              >
                Add to bag
              </button>
            </div>
          </motion.figcaption>
        </figure>
      </div>
    </section>
  );
}
