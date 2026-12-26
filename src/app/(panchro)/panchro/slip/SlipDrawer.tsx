"use client";

import { useEffect, useRef } from "react";
import { slipSummary, type SlipItem } from "./state";

type SlipDrawerProps = {
  open: boolean;
  items: SlipItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
};

export function SlipDrawer({ open, items, onClose, onUpdateQty }: SlipDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const summary = slipSummary(items);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="pn-drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="pn-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mail-in slip"
      >
        <div className="pn-drawer-head">
          <div>
            <p className="pn-mono-xs">PANCHRO · CHICAGO</p>
            <h2 className="pn-drawer-title">Mail-In Slip</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="pn-lightbox-close"
            onClick={onClose}
            aria-label="Close mail-in slip"
          >
            Close ×
          </button>
        </div>

        <div className="pn-drawer-body">
          {items.length === 0 ? (
            <p className="pn-drawer-empty">
              No rolls or prints yet. Configure a roll or circle a frame on the contact sheet.
            </p>
          ) : (
            <ul className="pn-drawer-list">
              {items.map((item) => (
                <li key={item.id} className="pn-drawer-item">
                  <div>
                    <strong>{item.label}</strong>
                    <small>{item.detail}</small>
                    <span className="pn-drawer-unit">${item.unitUsd} each</span>
                  </div>
                  <div className="pn-drawer-item-ctrl">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Decrease quantity for ${item.label}`}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Increase quantity for ${item.label}`}
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pn-drawer-foot">
          <div className="pn-drawer-sum">
            <span>Turnaround</span>
            <span>{summary.maxTurnaroundDays > 0 ? `${summary.maxTurnaroundDays} lab days` : "—"}</span>
          </div>
          <div className="pn-drawer-sum pn-drawer-sum-total">
            <span>Estimated total</span>
            <strong data-testid="slip-total">${summary.subtotalUsd}</strong>
          </div>
          <p className="pn-drawer-note">
            Local showcase preview. No checkout or payment is processed.
          </p>
        </div>
      </div>
    </div>
  );
}
