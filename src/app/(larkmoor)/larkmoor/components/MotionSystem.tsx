'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  RAIL_TICKS,
  SECTION_THEMES,
  clampProgress,
  getFairwayPoint,
  getPassedTickIndex,
} from '../lib/larkmoor-data';
import { useMediaQuery } from '../hooks/use-media-query';

interface MotionSystemProps {
  onThemeChange: (theme: 'dark' | 'light') => void;
}

interface CachedSectionRect {
  id: string;
  top: number;
  bottom: number;
  height: number;
}

const FAIRWAY_PATH_LENGTH = 374;

/**
 * Single requestAnimationFrame loop + ResizeObserver rect cache driving:
 * 1. Desktop 18-hole Fairway Flight SVG progress rail (parabolic ball, brass trail, cup drop & flag flutter).
 * 2. Mobile 3px brass fairway bar directly beneath the sticky header.
 * 3. Fine-pointer Golf Reticle (@media pointer: fine only, native cursor preserved).
 * 4. GPU-composited scroll parallax across Hero, Course, Gallery columns, and Footer wordmark.
 * 5. Sticky header dark/light theme band synchronization.
 */
export function MotionSystem({ onThemeChange }: MotionSystemProps) {
  const [hoveredTick, setHoveredTick] = useState<string | null>(null);
  const [activeTickIndex, setActiveTickIndex] = useState(0);
  const [cupDropped, setCupDropped] = useState(false);
  const isReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false);
  const hasFinePointer = useMediaQuery('(pointer: fine)', false);
  const isFinePointer = hasFinePointer && !isReducedMotion;

  // Direct DOM refs updated at 60Hz inside the single rAF loop (zero React re-renders)
  const railBallRef = useRef<SVGGElement>(null);
  const railTrailRef = useRef<SVGPathElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);
  const mobileBallRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const reticleLabelRef = useRef<HTMLSpanElement>(null);
  const tickRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onThemeChangeRef = useRef(onThemeChange);

  useEffect(() => {
    onThemeChangeRef.current = onThemeChange;
  }, [onThemeChange]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fineMq = window.matchMedia('(pointer: fine)');

    // Cached layout metrics updated strictly via ResizeObserver / resize
    let docScrollable = 1;
    let viewportH = window.innerHeight || 900;
    let sectionRects: CachedSectionRect[] = [];

    let heroParallaxEl: HTMLElement | null = null;
    let courseParallaxEl: HTMLElement | null = null;
    let galleryLeftEl: HTMLElement | null = null;
    let galleryRightEl: HTMLElement | null = null;
    let footerWordmarkEl: HTMLElement | null = null;

    const refreshRects = () => {
      viewportH = window.innerHeight || 900;
      docScrollable = Math.max(1, document.documentElement.scrollHeight - viewportH);
      const scrollY = window.scrollY;
      sectionRects = Object.keys(SECTION_THEMES)
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {
            id,
            top: r.top + scrollY,
            bottom: r.bottom + scrollY,
            height: Math.max(1, r.height),
          };
        })
        .filter((item): item is CachedSectionRect => item !== null);

      heroParallaxEl = document.querySelector<HTMLElement>('[data-parallax="hero"]');
      courseParallaxEl = document.querySelector<HTMLElement>('[data-parallax="course"]');
      galleryLeftEl = document.querySelector<HTMLElement>('[data-parallax="gallery-left"]');
      galleryRightEl = document.querySelector<HTMLElement>('[data-parallax="gallery-right"]');
      footerWordmarkEl = document.querySelector<HTMLElement>('[data-parallax="footer-wordmark"]');
    };

    refreshRects();

    const resizeObserver = new ResizeObserver(() => {
      refreshRects();
    });
    resizeObserver.observe(document.documentElement);
    window.addEventListener('resize', refreshRects, { passive: true });

    // Damped scroll & pointer state
    let targetProgress = clampProgress(window.scrollY / docScrollable);
    let currentProgress = targetProgress;
    let lastTheme: 'dark' | 'light' = 'dark';
    let lastTickIdx = 0;
    let lastCupState = false;

    // Reticle state
    let pointerX = -100;
    let pointerY = -100;
    let reticleX = -100;
    let reticleY = -100;
    let pointerVisible = false;
    let pointerDown = false;
    let reticleMode: 'default' | 'view' | 'select' | 'none' = 'default';

    const onScroll = () => {
      targetProgress = clampProgress(window.scrollY / docScrollable);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!pointerVisible) {
        reticleX = pointerX;
        reticleY = pointerY;
        pointerVisible = true;
      }
      const target = e.target as HTMLElement | null;
      const modeHolder = target?.closest<HTMLElement>('[data-reticle]');
      const modeAttr = modeHolder?.getAttribute('data-reticle');
      reticleMode =
        modeAttr === 'view' || modeAttr === 'select' || modeAttr === 'none'
          ? modeAttr
          : 'default';
    };

    const onPointerDown = () => {
      pointerDown = true;
    };

    const onPointerUp = () => {
      pointerDown = false;
    };

    const onPointerLeave = () => {
      pointerVisible = false;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    let rafId = 0;
    const tick = () => {
      const reduced = reducedMq.matches;
      const lerpFactor = reduced ? 1 : 0.12;
      currentProgress += (targetProgress - currentProgress) * lerpFactor;
      if (Math.abs(targetProgress - currentProgress) < 0.0002) {
        currentProgress = targetProgress;
      }

      const p = clampProgress(currentProgress);
      const scrollY = p * docScrollable;

      // 1. Desktop SVG Fairway Flight rail update
      const pt = getFairwayPoint(p);
      if (railBallRef.current) {
        const dropOffset = pt.inCup ? 2 : 0;
        const ballScale = pt.inCup ? 0.82 : 1;
        railBallRef.current.style.transform = `translate3d(${pt.x.toFixed(2)}px, ${(pt.y + dropOffset).toFixed(2)}px, 0) rotate(${pt.rotationDeg.toFixed(1)}deg) scale(${ballScale})`;
      }
      if (railTrailRef.current) {
        const offset = FAIRWAY_PATH_LENGTH * (1 - p);
        railTrailRef.current.style.strokeDashoffset = `${offset.toFixed(2)}`;
      }

      // 2. Mobile 3px brass bar
      if (mobileBarRef.current) {
        mobileBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      if (mobileBallRef.current) {
        mobileBallRef.current.style.transform = `translate3d(calc(${(p * 100).toFixed(2)}vw - 4px), 0, 0)`;
      }

      // 3. Passed tick state & cup drop pulse (only triggers React update on discrete crossing)
      const nextTickIdx = getPassedTickIndex(p);
      if (nextTickIdx !== lastTickIdx) {
        const crossed = tickRefs.current[nextTickIdx];
        if (crossed && !reduced) {
          crossed.animate(
            [
              { transform: 'scale(1)' },
              { transform: 'scale(1.35)' },
              { transform: 'scale(1)' },
            ],
            { duration: 360, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
          );
        }
        lastTickIdx = nextTickIdx;
        setActiveTickIndex(nextTickIdx);
      }

      if (pt.inCup !== lastCupState) {
        lastCupState = pt.inCup;
        setCupDropped(pt.inCup);
      }

      // 4. Header theme band detection (check scroll position + 40px header midpoint)
      const probeY = window.scrollY + 42;
      let nextTheme: 'dark' | 'light' = 'dark';
      for (let i = 0; i < sectionRects.length; i += 1) {
        const sec = sectionRects[i];
        if (probeY >= sec.top && probeY < sec.bottom) {
          nextTheme = SECTION_THEMES[sec.id] ?? 'dark';
          break;
        }
      }
      if (nextTheme !== lastTheme) {
        lastTheme = nextTheme;
        onThemeChangeRef.current(nextTheme);
      }

      // 5. Continuous scroll parallax (disabled under prefers-reduced-motion)
      if (!reduced) {
        const heroRect = sectionRects.find((s) => s.id === 'hero');
        if (heroParallaxEl && heroRect) {
          const heroNorm = clampProgress(scrollY / Math.max(1, heroRect.height));
          heroParallaxEl.style.transform = `translate3d(0, ${(heroNorm * 48).toFixed(2)}px, 0)`;
        }

        const courseRect = sectionRects.find((s) => s.id === 'course');
        if (courseParallaxEl && courseRect) {
          const norm = clampProgress(
            (scrollY + viewportH - courseRect.top) / (courseRect.height + viewportH)
          );
          const shift = (norm - 0.5) * 44; // -22px .. +22px
          courseParallaxEl.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
        }

        const galleryRect = sectionRects.find((s) => s.id === 'gallery');
        if (galleryRect && (galleryLeftEl || galleryRightEl)) {
          const norm = clampProgress(
            (scrollY + viewportH - galleryRect.top) / (galleryRect.height + viewportH)
          );
          const offset = (norm - 0.5) * 36; // -18px vs +18px opposing drift
          if (galleryLeftEl) {
            galleryLeftEl.style.transform = `translate3d(0, ${(-offset).toFixed(2)}px, 0)`;
          }
          if (galleryRightEl) {
            galleryRightEl.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
          }
        }

        const footerRect = sectionRects.find((s) => s.id === 'footer');
        if (footerWordmarkEl && footerRect) {
          const norm = clampProgress(
            (scrollY + viewportH - footerRect.top) / Math.max(1, footerRect.height * 0.85)
          );
          const scale = 1.05 - norm * 0.05;
          const y = (1 - norm) * 16;
          const opacity = 0.72 + norm * 0.28;
          footerWordmarkEl.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${y.toFixed(2)}px, 0)`;
          footerWordmarkEl.style.opacity = `${opacity.toFixed(3)}`;
        }
      } else {
        if (heroParallaxEl) heroParallaxEl.style.transform = '';
        if (courseParallaxEl) courseParallaxEl.style.transform = '';
        if (galleryLeftEl) galleryLeftEl.style.transform = '';
        if (galleryRightEl) galleryRightEl.style.transform = '';
        if (footerWordmarkEl) {
          footerWordmarkEl.style.transform = 'none';
          footerWordmarkEl.style.opacity = '1';
        }
      }

      // 6. Fine-pointer Golf Reticle (lerp 0.18, GPU transform only)
      if (reticleRef.current && fineMq.matches && !reduced) {
        reticleX += (pointerX - reticleX) * 0.18;
        reticleY += (pointerY - reticleY) * 0.18;
        const hidden = reticleMode === 'none' || !pointerVisible;
        const expanded = reticleMode === 'view' || reticleMode === 'select';
        const scale = pointerDown ? 0.6 : expanded ? 3.1 : 1;
        reticleRef.current.style.opacity = hidden ? '0' : '1';
        reticleRef.current.style.transform = `translate3d(${(reticleX - 7).toFixed(2)}px, ${(reticleY - 7).toFixed(2)}px, 0) scale(${scale})`;
        if (reticleLabelRef.current) {
          const label = reticleMode === 'view' ? 'View' : reticleMode === 'select' ? 'Select' : '';
          if (reticleLabelRef.current.textContent !== label) {
            reticleLabelRef.current.textContent = label;
          }
          reticleLabelRef.current.style.opacity = expanded && !pointerDown && !hidden ? '1' : '0';
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', refreshRects);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: isReducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Mobile (< 1024px) 3px Brass Fairway Progress Bar beneath sticky header */}
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-[68px] z-40 h-[3px] bg-[#C99A3B]/20 lg:hidden pointer-events-none overflow-hidden"
      >
        <div
          ref={mobileBarRef}
          className="h-full w-full origin-left bg-[#C99A3B]"
          style={{ transform: 'scaleX(0)' }}
        />
        {!isReducedMotion && (
          <div
            ref={mobileBallRef}
            className="absolute -top-[2.5px] left-0 h-2 w-2 rounded-full bg-[#F4F1E8] ring-1 ring-[#0E241C]/40"
            style={{ transform: 'translate3d(-4px, 0, 0)' }}
          />
        )}
      </div>

      {/* Desktop (>= 1024px) Fixed Right-Edge 18-Hole Fairway Flight Progress Rail */}
      <aside
        aria-label="Course progress navigation"
        className="fixed right-3 xl:right-5 top-1/2 z-40 hidden lg:flex -translate-y-1/2 flex-col items-center select-none"
      >
        <div
          className="relative flex h-[62vh] min-h-[420px] max-h-[520px] w-[44px] items-center justify-center rounded-full border border-[#C99A3B]/25 bg-[#0E241C]/78 backdrop-blur-md shadow-[0_8px_30px_rgba(14,36,28,0.26)] py-2"
        >
          {/* Exact shared 44x420 coordinate frame so SVG path, ball, cup, and ticks align pixel-for-pixel */}
          <div className="relative h-[420px] w-[44px]">
            {/* SVG Fairway Curve, Trailing Arc, Hole 18 Cup & Flag, and Flying Ball */}
            <svg
              viewBox="0 0 44 420"
              width="44"
              height="420"
              className="pointer-events-none block h-[420px] w-[44px] overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <mask id="fairway-trail-mask">
                  <path
                    ref={railTrailRef}
                    d="M 22 24 Q 0 208 22 392"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    pathLength={FAIRWAY_PATH_LENGTH}
                    style={{
                      strokeDasharray: `${FAIRWAY_PATH_LENGTH}`,
                      strokeDashoffset: `${FAIRWAY_PATH_LENGTH}`,
                    }}
                  />
                </mask>
              </defs>

              {/* Base subtle fairway flight path */}
              <path
                d="M 22 24 Q 0 208 22 392"
                fill="none"
                stroke="#A9BDB2"
                strokeOpacity="0.24"
                strokeWidth="1.25"
              />

              {/* Trailing dashed brass flight arc */}
              <path
                d="M 22 24 Q 0 208 22 392"
                fill="none"
                stroke="#C99A3B"
                strokeWidth="1.75"
                strokeDasharray={isReducedMotion ? undefined : '4 4'}
                mask="url(#fairway-trail-mask)"
              />

              {/* Tee marker at Hole 01 (y = 24) */}
              <circle cx="22" cy="24" r="2.2" fill="#C99A3B" fillOpacity="0.85" />

              {/* Hole 18 Cup & Brass Flag (y = 392) */}
              <g transform="translate(22, 392)">
                <ellipse cx="0" cy="3" rx="6.5" ry="2.6" fill="#081611" stroke="#C99A3B" strokeWidth="1" />
                <g
                  transform="translate(-10, -18)"
                  className={cupDropped && !isReducedMotion ? 'animate-flag-flutter' : ''}
                >
                  <line x1="10" y1="0" x2="10" y2="19" stroke="#C99A3B" strokeWidth="1.2" />
                  <path d="M10.4 0.5 L20 3.8 L10.4 7 Z" fill="#C99A3B" />
                </g>
              </g>

              {/* Dimpled White Golf Ball */}
              {!isReducedMotion && (
                <g
                  ref={railBallRef}
                  style={{
                    willChange: 'transform',
                    transform: 'translate3d(22px, 24px, 0)',
                  }}
                >
                  <circle r="5" fill="#FDFCF8" stroke="#0E241C" strokeWidth="0.9" />
                  <circle cx="-1.6" cy="-1.2" r="0.65" fill="#C99A3B" fillOpacity="0.55" />
                  <circle cx="1.5" cy="-0.8" r="0.65" fill="#C99A3B" fillOpacity="0.55" />
                  <circle cx="0" cy="1.6" r="0.65" fill="#C99A3B" fillOpacity="0.55" />
                </g>
              )}
            </svg>

            {/* 8 Clickable Yardage Ticks anchored to exact y = 24 + t * 368 inside 420px */}
            {RAIL_TICKS.map((tick, idx) => {
              const isPassed = idx <= activeTickIndex;
              const isHovered = hoveredTick === tick.hole;
              const topPx = 24 + tick.t * 368;
              return (
                <div
                  key={tick.hole}
                  style={{ top: `${topPx.toFixed(1)}px` }}
                  className="absolute right-1 -translate-y-1/2 flex items-center"
                >
                  {/* Section name tooltip on hover/focus */}
                  <span
                    className={`pointer-events-none absolute right-[38px] whitespace-nowrap rounded-sm border border-[#244839] bg-[#0E241C] px-2.5 py-1 font-mono-telemetry text-[10px] text-[#F4F1E8] transition-all duration-200 ${
                      isHovered
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 translate-x-1.5'
                    }`}
                  >
                    Hole {tick.hole} · {tick.label}
                  </span>

                  <button
                    ref={(el) => {
                      tickRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-label={`Jump to Hole ${tick.hole}, ${tick.label}`}
                    onClick={() => jumpToSection(tick.sectionId)}
                    onMouseEnter={() => setHoveredTick(tick.hole)}
                    onMouseLeave={() => setHoveredTick(null)}
                    onFocus={() => setHoveredTick(tick.hole)}
                    onBlur={() => setHoveredTick(null)}
                    className={`group flex h-5 min-w-[26px] items-center justify-end gap-1 rounded-sm px-0.5 font-mono text-[9px] tabular-nums cursor-pointer transition-colors duration-200 ${
                      isPassed
                        ? 'text-[#C99A3B] font-medium'
                        : 'text-[#A9BDB2]/75 hover:text-[#F4F1E8]'
                    }`}
                  >
                    <span>{tick.hole}</span>
                    <span
                      aria-hidden="true"
                      className={`h-[1.5px] transition-all duration-200 ${
                        isPassed
                          ? 'w-2 bg-[#C99A3B]'
                          : 'w-1 bg-[#A9BDB2]/45 group-hover:w-2 group-hover:bg-[#F4F1E8]'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Fine-Pointer Golf Reticle (@media pointer: fine only; native cursor remains visible) */}
      {isFinePointer && (
        <div
          ref={reticleRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-50 flex h-[14px] w-[14px] items-center justify-center rounded-full border border-[#C99A3B] bg-[#0E241C]/15 transition-[background-color] duration-200"
          style={{
            opacity: 0,
            willChange: 'transform',
            transform: 'translate3d(-100px, -100px, 0)',
          }}
        >
          <span
            ref={reticleLabelRef}
            className="font-mono-telemetry text-[3.4px] font-medium text-[#FDFCF8] bg-[#0E241C]/88 px-1 py-0.5 rounded-full opacity-0 transition-opacity duration-150"
          />
        </div>
      )}
    </>
  );
}
