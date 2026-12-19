'use client';

import { useEffect, useRef, useState } from 'react';
import { computeThermalTelemetry, ThermalTelemetry } from '../lib/thermal-config';

export type HeaderState = 'top' | 'scrolled' | 'hidden';
export type NavSectionId = 'cabins' | 'thermal-lab' | 'materials' | 'installations' | 'configure';

interface ThermalScrollResult {
  headerState: HeaderState;
  activeSection: NavSectionId;
  telemetry: ThermalTelemetry;
  scrollProgress: number;
}

/**
 * Single requestAnimationFrame scroll engine:
 * - Writes --scroll-p, --scroll-vel, --hero-p directly to :root CSS variables (zero setState per pixel)
 * - Throttles React state updates for header state & numeric thermal telemetry
 * - Drives [data-reveal] IntersectionObserver reveals once per element
 */
export function useThermalScroll(loylyActive: boolean): ThermalScrollResult {
  const [headerState, setHeaderState] = useState<HeaderState>('top');
  const [activeSection, setActiveSection] = useState<NavSectionId>('thermal-lab');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [telemetry, setTelemetry] = useState<ThermalTelemetry>(() =>
    computeThermalTelemetry(0, loylyActive)
  );

  const loylyRef = useRef(loylyActive);
  const progressRef = useRef(0);

  useEffect(() => {
    loylyRef.current = loylyActive;
    setTelemetry(computeThermalTelemetry(progressRef.current, loylyActive));
  }, [loylyActive]);

  useEffect(() => {
    let rafId = 0;
    let lastScrollY = window.scrollY;
    let lastCommitTime = 0;
    let lastHeaderState: HeaderState = 'top';
    let lastRoundedProgress = -1;

    const update = (now: number) => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      const heroProgress = Math.min(1, Math.max(0, scrollY / Math.max(1, window.innerHeight)));
      const deltaY = scrollY - lastScrollY;
      const velocity = Math.min(1, Math.abs(deltaY) / 48);

      progressRef.current = progress;

      const root = document.documentElement;
      root.style.setProperty('--scroll-p', progress.toFixed(4));
      root.style.setProperty('--scroll-vel', velocity.toFixed(3));
      root.style.setProperty('--hero-p', heroProgress.toFixed(4));

      // Header state logic: top (<48px), hidden on sustained scroll-down (>120px), scrolled on scroll-up
      let nextHeader: HeaderState = lastHeaderState;
      if (scrollY <= 48) {
        nextHeader = 'top';
      } else if (deltaY > 6 && scrollY > 160) {
        nextHeader = 'hidden';
      } else if (deltaY < -4) {
        nextHeader = 'scrolled';
      } else if (lastHeaderState === 'top' && scrollY > 48) {
        nextHeader = 'scrolled';
      }

      if (nextHeader !== lastHeaderState) {
        lastHeaderState = nextHeader;
        setHeaderState(nextHeader);
      }

      // Throttled numeric telemetry commit (~12Hz max or >1.2% progress change)
      const quantized = Math.round(progress * 80);
      if (quantized !== lastRoundedProgress && now - lastCommitTime >= 80) {
        lastRoundedProgress = quantized;
        lastCommitTime = now;
        setScrollProgress(progress);
        setTelemetry(computeThermalTelemetry(progress, loylyRef.current));
      }

      lastScrollY = scrollY;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    // Initial sync
    update(performance.now());
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Section observer for active navigation link indicator
  useEffect(() => {
    const ids: NavSectionId[] = [
      'thermal-lab',
      'cabins',
      'materials',
      'installations',
      'configure',
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll reveal observer for all [data-reveal] nodes (with viewport sweep so fast jumps never leave unrevealed media)
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!nodes.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      nodes.forEach((node) => node.setAttribute('data-in', 'true'));
      return;
    }

    const revealInView = () => {
      const vh = window.innerHeight;
      nodes.forEach((node) => {
        if (node.getAttribute('data-in') === 'true') return;
        const rect = node.getBoundingClientRect();
        if (rect.top < vh + 80 && rect.bottom > -120) {
          node.setAttribute('data-in', 'true');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '80px 0px 80px 0px', threshold: 0.01 }
    );

    nodes.forEach((node) => observer.observe(node));
    revealInView();
    window.addEventListener('scroll', revealInView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealInView);
    };
  }, []);

  return { headerState, activeSection, telemetry, scrollProgress };
}
