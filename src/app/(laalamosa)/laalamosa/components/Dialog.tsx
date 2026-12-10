'use client';

import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DRAWER_SPRING, MagneticButton } from './MotionPrimitives';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  variant: 'drawer' | 'center' | 'sheet';
  children: React.ReactNode;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selectors = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');
  return Array.from(container.querySelectorAll<HTMLElement>(selectors)).filter(
    (el) => !el.hasAttribute('hidden') && el.offsetParent !== null,
  );
}

export function Dialog({ open, onClose, title, variant, children }: DialogProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const shouldReduce = useReducedMotion() ?? false;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (panel) {
        const focusables = getFocusableElements(panel);
        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          panel.focus();
        }
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusables = getFocusableElements(panelRef.current);
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus({ preventScroll: true });
      }
    };
  }, [open]);

  const wrapperLayout =
    variant === 'drawer'
      ? 'flex justify-end items-stretch'
      : variant === 'sheet'
        ? 'flex justify-stretch items-stretch'
        : 'flex items-center justify-center p-4';

  const panelLayout =
    variant === 'drawer'
      ? 'w-full max-w-[30rem] h-dvh flex flex-col overflow-hidden bg-paper text-ink border-l border-rule-light sm:rounded-l-3xl'
      : variant === 'sheet'
        ? 'w-full h-dvh flex flex-col bg-paper text-ink'
        : 'w-full max-w-[42rem] max-h-[min(80dvh,42rem)] flex flex-col overflow-hidden rounded-3xl bg-paper text-ink border border-rule-light';

  const panelMotion = shouldReduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.16 },
      }
    : variant === 'center'
      ? {
          initial: { opacity: 0, scale: 0.94, y: 18 },
          animate: { opacity: 1, scale: 1, y: 0, transition: DRAWER_SPRING },
          exit: { opacity: 0, scale: 0.96, y: 10, transition: { duration: 0.2 } },
        }
      : {
          initial: { x: '100%' },
          animate: { x: '0%', transition: DRAWER_SPRING },
          exit: { x: '100%', transition: { duration: 0.22, ease: [0.4, 0, 1, 1] as [number, number, number, number] } },
        };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className={`la-dialog-backdrop ${wrapperLayout}`}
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
            tabIndex={-1}
            {...panelMotion}
            className={panelLayout}
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-rule-light px-6 py-4">
              <h2 id={titleId} className="!text-[1.5rem] !leading-[1.2] text-ink">
                {title}
              </h2>
              <MagneticButton
                maxPullPx={3.5}
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="la-btn la-btn-outline !min-w-[44px] !px-2.5"
              >
                <X size={16} strokeWidth={1.5} aria-hidden="true" />
              </MagneticButton>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
