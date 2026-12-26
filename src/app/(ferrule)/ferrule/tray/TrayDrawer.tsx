"use client";

import { useEffect, useRef } from "react";
import { traySubtotal, type TrayItem } from "./state";

interface TrayDrawerProps {
  open: boolean;
  items: readonly TrayItem[];
  onClose: () => void;
  onSetQty: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function TrayDrawer({
  open,
  items,
  onClose,
  onSetQty,
  onRemove,
  onClear,
}: TrayDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = traySubtotal(items);

  return (
    <div
      className="fr-drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="fr-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Atelier tray"
      >
        <div className="fr-drawer-head">
          <div>
            <p className="fr-mono-kicker">DESK TRAY</p>
            <h2 className="fr-drawer-title">Your selection</h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="fr-drawer-close"
            onClick={onClose}
            aria-label="Close tray"
          >
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="fr-drawer-body">
          {items.length === 0 ? (
            <div className="fr-drawer-empty">
              <p>Your tray is empty.</p>
              <button type="button" className="fr-btn fr-btn-ghost" onClick={onClose}>
                Explore instruments
              </button>
            </div>
          ) : (
            <ul className="fr-tray-list">
              {items.map((item) => (
                <li key={item.key} className="fr-tray-row">
                  <div className="fr-tray-row-top">
                    <div className="fr-tray-row-info">
                      <span
                        className="fr-tray-swatch"
                        style={{ backgroundColor: item.swatchHex }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="fr-tray-name">{item.name}</p>
                        <p className="fr-tray-variant">{item.variantLabel}</p>
                      </div>
                    </div>
                    <p className="fr-tray-line-price">${item.unitPriceUsd * item.qty}</p>
                  </div>
                  <div className="fr-tray-row-actions">
                    <div className="fr-stepper fr-stepper-sm">
                      <button
                        type="button"
                        onClick={() => onSetQty(item.key, item.qty - 1)}
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onSetQty(item.key, item.qty + 1)}
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="fr-tray-remove"
                      onClick={() => onRemove(item.key)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="fr-drawer-foot">
            <div className="fr-drawer-summary">
              <span>Subtotal</span>
              <span className="fr-drawer-total">${subtotal}</span>
            </div>
            <p className="fr-drawer-note">
              Ships in oiled walnut with a brass nib sleeve. Demo tray — no payment is charged.
            </p>
            <div className="fr-drawer-cta-row">
              <button type="button" className="fr-btn fr-btn-primary fr-btn-full" onClick={onClose}>
                Continue browsing
              </button>
              <button type="button" className="fr-tray-clear" onClick={onClear}>
                Clear tray
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
