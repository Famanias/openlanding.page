'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  APERTURE_CHAPTERS,
  computeApertureState,
  type ApertureState,
} from '../lib/foundry';
import {
  addHostScrollListener,
  getElementScrollTop,
  getHostScrollY,
  getHostViewportHeight,
  scrollToHostY,
} from '../lib/hostScroll';

const BLADE_COUNT = 6;

export default function KineticAperture() {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const update = () => {
      const el = trackRef.current;
      if (!el) return;
      const vh = getHostViewportHeight();
      const span = Math.max(1, el.offsetHeight - vh);
      const top = getElementScrollTop(el);
      const y = getHostScrollY();
      scrollYProgress.set(Math.min(1, Math.max(0, (y - top) / span)));
    };
    update();
    const removeScroll = addHostScrollListener(update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      removeScroll();
      window.removeEventListener('resize', update);
    };
  }, [prefersReducedMotion, scrollYProgress]);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const [state, setState] = useState<ApertureState>(() => computeApertureState(0));

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setState(computeApertureState(latest));
  });

  const activeChapter = APERTURE_CHAPTERS[state.activeChapterIndex];

  const jumpToChapter = (index: 0 | 1 | 2) => {
    const el = trackRef.current;
    if (!el) return;
    const targets = [0.16, 0.51, 0.9];
    const top = getElementScrollTop(el);
    const maxScroll = Math.max(0, el.offsetHeight - getHostViewportHeight());
    scrollToHostY(
      top + maxScroll * targets[index],
      prefersReducedMotion ? 'auto' : 'smooth'
    );
  };

  // Reduced-motion users get a crisp stacked monograph without aggressive pinned transforms.
  if (prefersReducedMotion) {
    return (
      <section
        id="aperture"
        aria-label="Foundry casting sequence"
        className="border-t border-[#f2ede4]/12 bg-[#0c0b0a] py-20"
      >
        <div className="mx-auto max-w-[1440px] space-y-20 px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#c46a2b] uppercase">
              02 · The Kinetic Aperture
            </p>
            <h2 className="mt-4 font-display text-4xl font-normal text-[#f2ede4] sm:text-5xl">
              From molten pour to calibrated daylight.
            </h2>
          </div>

          {APERTURE_CHAPTERS.map((chapter) => (
            <article
              key={chapter.id}
              className="grid grid-cols-1 items-center gap-10 border-t border-[#f2ede4]/12 pt-12 lg:grid-cols-12"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#161412] lg:col-span-7">
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tracking-wider text-[#c46a2b]">
                  {chapter.index} · {chapter.subtitle}
                </p>
                <h3 className="mt-3 font-display text-3xl font-normal text-[#f2ede4]">
                  {chapter.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#d5cdc0]">
                  {chapter.description}
                </p>
                <p className="mt-5 font-mono text-xs text-[#a99f91]">
                  {chapter.alloyNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="aperture"
      ref={trackRef}
      data-testid="kinetic-aperture"
      data-chapter={activeChapter.index}
      aria-label="The Kinetic Aperture scroll sequence"
      className="relative h-[320vh] w-full bg-[#0c0b0a]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0c0b0a]">
        {/* Background documentary plates cross-fading by active chapter */}
        <div className="pointer-events-none absolute inset-0">
          {APERTURE_CHAPTERS.map((chapter, idx) => {
            const isActive = state.activeChapterIndex === idx;
            const scale = isActive ? 1.04 + state.chapterProgress * 0.08 : 1.12;
            return (
              <div
                key={chapter.id}
                className="absolute inset-0 transition-opacity duration-700 ease-out will-change-[opacity,transform]"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: `scale(${scale})`,
                }}
              >
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </div>
            );
          })}
        </div>

        {/* SIGNATURE BRONZE SHUTTER BLADES: rotate open & part along scroll progress */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-stretch"
          style={{ perspective: '1600px' }}
        >
          {Array.from({ length: BLADE_COUNT }).map((_, i) => {
            const side = i < BLADE_COUNT / 2 ? -1 : 1;
            const distFromCenter =
              side === -1 ? BLADE_COUNT / 2 - 1 - i : i - BLADE_COUNT / 2;

            // Blades near the center swing & translate widest first, echoing parting shutters.
            const stagger = distFromCenter * 0.09;
            const localOpen = Math.max(
              0,
              Math.min(1, (state.openingRatio - stagger) / (1 - stagger * 0.45))
            );
            const rotateY = side * localOpen * 72;
            const translateX = side * localOpen * (115 - distFromCenter * 18);
            const bladeOpacity = 0.98 - localOpen * 0.24;

            return (
              <div
                key={i}
                className="relative h-full flex-1 will-change-transform"
                style={{
                  transform: `translate3d(${translateX}%, 0, 0) rotateY(${rotateY}deg)`,
                  transformOrigin: side === -1 ? 'left center' : 'right center',
                  opacity: bladeOpacity,
                  background:
                    'linear-gradient(105deg, #17120e 0%, #342519 42%, #231912 72%, #110d0a 100%)',
                  borderLeft: '1px solid rgba(215, 143, 86, 0.34)',
                  borderRight: '1px solid rgba(0, 0, 0, 0.92)',
                  boxShadow:
                    side === -1
                      ? 'inset -22px 0 38px rgba(196, 106, 43, 0.22), 18px 0 42px rgba(0,0,0,0.55)'
                      : 'inset 22px 0 38px rgba(196, 106, 43, 0.22), -18px 0 42px rgba(0,0,0,0.55)',
                }}
              >
                {/* Vertical brushed-cast sheen line */}
                <div
                  className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 0%, rgba(227, 155, 100, 0.4) 48%, transparent 100%)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Contrast scrim beneath bottom editorial panel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58vh] bg-gradient-to-t from-[#0c0b0a]/95 via-[#0c0b0a]/58 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0c0b0a]/80 to-transparent"
        />

        {/* Top hairline progress track */}
        <div className="absolute inset-x-0 top-14 z-20 mx-auto max-w-[1440px] px-5 sm:px-8 lg:top-16 lg:px-12">
          <div className="flex items-center justify-between pt-5">
            <span className="text-xs font-medium tracking-[0.16em] text-[#d5cdc0] uppercase">
              02 · The Kinetic Aperture
            </span>

            <div className="flex items-center gap-3 sm:gap-7">
              {APERTURE_CHAPTERS.map((chapter, idx) => {
                const isActive = state.activeChapterIndex === idx;
                return (
                  <motion.button
                    key={chapter.id}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => jumpToChapter(idx as 0 | 1 | 2)}
                    className={`relative pb-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b] ${
                      isActive
                        ? 'text-[#f2ede4]'
                        : 'text-[#a99f91] hover:text-[#f2ede4]'
                    }`}
                  >
                    <span className="font-mono tabular-nums mr-2">{chapter.index}</span>
                    <span className="hidden sm:inline">{chapter.shortLabel}</span>
                    {isActive && (
                      <motion.span
                        layoutId="aperture-active-chapter"
                        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px bg-[#c46a2b]"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 h-px w-full bg-[#f2ede4]/15">
            <div
              className="h-px bg-[#c46a2b] transition-[width] duration-100 ease-out"
              style={{ width: `${Math.round(state.progress * 100)}%` }}
            />
          </div>
        </div>

        {/* Bottom Editorial Chapter Copy + Live Bronze Physical Readout */}
        <div className="relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-8 px-5 pb-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pb-14">
          <motion.div
            key={activeChapter.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-wider text-[#e39b64] uppercase">
              Chapter {activeChapter.index} · {activeChapter.subtitle}
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.9rem)] leading-[1.03] font-normal text-[#f2ede4]"
              style={{ textWrap: 'balance' }}
            >
              {activeChapter.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#e0d8cb] sm:text-base">
              {activeChapter.description}
            </p>
            <p className="mt-4 font-mono text-xs text-[#b5aa9a]">
              {activeChapter.alloyNote}
            </p>
          </motion.div>

          {/* Compact tabular readout synced strictly to scroll position */}
          <div className="flex items-end justify-between gap-6 border-t border-[#f2ede4]/18 pt-5 lg:col-span-5 lg:justify-end lg:gap-10">
            <div>
              <p className="text-xs text-[#a99f91]">Bronze temp</p>
              <p
                data-testid="aperture-temp"
                className="mt-1 font-mono text-xl font-medium text-[#f2ede4] tabular-nums sm:text-2xl"
              >
                {state.temperatureC.toLocaleString()}°C
              </p>
            </div>
            <div>
              <p className="text-xs text-[#a99f91]">Blade pitch</p>
              <p className="mt-1 font-mono text-xl font-medium text-[#f2ede4] tabular-nums sm:text-2xl">
                {state.bladeAngleDeg.toFixed(0)}°
              </p>
            </div>
            <div>
              <p className="text-xs text-[#a99f91]">Aperture open</p>
              <p className="mt-1 font-mono text-xl font-medium text-[#f2ede4] tabular-nums sm:text-2xl">
                {state.openingPercent}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
