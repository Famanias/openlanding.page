'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ReactLenis, type LenisRef } from 'lenis/react';
import { cancelFrame, frame } from 'motion/react';
import { HEADER_OFFSET_PX, LENIS_LERP } from '../../../lib/motionTokens';
import { useSafeReducedMotion } from './useSafeReducedMotion';

interface SmoothScrollContextValue {
  scrollToTarget: (href: string) => void;
  stopScroll: () => void;
  startScroll: () => void;
  isReducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

const LENIS_OPTIONS = {
  autoRaf: false,
  lerp: LENIS_LERP,
  syncTouch: false,
  anchors: false,
} as const;

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Mounts Lenis on desktop wheel/trackpad driven directly by Motion's own frame loop
 * (`frame.update`), keeping touch on native momentum (`syncTouch: false`) and
 * bypassing Lenis completely whenever `prefers-reduced-motion: reduce` is active.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<LenisRef>(null);
  const isReducedMotion = useSafeReducedMotion();
  const [enableLenis, setEnableLenis] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setEnableLenis(!mq.matches);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enableLenis || isReducedMotion) return;

    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }

    frame.update(update, true);
    return () => cancelFrame(update);
  }, [enableLenis, isReducedMotion]);

  const stopScroll = useCallback(() => {
    lenisRef.current?.lenis?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.lenis?.start();
  }, []);

  const scrollToTarget = useCallback(
    (href: string) => {
      if (typeof window === 'undefined') return;
      const id = href.replace(/^#/, '');
      const lenis = lenisRef.current?.lenis;

      if (id === 'top') {
        if (enableLenis && !isReducedMotion && lenis) {
          lenis.start();
          lenis.scrollTo(0, { duration: 0.85 });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      const target = document.getElementById(id);
      if (!target) return;

      if (enableLenis && !isReducedMotion && lenis) {
        lenis.start();
        lenis.scrollTo(target, { offset: -HEADER_OFFSET_PX, duration: 0.85 });
      } else {
        const targetTop =
          target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET_PX;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'auto' });
      }
    },
    [enableLenis, isReducedMotion],
  );

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollToTarget,
      stopScroll,
      startScroll,
      isReducedMotion,
    }),
    [scrollToTarget, stopScroll, startScroll, isReducedMotion],
  );

  if (!enableLenis || isReducedMotion) {
    return (
      <SmoothScrollContext.Provider value={contextValue}>
        {children}
      </SmoothScrollContext.Provider>
    );
  }

  return (
    <ReactLenis root ref={lenisRef} options={LENIS_OPTIONS}>
      <SmoothScrollContext.Provider value={contextValue}>
        {children}
      </SmoothScrollContext.Provider>
    </ReactLenis>
  );
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within SmoothScrollProvider');
  }
  return ctx;
}
