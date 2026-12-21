'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Minus, Plus, Printer, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  BagItem,
  calculateBagSummary,
  createOrderReceipt,
  FREE_DELIVERY_THRESHOLD,
  OrderReceipt,
  UPSELL_PUCK_PACK,
} from '../lib/cart';

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: BagItem[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onAddUpsell: () => void;
  onClearBag: () => void;
}

export function BagDrawer({
  open,
  onClose,
  items,
  onIncrement,
  onDecrement,
  onRemove,
  onAddUpsell,
  onClearBag,
}: BagDrawerProps) {
  const [checkoutStage, setCheckoutStage] = useState<'bag' | 'processing' | 'confirmed'>('bag');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const summary = calculateBagSummary(items);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleCheckout = () => {
    if (items.length === 0 || checkoutStage !== 'bag') return;
    setCheckoutStage('processing');
    const nextReceipt = createOrderReceipt(items);
    window.setTimeout(() => {
      setReceipt(nextReceipt);
      setCheckoutStage('confirmed');
      onClearBag();
    }, 620);
  };

  const handleCloseDrawer = () => {
    if (checkoutStage === 'confirmed') {
      setCheckoutStage('bag');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 flex justify-end ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Backdrop Scrim */}
      <div
        onClick={handleCloseDrawer}
        className={`absolute inset-0 bg-[#171110]/58 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-Over Panel (clip-path inset reveal) */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        data-open={open}
        className="bag-drawer-panel relative z-10 w-full max-w-md h-full bg-[#F7F3EB] text-[#171110] flex flex-col shadow-2xl border-l border-[#171110]/14"
      >
        {/* Espresso Header */}
        <div className="bg-[#171110] text-[#FAF6EE] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#B98332]" strokeWidth={1.6} aria-hidden="true" />
            <h2 className="font-display text-xl tracking-[-0.01em]">
              {checkoutStage === 'confirmed' ? 'Order Confirmed' : 'Your Bag'}
            </h2>
            {checkoutStage !== 'confirmed' && (
              <span className="font-mono text-xs text-[#FAF6EE]/65 tabular-nums">
                ({summary.itemCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center text-[#FAF6EE]/80 hover:text-[#FAF6EE] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free White-Glove Delivery Progress Bar */}
        {checkoutStage !== 'confirmed' && (
          <div className="px-6 py-3.5 bg-[#ECE6DA] border-b border-[#171110]/12">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums mb-2">
              {summary.qualifiesForFreeDelivery ? (
                <span className="text-[#2A5E4B] font-semibold">
                  FREE WHITE-GLOVE DELIVERY UNLOCKED
                </span>
              ) : (
                <span className="text-[#171110]">
                  ADD ${summary.amountToFreeDelivery.toLocaleString()} FOR FREE WHITE-GLOVE DELIVERY
                </span>
              )}
              <span className="text-[#665B53]">${FREE_DELIVERY_THRESHOLD.toLocaleString()}+</span>
            </div>
            <div className="h-1.5 w-full bg-[#171110]/12 overflow-hidden">
              <div
                className="h-full w-full bg-[#2A5E4B] origin-left transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${summary.freeDeliveryProgress.toFixed(3)})` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6" aria-live="polite">
          {checkoutStage === 'confirmed' && receipt ? (
            <div className="bg-[#FAF6EE] border border-[#171110]/16 p-6 space-y-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#171110]/12">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#2A5E4B] font-semibold">
                    <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>{receipt.dateLabel.toUpperCase()}</span>
                  </span>
                  <h3 className="font-display text-3xl text-[#171110] mt-1">
                    {receipt.orderNumber}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Print order receipt"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#171110]/18 text-xs font-mono hover:bg-[#171110] hover:text-[#FAF6EE] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>Print</span>
                </button>
              </div>

              <div className="space-y-3 text-sm">
                {receipt.items.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-[#171110]">
                        {item.name}{' '}
                        <span className="font-mono text-xs text-[#665B53]">×{item.quantity}</span>
                      </p>
                      <p className="font-mono text-[11px] text-[#665B53]">{item.meta}</p>
                    </div>
                    <span className="font-mono tabular-nums text-[#171110]">
                      ${(item.unitPrice * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#171110]/12 space-y-2 text-xs">
                <div className="flex justify-between text-[#665B53]">
                  <span>Delivery</span>
                  <span className="text-[#2A5E4B] font-medium">{receipt.shippingLabel}</span>
                </div>
                <div className="flex justify-between text-sm font-mono font-semibold text-[#171110] pt-1">
                  <span>TOTAL PAID</span>
                  <span className="tabular-nums">${receipt.subtotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#171110]/12 font-mono text-[11px] text-[#665B53] space-y-1">
                <p>DISPATCH: {receipt.estimatedDispatch}</p>
                <p>WARRANTY: 5-YEAR SERIAL REGISTERED AUTOMATICALLY</p>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-3 bg-[#2C0E16] text-[#FAF6EE] text-xs font-semibold tracking-[0.04em] hover:bg-[#2A5E4B] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <p className="font-display text-2xl text-[#171110]">Your bag is currently empty.</p>
              <p className="text-sm text-[#665B53] max-w-xs">
                Select an anodized finish and countertop pairings in the Model 01 Configurator to
                begin your 60-day home trial.
              </p>
              <a
                href="#configure"
                onClick={onClose}
                className="px-5 py-3 bg-[#2C0E16] text-[#FAF6EE] text-xs font-semibold hover:bg-[#2A5E4B] transition-colors"
              >
                Configure Model 01 — $1,690
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <ul className="divide-y divide-[#171110]/12">
                {items.map((item) => (
                  <li key={item.id} className="py-4 first:pt-0 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      {item.swatchHex && (
                        <span
                          aria-hidden="true"
                          className="w-4 h-4 rounded-full border border-[#171110]/25 mt-1 shrink-0"
                          style={{ backgroundColor: item.swatchHex }}
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#171110] leading-snug">
                          {item.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#665B53] mt-0.5">{item.meta}</p>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center border border-[#171110]/18 bg-[#FAF6EE]">
                            <button
                              type="button"
                              onClick={() => onDecrement(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#ECE6DA] cursor-pointer active:scale-95"
                            >
                              <Minus className="w-3.5 h-3.5" strokeWidth={1.8} />
                            </button>
                            <span className="w-8 text-center font-mono text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onIncrement(item.id)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#ECE6DA] cursor-pointer active:scale-95"
                            >
                              <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="inline-flex items-center gap-1 text-xs text-[#665B53] hover:text-[#C23B2B] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <span className="font-mono text-sm font-semibold text-[#171110] tabular-nums shrink-0">
                      ${(item.unitPrice * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              {/* 1-Click Cleaning Puck Pack Upsell */}
              {!summary.hasUpsell && (
                <div className="p-4 bg-[#FAF6EE] border border-[#171110]/14 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#B98332] tracking-[0.06em]">
                      MAINTENANCE ESSENTIAL
                    </p>
                    <p className="text-sm font-semibold text-[#171110] leading-snug mt-0.5">
                      {UPSELL_PUCK_PACK.name}
                    </p>
                    <p className="text-xs text-[#665B53] mt-0.5">{UPSELL_PUCK_PACK.meta}</p>
                  </div>

                  <button
                    type="button"
                    onClick={onAddUpsell}
                    className="px-3.5 py-2 border border-[#171110]/25 bg-[#F7F3EB] hover:bg-[#2C0E16] hover:text-[#FAF6EE] font-mono text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    + Add ${UPSELL_PUCK_PACK.price}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bag Footer Checkout Controls */}
        {checkoutStage !== 'confirmed' && items.length > 0 && (
          <div className="px-6 py-5 bg-[#FAF6EE] border-t border-[#171110]/14 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#665B53] text-xs">
                <span>White-Glove Delivery</span>
                <span className="font-mono text-[#2A5E4B]">
                  {summary.qualifiesForFreeDelivery ? 'FREE' : '$45'}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-medium text-[#171110]">Subtotal</span>
                <span className="font-mono text-2xl text-[#171110] tabular-nums">
                  ${summary.subtotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={checkoutStage === 'processing'}
              className="w-full py-4 px-5 bg-[#2C0E16] hover:bg-[#2A5E4B] text-[#FAF6EE] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-98 disabled:opacity-75"
            >
              {checkoutStage === 'processing' ? (
                <span className="font-mono text-xs tracking-[0.06em]">
                  CALIBRATING ALLOCATION #BAR-2026-842...
                </span>
              ) : (
                <>
                  <span>Complete Checkout</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </>
              )}
            </button>

            <p className="text-center font-mono text-[11px] text-[#665B53]">
              60-Day Home Trial · 5-Year Warranty Included
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
