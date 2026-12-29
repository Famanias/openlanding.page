'use client';

import React, { useEffect, useRef } from 'react';
import { computeScrollTelemetry, ScrollTelemetry } from '../lib/extraction';
import { PressureDialGauge } from './BaroLogo';

interface ScrollEngineProps {
  onTelemetryUpdate: (telemetry: ScrollTelemetry) => void;
  telemetry: ScrollTelemetry;
}

export function ScrollEngine({ onTelemetryUpdate, telemetry }: ScrollEngineProps) {
  const asideRef = useRef<HTMLElement | null>(null);
  const onTelemetryRef = useRef(onTelemetryUpdate);

  useEffect(() => {
    onTelemetryRef.current = onTelemetryUpdate;
  }, [onTelemetryUpdate]);

  useEffect(() => {
    const scopedSection = asideRef.current?.closest<HTMLElement>(
      '[data-ol-template="baro"], .ol-baro'
    );
    const getVarTargets = (): HTMLElement[] => {
      if (!scopedSection) return [document.documentElement];
      const portal = document.getElementById('ol-baro-portal');
      return portal ? [scopedSection, portal] : [scopedSection];
    };
    const setScrollVar = (name: string, value: string) => {
      for (const el of getVarTargets()) {
        el.style.setProperty(name, value);
      }
    };
    const getHostScroller = (): Window | HTMLElement => {
      const wrapper = document.querySelector<HTMLElement>('.page-wrapper');
      if (wrapper) {
        const oy = window.getComputedStyle(wrapper).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && wrapper.scrollHeight > wrapper.clientHeight + 2) {
          return wrapper;
        }
      }
      return window;
    };
    const getScrollMetrics = () => {
      const scroller = getHostScroller();
      if (scroller === window) {
        return {
          scrollY: window.scrollY,
          viewportHeight: Math.max(1, window.innerHeight),
          scrollHeight: document.documentElement.scrollHeight,
        };
      }
      const el = scroller as HTMLElement;
      return {
        scrollY: el.scrollTop,
        viewportHeight: Math.max(1, el.clientHeight || window.innerHeight),
        scrollHeight: el.scrollHeight,
      };
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setScrollVar('--scroll-p', '1');
      setScrollVar('--bar-p', '1');
      setScrollVar('--hero-p', '0');
      setScrollVar('--scroll-vel', '0');
      onTelemetryRef.current(computeScrollTelemetry(1));

      // Mark all reveal elements visible immediately under reduced motion
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        el.setAttribute('data-in', 'true');
      });
      return;
    }

    // Reveal Observer for [data-reveal] elements
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', 'true');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const sweepReveals = () => {
      const vh = window.innerHeight;
      for (const el of revealElements) {
        if (el.getAttribute('data-in') === 'true') continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05 && rect.bottom > -120) {
          el.setAttribute('data-in', 'true');
          revealObserver.unobserve(el);
        }
      }
    };

    let rafId: number | null = null;
    let lastScrollY = getScrollMetrics().scrollY;
    let smoothedVel = 0;
    let lastTelemetryBucket = -1;

    const tick = () => {
      rafId = null;
      const { scrollY, viewportHeight, scrollHeight } = getScrollMetrics();
      const docHeight = Math.max(1, scrollHeight - viewportHeight);
      const scrollP = Math.max(0, Math.min(1, scrollY / docHeight));
      const heroP = Math.max(0, Math.min(1, scrollY / viewportHeight));

      // Smooth velocity skew clamped to ±2.5deg
      const rawDelta = scrollY - lastScrollY;
      lastScrollY = scrollY;
      const targetVel = Math.max(-2.5, Math.min(2.5, rawDelta * 0.045));
      smoothedVel += (targetVel - smoothedVel) * 0.22;
      if (Math.abs(smoothedVel) < 0.02) smoothedVel = 0;

      setScrollVar('--scroll-p', scrollP.toFixed(4));
      setScrollVar('--hero-p', heroP.toFixed(4));
      setScrollVar('--bar-p', Math.min(1, scrollP / 0.32).toFixed(4));
      setScrollVar('--scroll-vel', smoothedVel.toFixed(3));

      sweepReveals();

      // Throttle React state updates to ~40 discrete steps so scroll stays 60fps
      const bucket = Math.round(scrollP * 56);
      if (bucket !== lastTelemetryBucket) {
        lastTelemetryBucket = bucket;
        onTelemetryRef.current(computeScrollTelemetry(scrollP));
      }

      if (Math.abs(smoothedVel) > 0.02) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wrapper = document.querySelector<HTMLElement>('.page-wrapper');
    window.addEventListener('scroll', handleScroll, { passive: true });
    wrapper?.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    tick();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      wrapper?.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      revealObserver.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const railProgressPct = Math.min(100, Math.max(0, (telemetry.timerSec / 28.0) * 100));

  return (
    <aside
      ref={asideRef}
      aria-label="Scroll extraction progress gauge"
      className="hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none select-none"
    >
      <div className="bg-[#FAF6EE]/92 backdrop-blur-md border border-[#171110]/12 px-2 py-3 flex flex-col items-center gap-2.5 text-[#171110] shadow-xs">
        <PressureDialGauge pressureBar={telemetry.pressureBar} size={22} />
        <span className="font-mono text-[10px] leading-none tabular-nums text-[#B98332]">
          {telemetry.pressureBar.toFixed(1)}
        </span>
        <div className="w-[2px] h-28 bg-[#171110]/12 relative overflow-hidden">
          <div
            className="w-full h-full bg-[#B98332] origin-top transition-transform duration-150 ease-out"
            style={{ transform: `scaleY(${(railProgressPct / 100).toFixed(3)})` }}
          />
        </div>
        <div className="flex flex-col items-center gap-1 font-mono text-[10px] leading-tight tabular-nums text-[#665B53]">
          <span>{telemetry.timerSec.toFixed(1)}s</span>
          <span className="text-[#171110]">{telemetry.yieldGrams.toFixed(1)}g</span>
        </div>
      </div>
    </aside>
  );
}
