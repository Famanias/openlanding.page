'use client';

import React, { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PRODUCTS } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import { Dialog } from './Dialog';
import {
  GALLERY_EASE,
  MagneticButton,
  RollingNumber,
  TACTILE_SPRING,
} from './MotionPrimitives';

export function BagDrawer() {
  const {
    bagDrawerOpen,
    closeBagDrawer,
    bagItems,
    bagTotals,
    giftWrap,
    setGiftWrap,
    changeBagQty,
    removeFromBag,
  } = useEstate();

  const shouldReduce = useReducedMotion() ?? false;
  const [orderPrepared, setOrderPrepared] = useState(false);

  const handleClose = () => {
    setOrderPrepared(false);
    closeBagDrawer();
  };

  const enrichedItems = bagItems
    .map((line) => {
      const product = PRODUCTS.find((p) => p.id === line.productId);
      return product ? { line, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <Dialog open={bagDrawerOpen} onClose={handleClose} title="Order summary" variant="drawer">
      {/* Free ground shipping progress meter */}
      <div className="rounded-2xl border border-rule-light bg-paper-2 p-4">
        <div className="flex items-baseline justify-between gap-2 text-sm">
          <span className="font-medium text-ink">Complimentary ground shipping</span>
          <span className="font-medium text-ink tabular-nums">
            <RollingNumber value={`$${bagTotals.subtotal}`} />
            {` / $${bagTotals.freeShippingThreshold}`}
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Progress toward $75 complimentary ground shipping"
          aria-valuemin={0}
          aria-valuemax={bagTotals.freeShippingThreshold}
          aria-valuenow={Math.min(bagTotals.subtotal, bagTotals.freeShippingThreshold)}
          className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-paper-3"
        >
          <motion.div
            animate={{ width: `${bagTotals.shippingProgressPercent}%` }}
            transition={{ duration: 0.45, ease: GALLERY_EASE }}
            className="h-full rounded-full bg-accent"
          />
        </div>
        <p className="mt-2 text-xs text-ink-secondary tabular-nums">
          {bagTotals.qualifiesForFreeShipping
            ? 'Qualifies for complimentary ground shipping.'
            : `Add $${bagTotals.remainingForFreeShipping} more for complimentary ground shipping.`}
        </p>
      </div>

      {enrichedItems.length === 0 ? (
        <div className="mt-6 border-t border-rule-light pt-6">
          <p className="text-base text-ink-secondary">
            Your farm bag is empty. Explore the 1934 Dairy Barn Farm Shop to add goods.
          </p>
          <a
            href="#farm-shop"
            onClick={closeBagDrawer}
            className="la-btn la-btn-outline mt-4 inline-flex no-underline"
          >
            Browse Farm Shop
          </a>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-5">
          <ul className="m-0 list-none divide-y divide-rule-light border-y border-rule-light p-0">
            <AnimatePresence initial={false}>
              {enrichedItems.map(({ line, product }) => (
                <motion.li
                  key={product.id}
                  layout={!shouldReduce}
                  initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
                  animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                  exit={shouldReduce ? undefined : { opacity: 0, x: 24 }}
                  transition={{ duration: 0.3, ease: GALLERY_EASE }}
                  className="flex flex-col gap-3 py-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-base font-medium text-ink">{product.name}</div>
                      <div className="font-mono text-xs text-ink-muted">{product.volumeSpec}</div>
                    </div>
                    <div className="shrink-0 text-base font-medium text-ink tabular-nums">
                      <RollingNumber value={`$${product.price * line.quantity}`} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center overflow-hidden rounded-full border border-border-control">
                      <motion.button
                        type="button"
                        whileTap={shouldReduce ? undefined : { scale: 0.88 }}
                        transition={TACTILE_SPRING}
                        onClick={() => {
                          changeBagQty(product.id, -1, product.name);
                          setOrderPrepared(false);
                        }}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center bg-transparent text-ink transition-colors duration-[var(--dur-micro)] hover:bg-paper-2"
                      >
                        <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
                      </motion.button>
                      <span
                        aria-label={`Quantity of ${product.name}`}
                        className="min-w-[2.5rem] text-center text-sm font-medium text-ink tabular-nums"
                      >
                        <RollingNumber value={line.quantity} />
                      </span>
                      <motion.button
                        type="button"
                        whileTap={shouldReduce ? undefined : { scale: 0.88 }}
                        transition={TACTILE_SPRING}
                        onClick={() => {
                          changeBagQty(product.id, 1, product.name);
                          setOrderPrepared(false);
                        }}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center bg-transparent text-ink transition-colors duration-[var(--dur-micro)] hover:bg-paper-2"
                      >
                        <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
                      </motion.button>
                    </div>

                    <MagneticButton
                      maxPullPx={3.5}
                      onClick={() => {
                        removeFromBag(product.id, product.name);
                        setOrderPrepared(false);
                      }}
                      aria-label={`Remove ${product.name} from bag`}
                      className="la-btn la-btn-outline !min-h-[44px] !min-w-[44px] !px-2.5"
                    >
                      <Trash2 size={16} strokeWidth={1.5} aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-ink">
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => {
                setGiftWrap(e.target.checked);
                setOrderPrepared(false);
              }}
              className="h-4 w-4 shrink-0 accent-[var(--color-accent)]"
            />
            <span>Include complimentary linen gift wrap</span>
          </label>

          <div className="rounded-2xl border border-rule-light bg-paper-2 p-4 text-sm">
            <div className="flex justify-between gap-3 py-1">
              <span className="text-ink-secondary">
                {`Items (${bagTotals.itemCount})`}
              </span>
              <span className="font-medium text-ink tabular-nums">
                <RollingNumber value={`$${bagTotals.subtotal}`} />
              </span>
            </div>
            <div className="flex justify-between gap-3 py-1">
              <span className="text-ink-secondary">Ground shipping</span>
              <span className="text-ink">
                {bagTotals.qualifiesForFreeShipping ? 'Complimentary' : 'Calculated at shop'}
              </span>
            </div>
            <div className="mt-2 flex justify-between gap-3 border-t border-rule-light pt-2.5 text-base font-medium text-ink">
              <span>Subtotal</span>
              <RollingNumber value={`$${bagTotals.subtotal}`} />
            </div>
          </div>

          <MagneticButton
            maxPullPx={5}
            onClick={() => setOrderPrepared(true)}
            className="la-btn la-btn-accent w-full"
          >
            Prepare order
          </MagneticButton>

          <div aria-live="polite" className="min-h-[1.5em]">
            <AnimatePresence>
              {orderPrepared && (
                <motion.div
                  key="order-ready"
                  initial={shouldReduce ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: GALLERY_EASE }}
                  className="rounded-2xl border border-rule-light bg-paper-2 p-4 text-sm text-ink"
                >
                  <p className="font-medium text-ink">Order summary ready</p>
                  <p className="mt-1.5 text-ink-secondary tabular-nums">
                    {`${bagTotals.itemCount} ${
                      bagTotals.itemCount === 1 ? 'item' : 'items'
                    }, $${bagTotals.subtotal} subtotal${
                      giftWrap ? ', with complimentary linen gift wrap' : ''
                    }.`}
                  </p>
                  <p className="mt-1.5 text-xs text-ink-muted">
                    Nothing has been charged or ordered. This is a preview order summary for the 1934
                    Dairy Barn Farm Shop.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </Dialog>
  );
}
