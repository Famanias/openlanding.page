'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, X } from 'lucide-react';
import { BagItem, computeBagTotals } from '../../lib/headlandLogic';
import { WAX_TIN_THRESHOLD } from '../../data/headlandData';
import { EDITORIAL_EASE, RollingNumber } from './MotionPrimitives';

interface PackBagDrawerProps {
  open: boolean;
  items: BagItem[];
  promoApplied?: boolean;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export function PackBagDrawer({
  open,
  items,
  promoApplied = false,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: PackBagDrawerProps) {
  const [showOrderPreview, setShowOrderPreview] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const totals = computeBagTotals(items, promoApplied);

  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
    }
  }, [open]);

  const handleClose = () => {
    setShowOrderPreview(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="pack-bag-portal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
        >
          <motion.div
            className="hl-drawer-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            onClick={handleClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-title"
            className="hl-drawer"
            data-endpoint=""
            data-testid="pack-bag-drawer"
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
          >
            <div className="hl-drawer-head">
              <h2 id="bag-title" className="hl-h3 hl-tabular">
                Pack bag ({totals.itemCount})
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                className="hl-stepper-btn hl-focus-light"
                aria-label="Close pack bag"
                onClick={handleClose}
              >
                <X size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* $350 Complimentary Martexin Wax Tin Progress Meter */}
            <div
              className="px-6 py-4 band-paper-2 hl-border-b-light flex flex-col gap-2"
              aria-live="polite"
            >
              <div className="text-sm font-medium hl-tabular">
                {totals.waxTinUnlocked
                  ? 'Complimentary 4 oz Martexin Wax Tin included'
                  : `Add $${totals.waxTinRemaining} more for a complimentary 4 oz Martexin Wax Tin`}
              </div>
              <div
                role="progressbar"
                aria-label="Complimentary Martexin Wax Tin threshold"
                aria-valuemin={0}
                aria-valuemax={WAX_TIN_THRESHOLD}
                aria-valuenow={Math.min(totals.subtotal, WAX_TIN_THRESHOLD)}
                className="hl-progress-track"
              >
                <motion.div
                  className="hl-progress-fill"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: totals.waxTinProgressPct / 100 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                />
              </div>
            </div>

            <div className="hl-drawer-body">
              <AnimatePresence mode="wait">
                {showOrderPreview ? (
                  <motion.div
                    key="order-preview"
                    className="hl-demo-box flex flex-col gap-4"
                    aria-live="polite"
                    data-testid="bag-demo-summary"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  >
                    <div className="flex flex-col gap-1">
                      <h3 className="hl-h3">
                        Pack bag summary (demo preview, not sent)
                      </h3>
                      <p className="text-sm hl-ink-secondary m-0">
                        No order or dispatch request was sent because no backend
                        endpoint is configured yet.
                      </p>
                    </div>

                    <ul className="m-0 p-0 list-none flex flex-col gap-2 py-3 hl-border-t-light hl-border-b-light text-sm hl-tabular">
                      {items.map((item) => (
                        <li
                          key={item.key}
                          className="flex justify-between gap-2"
                        >
                          <span>
                            {item.quantity} × {item.name}
                            {item.finishLabel ? ` (${item.finishLabel})` : ''}
                          </span>
                          <span className="font-medium">
                            ${item.unitPrice * item.quantity}
                          </span>
                        </li>
                      ))}
                      {totals.waxTinUnlocked && (
                        <li className="flex justify-between gap-2 hl-ink-muted">
                          <span>Complimentary 4 oz Martexin Wax Tin</span>
                          <span>$0</span>
                        </li>
                      )}
                      {totals.discountAmount > 0 && totals.discountLabel && (
                        <li className="flex justify-between gap-2">
                          <span>{totals.discountLabel}</span>
                          <span>-${totals.discountAmount}</span>
                        </li>
                      )}
                      <li className="flex justify-between gap-2 font-medium pt-2 hl-border-t-light">
                        <span>Estimated total</span>
                        <span>${totals.finalTotal}</span>
                      </li>
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="btn-outline-light"
                        onClick={() => {
                          setShowOrderPreview(false);
                          onClearBag();
                        }}
                      >
                        Reset
                      </button>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          setShowOrderPreview(false);
                          onClose();
                        }}
                      >
                        Continue browsing
                      </button>
                    </div>
                  </motion.div>
                ) : items.length === 0 ? (
                  <motion.div
                    key="empty-bag"
                    className="flex flex-col gap-4 py-8"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  >
                    <h3 className="hl-h3">Your pack bag is empty</h3>
                    <p className="hl-prose hl-ink-secondary m-0 text-sm">
                      Claim 15% off any waterproof pack plus a complimentary 4
                      oz Martexin Wax Tin.
                    </p>
                    <div>
                      <a
                        href="#offer"
                        className="btn-primary"
                        onClick={handleClose}
                      >
                        Claim 15% off
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.ul
                    key="bag-items"
                    className="m-0 p-0 list-none flex flex-col divide-y divide-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  >
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.key}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24, height: 0 }}
                          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                          className="py-4 first:pt-0 hl-border-b-light flex flex-col gap-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="font-medium">{item.name}</div>
                              {item.finishLabel && (
                                <div className="text-sm hl-ink-muted">
                                  {item.finishLabel}
                                </div>
                              )}
                            </div>
                            <div className="font-medium hl-tabular shrink-0">
                              <RollingNumber
                                value={item.unitPrice * item.quantity}
                                prefix="$"
                                immediate
                                duration={0.4}
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                className="hl-stepper-btn hl-focus-light"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.key, -1)}
                              >
                                <Minus
                                  size={16}
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </button>
                              <span className="min-w-6 text-center font-medium hl-tabular">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                className="hl-stepper-btn hl-focus-light"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.key, 1)}
                              >
                                <Plus
                                  size={16}
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </button>
                            </div>

                            <button
                              type="button"
                              className="link-inline-light text-sm bg-transparent border-0 cursor-pointer p-0"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Remove ${item.name} from bag`}
                            >
                              Remove
                            </button>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {items.length > 0 && !showOrderPreview && (
              <div
                className="hl-drawer-foot flex flex-col gap-3"
                aria-live="polite"
              >
                <div className="flex flex-col gap-1.5 text-sm hl-tabular">
                  <div className="flex justify-between">
                    <span className="hl-ink-muted">Subtotal</span>
                    <RollingNumber
                      value={totals.subtotal}
                      prefix="$"
                      immediate
                      duration={0.45}
                    />
                  </div>
                  {totals.discountAmount > 0 && totals.discountLabel && (
                    <div className="flex justify-between">
                      <span className="hl-ink-muted">
                        {totals.discountLabel}
                      </span>
                      <span className="font-medium">
                        <RollingNumber
                          value={totals.discountAmount}
                          prefix="-$"
                          immediate
                          duration={0.45}
                        />
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-medium pt-2 hl-border-t-light">
                    <span>Estimated total</span>
                    <RollingNumber
                      value={totals.finalTotal}
                      prefix="$"
                      immediate
                      duration={0.45}
                      data-testid="bag-final-total"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-primary w-full"
                  onClick={() => setShowOrderPreview(true)}
                >
                  Review order summary
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
