'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CRAFT_LAYERS } from '../../data/headlandData';
import { MediaSlotKey } from '../../data/mediaManifest';
import { MediaSlot } from './MediaSlot';
import {
  EditorialReveal,
  HairlineDraw,
  MaskedHeadline,
  MaskedTextBlock,
  SPRING_TACTILE,
  ScrollMediaFrame,
} from './MotionPrimitives';

export function CraftAnatomy() {
  const [activeLayerId, setActiveLayerId] = useState<string>(
    CRAFT_LAYERS[0].id
  );

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = CRAFT_LAYERS.map((layer) =>
      document.getElementById(layer.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0 && visible[0].target.id) {
          setActiveLayerId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToLayer = (id: string) => {
    setActiveLayerId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="craft"
      className="band-dark hl-section hl-anchor hl-border-b-dark"
    >
      <div className="container-hl">
        <div className="hl-craft-grid">
          <div className="hl-craft-sticky">
            <div className="flex flex-col gap-3">
              <MaskedHeadline
                as="h2"
                text="Four weatherproof layers"
                className="hl-h2"
              />
              <MaskedTextBlock delay={0.12}>
                <p className="hl-prose hl-dark-secondary m-0">
                  Cut, welded, and riveted so any worn part can be replaced on a bench.
                </p>
              </MaskedTextBlock>
            </div>

            <nav aria-label="Craft anatomy layers" className="flex flex-col gap-1">
              {CRAFT_LAYERS.map((layer) => {
                const isActive = activeLayerId === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    className="hl-craft-step-btn hl-motion-pill-btn hl-focus-dark"
                    onClick={() => scrollToLayer(layer.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="craft-active-step"
                        className="hl-craft-step-bg"
                        transition={SPRING_TACTILE}
                        aria-hidden="true"
                      />
                    )}
                    <span className="hl-motion-pill-label hl-motion-pill-label-start">
                      <span className="hl-tabular text-sm">
                        {layer.indexLabel}
                      </span>
                      <span>{layer.title}</span>
                    </span>
                  </button>
                );
              })}
            </nav>

            <div>
              <a href="#offer" className="link-inline-dark">
                Claim 15% off your pack
              </a>
            </div>
          </div>

          <div className="hl-craft-plates">
            {CRAFT_LAYERS.map((layer) => (
              <EditorialReveal key={layer.id} yOffset={34}>
                <article
                  id={layer.id}
                  className="surface-dark-2 hl-craft-plate-card hl-anchor"
                >
                  <figure className="m-0">
                    <ScrollMediaFrame
                      className="hl-plate-43-dark"
                      parallaxStrength={3.2}
                    >
                      <MediaSlot
                        slot={layer.id as MediaSlotKey}
                        sizes="(max-width: 960px) 100vw, 680px"
                      />
                    </ScrollMediaFrame>
                  </figure>

                  <div className="flex flex-col gap-3">
                    <MaskedHeadline
                      as="h3"
                      text={layer.title}
                      className="hl-h3"
                      stagger={0.045}
                    />
                    <p className="hl-prose hl-dark-secondary m-0">
                      {layer.summary}
                    </p>
                  </div>

                  <HairlineDraw tone="dark" delay={0.08} />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm hl-dark-muted">
                        {layer.specLeftLabel}
                      </div>
                      <div className="text-sm font-medium hl-tabular mt-1">
                        {layer.specLeftValue}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm hl-dark-muted">
                        {layer.specRightLabel}
                      </div>
                      <div className="text-sm font-medium hl-tabular mt-1">
                        {layer.specRightValue}
                      </div>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
