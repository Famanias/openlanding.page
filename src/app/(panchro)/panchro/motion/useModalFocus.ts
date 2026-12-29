"use client";

import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

interface UseModalFocusOptions {
  open: boolean;
  backdropRef: RefObject<HTMLElement | null>;
  dialogRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  onClose: () => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  getReturnFocusTarget?: () => HTMLElement | null;
}

/**
 * Traps Tab focus within an open modal dialog, marks outside siblings inert
 * without ever making an ancestor of the dialog inert, and restores focus on close.
 */
export function useModalFocus({
  open,
  backdropRef,
  dialogRef,
  initialFocusRef,
  onClose,
  onKeyDown,
  getReturnFocusTarget,
}: UseModalFocusOptions): void {
  const onCloseRef = useRef(onClose);
  const onKeyDownRef = useRef(onKeyDown);
  const getReturnRef = useRef(getReturnFocusTarget);

  useEffect(() => {
    onCloseRef.current = onClose;
    onKeyDownRef.current = onKeyDown;
    getReturnRef.current = getReturnFocusTarget;
  });

  useEffect(() => {
    if (!open) return;

    const prevFocus = document.activeElement as HTMLElement | null;
    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;

    const restores: Array<() => void> = [];
    if (backdrop) {
      let cur: HTMLElement | null = backdrop;
      while (cur && cur !== document.body) {
        const parent: HTMLElement | null = cur.parentElement;
        if (!parent) break;
        for (const sibling of Array.from(parent.children)) {
          if (sibling === cur || !(sibling instanceof HTMLElement)) continue;
          const el = sibling as HTMLElement & { inert: boolean };
          const prevInert = el.inert;
          const prevAriaHidden = el.getAttribute("aria-hidden");
          el.inert = true;
          el.setAttribute("aria-hidden", "true");
          restores.push(() => {
            el.inert = prevInert;
            if (prevAriaHidden === null) el.removeAttribute("aria-hidden");
            else el.setAttribute("aria-hidden", prevAriaHidden);
          });
        }
        cur = parent;
      }
    }

    (initialFocusRef?.current ?? dialog)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === "Tab" && dialog) {
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);

        if (focusables.length === 0) {
          event.preventDefault();
          dialog.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialog.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !dialog.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
        return;
      }

      onKeyDownRef.current?.(event);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      for (const restore of restores) restore();
      const target = getReturnRef.current?.() ?? prevFocus;
      target?.focus?.();
    };
  }, [open, backdropRef, dialogRef, initialFocusRef]);
}
