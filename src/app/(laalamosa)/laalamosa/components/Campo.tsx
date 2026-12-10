'use client';

import React, { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SEASONS, type CampoTabId } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import {
  CurtainPhoto,
  GALLERY_EASE,
  MaskedHeadline,
  PILL_SPRING,
  TACTILE_SPRING,
  VIEWPORT_ONCE,
} from './MotionPrimitives';
import { SpaLedger } from './SpaLedger';

const CAMPO_TABS: { id: CampoTabId; label: string }[] = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'dinner', label: 'Dinner' },
  { id: 'cocktails', label: 'Botanical cocktails' },
];

export function Campo() {
  const { seasonId } = useEstate();
  const [activeTab, setActiveTab] = useState<CampoTabId>('dinner');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const shouldReduce = useReducedMotion() ?? false;

  const activeSeason = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[1];
  const dishes = activeSeason.campoMenus[activeTab];

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % CAMPO_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + CAMPO_TABS.length) % CAMPO_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = CAMPO_TABS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveTab(CAMPO_TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="campo" className="la-anchor la-band-dark py-[var(--space-2xl)]">
      <div className="la-container">
        {/* Act A: Campo and Bar Campo */}
        <div className="grid grid-cols-1 gap-8 min-[60rem]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[60rem]:items-start">
          <div className="min-w-0">
            <CurtainPhoto
              id="campo-dining"
              aspectRatio="4 / 3"
              parallaxStrength="dramatic"
            />
            <p className="mt-2.5 px-1 font-mono text-xs text-dark-ink-muted">
              Plate 07 Rio Grande Valley harvest table
            </p>
          </div>

          <div className="flex min-w-0 flex-col">
            <MaskedHeadline
              as="h2"
              text="Campo and Bar Campo"
              wordsPerChunk={2}
              className="text-dark-ink"
            />
            <motion.p
              initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
              whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: 0.12, ease: GALLERY_EASE }}
              className="mt-3 text-base text-dark-ink-secondary"
            >
              Field-to-fork dining and botanical spirits shaped by {activeSeason.label}.
            </motion.p>

            <div
              role="tablist"
              aria-label="Campo seasonal menu"
              className="mt-6 flex flex-wrap gap-2"
            >
              {CAMPO_TABS.map((tab, index) => {
                const selected = activeTab === tab.id;
                const tabId = `${baseId}-tab-${tab.id}`;
                const panelId = `${baseId}-panel-${tab.id}`;

                return (
                  <motion.button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={panelId}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    whileHover={shouldReduce ? undefined : { y: -1 }}
                    whileTap={shouldReduce ? undefined : { scale: 0.96 }}
                    transition={TACTILE_SPRING}
                    className={`relative min-h-[44px] cursor-pointer overflow-hidden whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-[var(--dur-micro)] ${
                      selected
                        ? 'border-[var(--color-accent-on-dark)] text-dark-ink'
                        : 'border-rule-dark text-dark-ink-muted hover:text-dark-ink'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="campo-menu-tab"
                        transition={PILL_SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-dark-2"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </motion.button>
                );
              })}
            </div>

            {CAMPO_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              const tabId = `${baseId}-tab-${tab.id}`;
              const panelId = `${baseId}-panel-${tab.id}`;

              return (
                <div
                  key={tab.id}
                  id={panelId}
                  role="tabpanel"
                  aria-labelledby={tabId}
                  hidden={!selected}
                  className="mt-5"
                >
                  {selected && (
                    <div className="overflow-hidden rounded-3xl border border-rule-dark bg-dark-2 px-5 py-1">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.ul
                          key={`${activeSeason.id}-${activeTab}`}
                          initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
                          animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                          exit={shouldReduce ? undefined : { opacity: 0, y: -10 }}
                          transition={{ duration: 0.32, ease: GALLERY_EASE }}
                          className="m-0 list-none divide-y divide-rule-dark p-0"
                        >
                          {dishes.map((dish, idx) => (
                            <motion.li
                              key={dish}
                              initial={shouldReduce ? undefined : { opacity: 0, y: 8 }}
                              animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.36,
                                delay: idx * 0.05,
                                ease: GALLERY_EASE,
                              }}
                              className="py-3.5 text-base text-dark-ink"
                            >
                              {dish}
                            </motion.li>
                          ))}
                        </motion.ul>
                      </AnimatePresence>
                    </div>
                  )}
                </div>
              );
            })}

            <p className="mt-4 px-1 text-sm text-dark-ink-muted">Campo open daily</p>
          </div>
        </div>

        {/* Act B: Hacienda Spa, Amenities, and Seasonal Offers */}
        <SpaLedger />
      </div>
    </section>
  );
}
