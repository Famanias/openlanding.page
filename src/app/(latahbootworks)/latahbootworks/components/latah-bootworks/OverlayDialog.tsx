'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  EDITORIAL_EASE,
  EDITORIAL_EASE_EXIT,
  SPRING_DRAWER,
  SPRING_MODAL,
  SPRING_TACTILE,
} from './MotionPrimitives';

interface OverlayDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  variant: 'drawer-dark' | 'drawer-light' | 'modal';
  returnFocusRef?: React.RefObject<HTMLElement | null>;
  children: React.ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function OverlayDialog({
  open,
  onClose,
  title,
  variant,
  returnFocusRef,
  children,
}: OverlayDialogProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const titleId = `dialog-title-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  useEffect(() => {
    if (!open) return;

    const candidateMain = document.getElementById('latah-main') as
      | (HTMLElement & { inert: boolean })
      | null;
    const mainEl =
      candidateMain && (!panelRef.current || !candidateMain.contains(panelRef.current))
        ? candidateMain
        : null;
    const prevOverflow = document.body.style.overflow;
    const prevActive = document.activeElement as HTMLElement | null;
    const explicitReturnTarget = returnFocusRef?.current ?? null;

    if (mainEl) {
      mainEl.inert = true;
    }
    document.body.style.overflow = 'hidden';

    // Focus the first interactive content control without scrolling past the modal header
    const timer = window.setTimeout(() => {
      const firstBodyControl = bodyRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      if (firstBodyControl) {
        firstBodyControl.focus({ preventScroll: true });
      } else {
        panelRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus({ preventScroll: true });
      }
    }, 36);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey) {
          if (document.activeElement === first || !panelRef.current.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !panelRef.current.contains(document.activeElement)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      if (mainEl) {
        mainEl.inert = false;
      }
      document.body.style.overflow = prevOverflow;

      const targetToFocus = explicitReturnTarget ?? prevActive;
      if (targetToFocus && typeof targetToFocus.focus === 'function') {
        targetToFocus.focus();
      }
    };
  }, [open, onClose, returnFocusRef]);

  const isDark = variant === 'drawer-dark';
  const isModal = variant === 'modal';

  const panelInitial = reducedMotion
    ? { opacity: 0 }
    : isModal
      ? { opacity: 0, y: 24, scale: 0.96 }
      : { x: '100%', opacity: 0.94 };

  const panelAnimate = reducedMotion
    ? { opacity: 1 }
    : isModal
      ? { opacity: 1, y: 0, scale: 1 }
      : { x: '0%', opacity: 1 };

  const panelExit = reducedMotion
    ? { opacity: 0, transition: { duration: 0.14 } }
    : isModal
      ? { opacity: 0, y: 14, scale: 0.97, transition: { duration: 0.24, ease: EDITORIAL_EASE_EXIT } }
      : { x: '104%', opacity: 0.96, transition: { duration: 0.34, ease: EDITORIAL_EASE_EXIT } };

  const panelTransition = reducedMotion
    ? { duration: 0.14 }
    : isModal
      ? SPRING_MODAL
      : SPRING_DRAWER;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key={titleId}
          className={isModal ? 'overlay-backdrop-modal' : 'overlay-backdrop-drawer'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.14 : 0.36, ease: EDITORIAL_EASE }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={panelInitial}
            animate={panelAnimate}
            exit={panelExit}
            transition={panelTransition}
            className={
              isModal
                ? 'modal-panel'
                : `drawer-panel ${isDark ? 'drawer-panel-dark' : 'drawer-panel-light'}`
            }
          >
            <div
              className={`overlay-header ${isDark ? 'overlay-header-dark' : 'overlay-header-light'}`}
            >
              <h2 id={titleId} className="text-xl">
                {title}
              </h2>
              <motion.button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                whileHover={reducedMotion ? undefined : { scale: 1.05 }}
                whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                transition={SPRING_TACTILE}
                className={`btn-base btn-icon-square ${isDark ? 'btn-outline-dark' : 'btn-outline-light'}`}
              >
                <X size={16} strokeWidth={1.5} aria-hidden="true" />
              </motion.button>
            </div>

            <div ref={bodyRef} className="overlay-body">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
