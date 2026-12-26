'use client';

import { Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CRAFT_STEPS,
  FITSHEET_STEPS,
} from '../../data/latahData';
import { LatahFilm, LatahPicture } from './LatahMedia';
import {
  CurtainRevealFrame,
  EDITORIAL_EASE,
  EDITORIAL_ITEM_VARIANTS,
  EDITORIAL_STAGGER_VARIANTS,
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
  ParallaxMediaFrame,
  SPRING_TACTILE,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

interface StageSpokaneSectionProps {
  includeFitSheetInBag: boolean;
  onToggleFitSheetInBag: () => void;
}

export function StageSpokaneSection({
  includeFitSheetInBag,
  onToggleFitSheetInBag,
}: StageSpokaneSectionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section id="spokane" className="anchored-section surface-paper-2 stage-band">
      <div className="latah-container">
        <div className="stage-rule-animated">
          <HairlineRule tone="light" thickness={2} />

          <div className="stage-header">
            <MaskedHeadline as="h2" lines={['3.0 Craft and fit in Spokane']} />
            <EditorialReveal delay={0.14} y={16}>
              <p className="stage-lead-light prose-measure">
                Four bench stations and free mail-in sizing before we cut leather.
              </p>
            </EditorialReveal>
          </div>

          {/* F4 Four-Step Spokane Bench Sequence */}
          <motion.div
            className="craft-grid"
            variants={EDITORIAL_STAGGER_VARIANTS}
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            {CRAFT_STEPS.map((step, index) => (
              <motion.article
                key={step.number}
                variants={EDITORIAL_ITEM_VARIANTS}
                className="craft-step"
              >
                {step.hasFilm ? (
                  <CurtainRevealFrame
                    delay={index * 0.08}
                    veilSurface="paper-2"
                    className="craft-media-shell"
                  >
                    <LatahFilm
                      filmId="step-lasting-pull"
                      surface="light"
                      sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 46vw, 23vw"
                      showCaption={false}
                    />
                  </CurtainRevealFrame>
                ) : (
                  <ParallaxMediaFrame
                    className="media-frame-light ratio-4-3 craft-media-shell"
                    delay={index * 0.08}
                    parallaxDistance={14}
                    veilSurface="paper-2"
                  >
                    <LatahPicture
                      id={step.mediaId}
                      priority={true}
                      sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 46vw, 23vw"
                      surface="light"
                    />
                  </ParallaxMediaFrame>
                )}
                <span className="craft-step-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p className="ink-secondary">{step.description}</p>
              </motion.article>
            ))}
          </motion.div>

          {/* 5 / 7 Showroom & 3-Step Mail-In Fit-Sheet Guide */}
          <div className="showroom-block showroom-block-animated">
            <HairlineRule tone="light" thickness={1} delay={0.08} className="showroom-divider" />

            <div className="split-5-7">
              <EditorialReveal className="flex flex-col gap-3" y={24}>
                <ParallaxMediaFrame
                  className="media-frame-light media-frame-featured ratio-4-3"
                  parallaxDistance={18}
                  veilSurface="paper-2"
                >
                  <LatahPicture
                    id="atelier-spokane"
                    priority={true}
                    sizes="(max-width: 60rem) 100vw, 40vw"
                    surface="light"
                  />
                </ParallaxMediaFrame>
                <div className="flex flex-col gap-1">
                  <p className="font-medium ink-primary">
                    6510 E Sprague Ave, Spokane Valley, WA
                  </p>
                  <p className="text-sm ink-muted">
                    Showroom open Mon–Sat
                  </p>
                </div>
              </EditorialReveal>

              <div className="flex flex-col">
                <MaskedHeadline as="h3" lines={['Free mail-in Fit-Sheet (+$0)']} />
                <EditorialReveal delay={0.12} y={14}>
                  <p className="prose-measure mt-2 ink-secondary">
                    Complimentary paper sizing kit shipped with any custom build to lock in width before cutting.
                  </p>
                </EditorialReveal>

                <motion.ol
                  className="fitsheet-steps"
                  variants={EDITORIAL_STAGGER_VARIANTS}
                  initial={reducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                >
                  {FITSHEET_STEPS.map((item) => (
                    <motion.li
                      key={item.step}
                      variants={EDITORIAL_ITEM_VARIANTS}
                      className="fitsheet-step-item"
                    >
                      <span className="craft-step-num">{item.step}</span>
                      <span className="font-medium ink-primary">
                        {item.title}
                      </span>
                      <span className="text-sm ink-secondary">
                        {item.detail}
                      </span>
                    </motion.li>
                  ))}
                </motion.ol>

                <EditorialReveal delay={0.18} y={12} className="flex flex-wrap gap-3">
                  <motion.button
                    type="button"
                    aria-pressed={includeFitSheetInBag}
                    onClick={onToggleFitSheetInBag}
                    whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                    transition={SPRING_TACTILE}
                    className="btn-base btn-primary-light"
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      {includeFitSheetInBag && (
                        <motion.span
                          key="fitsheet-check"
                          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -18 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
                          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                          className="inline-flex items-center"
                        >
                          <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <span>
                      {includeFitSheetInBag
                        ? 'Free Fit-Sheet included'
                        : 'Include free Fit-Sheet'}
                    </span>
                  </motion.button>
                </EditorialReveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
