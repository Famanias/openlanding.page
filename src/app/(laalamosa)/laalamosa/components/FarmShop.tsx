'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PRODUCTS,
  SHOP_CATEGORIES,
  type ShopCategoryId,
} from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import {
  GALLERY_EASE,
  MaskedHeadline,
  PILL_SPRING,
  TACTILE_SPRING,
  VIEWPORT_ONCE,
} from './MotionPrimitives';
import { ProductTile } from './ProductTile';

export function FarmShop() {
  const [category, setCategory] = useState<ShopCategoryId>('all');
  const { bagAnnouncement } = useEstate();
  const shouldReduce = useReducedMotion() ?? false;

  const filteredProducts =
    category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  const countMessage = `${filteredProducts.length} ${
    filteredProducts.length === 1 ? 'good' : 'goods'
  }`;

  return (
    <section id="farm-shop" className="la-anchor bg-paper-2 py-[var(--space-3xl)]">
      <div className="la-container">
        <MaskedHeadline
          as="h2"
          text="The 1934 Dairy Barn Farm Shop"
          wordsPerChunk={3}
          className="text-ink"
        />
        <motion.p
          initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, delay: 0.12, ease: GALLERY_EASE }}
          className="mt-3 text-base text-ink-secondary"
        >
          Open daily 8 AM to 6 PM. Complimentary ground shipping on orders of $75 or more.
        </motion.p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Farm shop categories" className="flex flex-wrap gap-2">
            {SHOP_CATEGORIES.map((cat) => {
              const isActive = category === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(cat.id)}
                  whileHover={shouldReduce ? undefined : { y: -1 }}
                  whileTap={shouldReduce ? undefined : { scale: 0.96 }}
                  transition={TACTILE_SPRING}
                  className="la-selector-btn"
                >
                  {isActive && (
                    <motion.span
                      layoutId="shop-category-pill"
                      transition={PILL_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </motion.button>
              );
            })}
          </div>

          <p aria-live="polite" className="text-sm text-ink-muted tabular-nums">
            {countMessage}
          </p>
        </div>

        <div aria-live="polite" className="sr-only">
          {bagAnnouncement}
        </div>

        <motion.div
          layout={!shouldReduce}
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-[repeat(2,minmax(0,1fr))] min-[60rem]:grid-cols-[repeat(3,minmax(0,1fr))]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout={!shouldReduce}
                initial={shouldReduce ? undefined : { opacity: 0, y: 20, scale: 0.96 }}
                animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: GALLERY_EASE,
                }}
                className="flex min-w-0"
              >
                <ProductTile product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
