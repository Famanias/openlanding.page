'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import {
  calculateCartTotals,
  formatCurrency,
  FREE_SHIPPING_THRESHOLD,
  type CartItem,
} from '../lib/sabine-logic';

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  serviceDiscount: boolean;
  onToggleServiceDiscount: (value: boolean) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onQuickAddFlagship: () => void;
  onClearBag: () => void;
}

export default function BagDrawer({
  open,
  onClose,
  items,
  serviceDiscount,
  onToggleServiceDiscount,
  onUpdateQty,
  onRemoveItem,
  onQuickAddFlagship,
  onClearBag,
}: BagDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [checkedOutOrder, setCheckedOutOrder] = useState<{
    orderNumber: string;
    total: number;
    itemCount: number;
  } | null>(null);

  const totals = calculateCartTotals(items, serviceDiscount);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeReceipt = items.length === 0 ? checkedOutOrder : null;
  const orderCounterRef = useRef(41842);

  const handleCheckout = () => {
    if (items.length === 0) return;
    const orderNum = `#SB-${orderCounterRef.current}`;
    orderCounterRef.current += 1;
    setCheckedOutOrder({
      orderNumber: orderNum,
      total: totals.total,
      itemCount: totals.itemCount,
    });
    onClearBag();
  };

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[80] transition-opacity duration-300 ${
        open
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#121113]/72 backdrop-blur-xs"
      />

      {/* Slide-Over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Sabine Pan Co. Shopping Bag"
        style={{
          transform: open ? 'translateX(0%)' : 'translateX(100%)',
          transition: 'transform 420ms var(--ease-wipe)',
        }}
        className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-[#F5F1E9] text-[#121113] border-l border-[#121113]/15 flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#121113]/14">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-[#121113]">
              Your Foundry Bag
            </h2>
            <p className="font-foundry-mono text-[11px] uppercase tracking-[0.12em] text-[#5A524B]">
              {totals.itemCount} {totals.itemCount === 1 ? 'piece' : 'pieces'} ·
              Gilmer, TX Direct
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#121113]/18 hover:bg-[#121113] hover:text-[#F5F1E9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free US Shipping Progress Rail */}
        <div className="px-6 py-3.5 bg-[#E9E2D4] border-b border-[#121113]/12 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-foundry-mono">
            <span className="inline-flex items-center gap-1.5 text-[#121113] font-bold">
              <Truck className="w-3.5 h-3.5 text-[#9E3321]" aria-hidden="true" />
              {totals.freeShippingUnlocked
                ? 'FREE US SHIPPING UNLOCKED'
                : `${formatCurrency(totals.amountToFreeShipping)} AWAY FROM FREE US SHIPPING`}
            </span>
            <span className="text-[#5A524B]">${FREE_SHIPPING_THRESHOLD}+</span>
          </div>
          <div className="h-1.5 w-full bg-[#121113]/12 overflow-hidden">
            <div
              className="h-full bg-[#9E3321] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${totals.shippingProgress})` }}
            />
          </div>
        </div>

        {/* Bag Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {activeReceipt ? (
            <div
              role="status"
              data-testid="checkout-confirmation"
              className="animate-stamp-detent my-6 border-2 border-[#9E3321] bg-[#E9E2D4]/75 p-6 space-y-4"
            >
              <div className="flex items-center gap-2 font-foundry-mono text-xs font-bold tracking-[0.14em] uppercase text-[#9E3321]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>ORDER STAMPED &amp; QUEUED</span>
              </div>
              <h3 className="font-serif-display text-2xl font-semibold text-[#121113]">
                Order {activeReceipt.orderNumber} Confirmed
              </h3>
              <p className="text-sm text-[#5A524B] leading-relaxed">
                Your {activeReceipt.itemCount}{' '}
                {activeReceipt.itemCount === 1 ? 'piece is' : 'pieces are'}{' '}
                queued for Batch #418 inspection and 500 °F grapeseed finish in
                Gilmer, East Texas.
              </p>
              <div className="bg-[#121113] text-[#F5F1E9] px-4 py-3 font-foundry-mono text-xs flex items-center justify-between">
                <span className="text-[#C88A1E]">SETTLED TOTAL</span>
                <span className="font-bold text-sm">
                  {formatCurrency(activeReceipt.total)}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 bg-[#121113] text-[#F5F1E9] font-foundry-mono text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#9E3321] transition-colors cursor-pointer"
              >
                Return to Foundry Showcase
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-14 text-center space-y-5">
              <p className="font-serif-display text-2xl font-semibold text-[#121113]">
                Your bag is empty.
              </p>
              <p className="text-sm text-[#5A524B] max-w-xs mx-auto leading-relaxed">
                Start with our serialized 12-gauge Original 11&quot; Carbon
                Steel Skillet—pre-seasoned at 500 °F and ships free across the
                United States.
              </p>
              <button
                type="button"
                onClick={onQuickAddFlagship}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#9E3321] hover:bg-[#7D2618] text-[#F5F1E9] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Add Original 11&quot; Skillet · $225</span>
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                data-testid="bag-line-item"
                className="flex gap-4 pb-4 border-b border-[#121113]/13"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 object-cover bg-[#211D1B] border border-[#121113]/12 shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif-display text-base font-semibold leading-snug text-[#121113]">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`Remove ${item.name} from bag`}
                      className="text-[#5A524B] hover:text-[#9E3321] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-xs text-[#5A524B]">{item.subtitle}</p>

                  {item.engraving && (
                    <p className="font-foundry-mono text-[11px] text-[#9E3321] font-bold">
                      RIM ENGRAVING: &quot;{item.engraving}&quot;
                    </p>
                  )}
                  {item.serialPreview && (
                    <p className="font-foundry-mono text-[11px] text-[#234B6E]">
                      RESERVED SERIAL: {item.serialPreview}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <div className="inline-flex items-center border border-[#121113]/20 bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#121113] hover:bg-[#E9E2D4] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span
                        data-testid={`qty-${item.key}`}
                        className="w-8 text-center font-foundry-mono text-xs font-bold"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#121113] hover:bg-[#E9E2D4] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <span className="font-foundry-mono text-sm font-bold text-[#121113]">
                      {formatCurrency(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && !activeReceipt && (
          <div className="border-t border-[#121113]/15 bg-[#E9E2D4] px-6 py-5 space-y-4">
            {/* 20% Service Discount Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={serviceDiscount}
              onClick={() => onToggleServiceDiscount(!serviceDiscount)}
              className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#F5F1E9] border border-[#121113]/16 text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#121113]">
                <ShieldCheck
                  className="w-4 h-4 text-[#234B6E] shrink-0"
                  aria-hidden="true"
                />
                <span>20% Military / First Responder Discount</span>
              </span>
              <span
                className={`font-foundry-mono text-[11px] font-bold px-2 py-0.5 ${
                  serviceDiscount
                    ? 'bg-[#234B6E] text-[#F5F1E9]'
                    : 'bg-[#121113]/10 text-[#5A524B]'
                }`}
              >
                {serviceDiscount ? 'ON' : 'OFF'}
              </span>
            </button>

            <div className="space-y-1.5 font-foundry-mono text-xs">
              <div className="flex justify-between text-[#5A524B]">
                <span>Subtotal</span>
                <span className="text-[#121113] font-bold">
                  {formatCurrency(totals.subtotal)}
                </span>
              </div>

              {serviceDiscount && (
                <div className="flex justify-between text-[#234B6E]">
                  <span>20% Service Program</span>
                  <span className="font-bold">
                    −{formatCurrency(totals.discountAmount)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-[#5A524B]">
                <span>Shipping (Contiguous US)</span>
                <span className="text-[#121113] font-bold">
                  {totals.freeShippingUnlocked ? 'FREE' : '$14'}
                </span>
              </div>

              <div className="flex justify-between items-baseline pt-2 border-t border-[#121113]/14 text-sm">
                <span className="uppercase tracking-[0.1em] font-bold text-[#121113]">
                  Estimated Total
                </span>
                <span
                  data-testid="bag-total-value"
                  className="text-xl font-bold text-[#121113]"
                >
                  {formatCurrency(
                    totals.freeShippingUnlocked
                      ? totals.total
                      : totals.total + 14
                  )}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#9E3321] hover:bg-[#7D2618] text-[#F5F1E9] text-sm font-semibold tracking-[0.02em] transition-colors cursor-pointer"
            >
              <span>Complete Foundry Order</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
