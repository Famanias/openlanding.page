'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProductItem } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import { Disclosure } from './Disclosure';
import {
  CurtainPhoto,
  MagneticButton,
  TACTILE_SPRING,
} from './MotionPrimitives';

interface ProductTileProps {
  product: ProductItem;
}

export function ProductTile({ product }: ProductTileProps) {
  const { addToBag } = useEstate();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<number | null>(null);
  const shouldReduce = useReducedMotion() ?? false;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleAdd = () => {
    addToBag(product.id, product.name);
    setJustAdded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false);
      timerRef.current = null;
    }, 1100);
  };

  return (
    <motion.article
      whileHover={shouldReduce ? undefined : { y: -4 }}
      transition={TACTILE_SPRING}
      className="group flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-rule-light bg-paper"
    >
      <CurtainPhoto
        id={product.imageId}
        aspectRatio="3 / 4"
        roundedClassName="rounded-none"
        roundedPx={0}
        parallaxStrength="subtle"
        hoverZoom
      />

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-ink">{product.name}</h3>
            <span className="shrink-0 text-base font-medium text-ink tabular-nums">
              {`$${product.price}`}
            </span>
          </div>

          <div className="mt-4">
            <Disclosure label="Ingredients and batch notes">
              <p className="font-mono text-xs text-ink-muted">{product.volumeSpec}</p>
              <p className="mt-1.5 text-sm text-ink-secondary">{product.batchNote}</p>
            </Disclosure>
          </div>
        </div>

        <MagneticButton
          maxPullPx={5}
          onClick={handleAdd}
          aria-label={`Add ${product.name} to bag`}
          className="la-btn la-btn-accent w-full"
        >
          <AnimatePresence mode="wait" initial={false}>
            {justAdded ? (
              <motion.span
                key="added"
                initial={shouldReduce ? undefined : { opacity: 0, y: 6, scale: 0.92 }}
                animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -6, scale: 0.92 }}
                transition={{ duration: 0.12, ease: 'easeOut' }}
                className="inline-flex items-center gap-1.5"
              >
                <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Added</span>
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={shouldReduce ? undefined : { opacity: 0, y: 6 }}
                animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.12, ease: 'easeOut' }}
              >
                Add to bag
              </motion.span>
            )}
          </AnimatePresence>
        </MagneticButton>
      </div>
    </motion.article>
  );
}
