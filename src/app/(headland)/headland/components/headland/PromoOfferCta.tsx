'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  FINISH_OPTIONS,
  FinishId,
  PACKS,
  PackSpec,
} from '../../data/headlandData';
import { computePromoPrice } from '../../lib/headlandLogic';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  HairlineDraw,
  MaskedHeadline,
  MaskedTextBlock,
  RollingNumber,
  SPRING_TACTILE,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

interface PromoOfferCtaProps {
  initialFinish: FinishId;
  onClaimOfferPack: (pack: PackSpec, finishId: FinishId) => void;
}

const OFFER_PERKS = [
  'Save 15% automatically at bag checkout, no code needed',
  'Complimentary 4 oz Martexin Wax Tin ($18 value) included',
  '45-day rain trial and free lifetime Portland and Aberdeen repair',
];

export function PromoOfferCta({
  initialFinish,
  onClaimOfferPack,
}: PromoOfferCtaProps) {
  const [selectedPackId, setSelectedPackId] =
    useState<PackSpec['id']>('harbor-38l');
  const [selectedFinish, setSelectedFinish] = useState<FinishId>(initialFinish);

  const activePack =
    PACKS.find((pack) => pack.id === selectedPackId) ?? PACKS[0];
  const pricing = computePromoPrice(activePack.price);

  return (
    <section
      id="offer"
      className="band-paper-2 hl-section hl-anchor hl-border-b-light"
    >
      <div className="container-hl">
        <EditorialReveal yOffset={34} scaleFrom={0.985}>
          <div className="hl-promo-card">
            <div className="hl-promo-grid">
              <div className="flex flex-col gap-5 min-w-0">
                <MaskedTextBlock delay={0.04}>
                  <p className="hl-promo-eyebrow">First crossing offer</p>
                </MaskedTextBlock>
                <MaskedHeadline
                  as="h2"
                  text="Take 15% off your pack, plus a free wax tin"
                  className="hl-h2"
                  delay={0.08}
                  stagger={0.045}
                />
                <MaskedTextBlock delay={0.2}>
                  <p className="hl-prose hl-ink-secondary m-0">
                    Built once in 18 oz waxed duck and welded TPU. Claim your
                    crossing bundle today and try it in real weather for 45 days.
                  </p>
                </MaskedTextBlock>

                <HairlineDraw delay={0.18} />

                <ul className="m-0 p-0 list-none flex flex-col gap-3 text-sm">
                  {OFFER_PERKS.map((perk, idx) => (
                    <motion.li
                      key={perk}
                      className="flex items-start gap-2.5"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.48,
                        delay: 0.22 + idx * 0.08,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <Check
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="shrink-0 mt-0.5 hl-accent-text"
                      />
                      <span>{perk}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <EditorialReveal
                delay={0.14}
                yOffset={22}
                className="min-w-0"
              >
                <div
                  className="hl-promo-picker"
                  data-testid="promo-offer-picker"
                >
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium m-0">Choose your pack</p>
                    <div
                      role="group"
                      aria-label="Choose pack for first crossing offer"
                      className="flex flex-col gap-2"
                    >
                      {PACKS.map((pack) => {
                        const packPromo = computePromoPrice(pack.price);
                        const isSelected = pack.id === activePack.id;
                        return (
                          <button
                            key={pack.id}
                            type="button"
                            aria-pressed={isSelected}
                            className="hl-promo-pack-btn hl-motion-pill-btn hl-focus-light"
                            onClick={() => setSelectedPackId(pack.id)}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="promo-pack-active"
                                className="hl-promo-active-ring"
                                transition={SPRING_TACTILE}
                                aria-hidden="true"
                              />
                            )}
                            <span className="hl-motion-pill-label hl-motion-pill-label-between">
                              <span className="flex flex-col min-w-0">
                                <span className="font-medium">{pack.name}</span>
                                <span className="text-xs hl-ink-muted hl-tabular">
                                  {pack.dimensionsIn}
                                </span>
                              </span>
                              <span className="flex items-baseline gap-2 shrink-0 hl-tabular">
                                <span className="text-sm hl-promo-strike">
                                  ${pack.price}
                                </span>
                                <span className="font-medium">
                                  ${packPromo.promoPrice}
                                </span>
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium m-0">Finish</p>
                    <div
                      role="group"
                      aria-label="Choose finish for first crossing offer"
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
                            onClick={() => setSelectedFinish(option.id)}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="promo-finish-pill"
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

                  <div className="flex flex-col gap-1.5 pt-3 hl-border-t-light text-sm hl-tabular">
                    <div className="flex justify-between">
                      <span className="hl-ink-muted">
                        First crossing savings (15%)
                      </span>
                      <span className="font-medium hl-accent-text">
                        <RollingNumber
                          value={pricing.savings}
                          prefix="-$"
                          duration={0.65}
                        />
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="hl-ink-muted">4 oz Martexin Wax Tin</span>
                      <span className="font-medium hl-accent-text">Free</span>
                    </div>
                    <div className="flex justify-between text-base font-medium pt-2 hl-border-t-light">
                      <span>Offer total</span>
                      <RollingNumber
                        value={pricing.promoPrice}
                        prefix="$"
                        duration={0.7}
                        data-testid="promo-offer-total"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-primary w-full hl-ledger-btn"
                    onClick={() => onClaimOfferPack(activePack, selectedFinish)}
                  >
                    <span>Claim 15% off and add to bag</span>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="hl-ledger-arrow"
                    />
                  </button>

                  <p className="text-xs hl-ink-muted text-center m-0">
                    Ships from Portland, Maine. Free returns for 45 days.
                  </p>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
