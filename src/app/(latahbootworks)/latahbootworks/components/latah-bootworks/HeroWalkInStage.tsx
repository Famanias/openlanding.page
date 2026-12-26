'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_WALK_IN_CLIP, MEDIA_MANIFEST } from '../../data/latahMedia';
import {
  EditorialReveal,
  MaskedHeadline,
  SPRING_TACTILE,
} from './MotionPrimitives';
import {
  computeOverlayStates,
  computeRawScrollProgress,
  mapProgressToVideoTime,
  stepSmoothedProgress,
} from './walkInMath';

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function subscribeSaveData() {
  return () => {};
}

function getSaveDataSnapshot() {
  const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(navConn?.saveData);
}

function getServerFalseSnapshot() {
  return false;
}

const JUMP_STAGES = [
  { href: '#inside', label: '1.0 Inside Latah' },
  { href: '#builds', label: '2.0 Builds' },
  { href: '#spokane', label: '3.0 Fit sheet' },
  { href: '#resole', label: '4.0 Resole' },
] as const;

const WORKSHOP_BENCH_SPECS = [
  {
    title: 'Spokane Valley shop',
    description: 'Hand-lasting and full rebuilds',
  },
  {
    title: 'Maple last wall',
    description: '55 High-Arch and HNW, B–FFF',
  },
  {
    title: 'Oiled oak benches',
    description: '270° stitched and hand-waxed',
  },
] as const;

function HeroOverlayContent({ showStepInside }: { showStepInside: boolean }) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="latah-container walkin-overlay-inner">
      <div className="walkin-copy-col">
        <MaskedHeadline
          as="h1"
          immediate={true}
          lines={['Five layers of leather,', 'built to be rebuilt']}
        />
        <EditorialReveal immediate={true} delay={0.18} y={16}>
          <p className="hero-lede">
            Hand-lasted Pacific Northwest stitchdown boots, built in Spokane Valley since 1964.
          </p>
        </EditorialReveal>

        <EditorialReveal immediate={true} delay={0.26} y={14} className="hero-provenance">
          <span className="hero-provenance-item">Spokane Valley, WA</span>
          <span className="hero-provenance-item">Est. 1964</span>
          <span className="hero-provenance-item">7–8 oz USA hide</span>
        </EditorialReveal>

        <EditorialReveal immediate={true} delay={0.34} y={14} className="hero-ctas">
          <motion.a
            href="#builds"
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            transition={SPRING_TACTILE}
            className="btn-base btn-primary-dark"
          >
            Configure a pair
          </motion.a>
          <motion.a
            href="#resole"
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            transition={SPRING_TACTILE}
            className="btn-base btn-outline-dark"
          >
            Book a $239 resole
          </motion.a>
        </EditorialReveal>
      </div>

      <EditorialReveal immediate={true} delay={0.42} y={12} className="walkin-bottom-bar">
        <nav aria-label="Boot lifecycle stages" className="walkin-jump-strip">
          {JUMP_STAGES.map((stage) => (
            <a key={stage.href} href={stage.href} className="hero-jump-link">
              {stage.label}
            </a>
          ))}
        </nav>

        {showStepInside && (
          <motion.a
            href="#inside"
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            transition={SPRING_TACTILE}
            className="walkin-step-inside"
          >
            <span>Step inside</span>
            <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" className="step-inside-arrow" />
          </motion.a>
        )}
      </EditorialReveal>
    </div>
  );
}

function InsideLatahContent() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="latah-container walkin-overlay-inner walkin-inside-inner">
      <div className="walkin-copy-col walkin-inside-col">
        <h2>1.0 Inside Latah</h2>
        <p className="walkin-inside-lede">
          Oiled planks, pale maple lasts, and heavy oak benches at 6510 E Sprague Ave.
        </p>

        <div className="walkin-spec-strip">
          {WORKSHOP_BENCH_SPECS.map((item) => (
            <div key={item.title} className="walkin-spec-item">
              <p className="walkin-spec-title">{item.title}</p>
              <p className="walkin-spec-desc">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="hero-ctas">
          <motion.a
            href="#builds"
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            transition={SPRING_TACTILE}
            className="btn-base btn-primary-dark"
          >
            Explore 2.0 Builds
          </motion.a>
          <motion.a
            href="#spokane"
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            transition={SPRING_TACTILE}
            className="btn-base btn-outline-dark"
          >
            Explore 3.0 Fit sheet
          </motion.a>
        </div>
      </div>
    </div>
  );
}

function WalkInStillPicture({
  posterId,
  priority,
}: {
  posterId: 'hero-walk-in-start' | 'hero-walk-in-end';
  priority: boolean;
}) {
  const asset = MEDIA_MANIFEST[posterId];
  const srcSet = asset.src800 ? `${asset.src800} 800w, ${asset.src} 1280w` : undefined;

  return (
    <picture className="walkin-picture">
      {srcSet && <source type="image/webp" srcSet={srcSet} sizes="100vw" />}
      <img
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        decoding="async"
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        className="walkin-media-cover"
      />
    </picture>
  );
}

export function HeroWalkInStage() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerFalseSnapshot,
  );
  const saveData = useSyncExternalStore(
    subscribeSaveData,
    getSaveDataSnapshot,
    getServerFalseSnapshot,
  );
  const staticFallback = reducedMotion || saveData;

  const stageRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroOverlayRef = useRef<HTMLDivElement | null>(null);
  const insideOverlayRef = useRef<HTMLDivElement | null>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [heroInteractive, setHeroInteractive] = useState(true);
  const [insideInteractive, setInsideInteractive] = useState(false);

  // Refs for scrub engine (zero React re-renders per frame)
  const displayProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const pendingTimeRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const navHeightRef = useRef(64);
  const lastSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const heroInteractiveRef = useRef(true);
  const insideInteractiveRef = useRef(false);

  // Keep native inert property synchronized reliably across browsers
  useEffect(() => {
    if (staticFallback) return;
    if (heroOverlayRef.current) {
      heroOverlayRef.current.inert = !heroInteractive;
    }
    if (insideOverlayRef.current) {
      insideOverlayRef.current.inert = !insideInteractive;
    }
  }, [heroInteractive, insideInteractive, staticFallback]);

  // Blob-backed silent video loader (guarantees seekable full duration on static/dev hosts)
  useEffect(() => {
    if (staticFallback) return;
    const video = videoRef.current;
    if (!video) return;

    const useMobile = window.matchMedia('(max-width: 48rem), (pointer: coarse)').matches;
    const clipUrl = useMobile ? HERO_WALK_IN_CLIP.clipMobile : HERO_WALK_IN_CLIP.clip;

    let cancelled = false;
    let objectUrl: string | null = null;
    const controller = new AbortController();

    fetch(clipUrl, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Video fetch failed');
        return res.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        video.muted = true;
        video.src = objectUrl;
        video.load();
      })
      .catch(() => {
        if (cancelled) return;
        video.muted = true;
        video.src = clipUrl;
        video.load();
      });

    // Prime iOS Safari on first touch so scrubbed frames decode cleanly
    const handleFirstTouch = () => {
      if (!video) return;
      video.muted = true;
      video
        .play()
        .then(() => {
          video.pause();
        })
        .catch(() => {});
    };
    window.addEventListener('touchstart', handleFirstTouch, { once: true, passive: true });

    return () => {
      cancelled = true;
      controller.abort();
      window.removeEventListener('touchstart', handleFirstTouch);
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [staticFallback]);

  // Scroll-to-video scrub engine with seek coalescing and damped rAF termination
  useEffect(() => {
    if (staticFallback) return;

    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const video = videoRef.current;
    if (!stage || !viewport) return;

    const readNavHeight = () => {
      const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const header = document.querySelector<HTMLElement>('.latah-header');
      navHeightRef.current = header ? header.getBoundingClientRect().height : rootPx * 4;
    };

    const flushVideoSeek = (nextTime: number) => {
      if (!video || video.readyState < 1) return;
      if (video.seeking) {
        pendingTimeRef.current = nextTime;
        return;
      }
      if (Math.abs(video.currentTime - nextTime) < 0.016) {
        pendingTimeRef.current = null;
        return;
      }
      pendingTimeRef.current = null;
      try {
        video.currentTime = nextTime;
      } catch {
        // Ignore transient seek before metadata settles
      }
    };

    const applyProgress = (progress: number) => {
      const states = computeOverlayStates(progress);

      viewport.style.setProperty('--walkin-hero-opacity', String(states.heroOpacity));
      viewport.style.setProperty('--walkin-hero-y', `${states.heroTranslateY}px`);
      viewport.style.setProperty('--walkin-inside-opacity', String(states.insideOpacity));
      viewport.style.setProperty('--walkin-inside-y', `${states.insideTranslateY}px`);
      viewport.style.setProperty('--walkin-scrim-opacity', String(states.scrimOpacity));
      viewport.style.setProperty('--walkin-interior-scrim-mix', String(states.interiorScrimMix));
      viewport.style.setProperty('--walkin-progress', progress.toFixed(4));

      if (states.heroInteractive !== heroInteractiveRef.current) {
        heroInteractiveRef.current = states.heroInteractive;
        setHeroInteractive(states.heroInteractive);
      }
      if (states.insideInteractive !== insideInteractiveRef.current) {
        insideInteractiveRef.current = states.insideInteractive;
        setInsideInteractive(states.insideInteractive);
      }

      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        const targetTime = mapProgressToVideoTime(progress, video.duration);
        flushVideoSeek(targetTime);
      }
    };

    const computeTarget = () => {
      const rect = stage.getBoundingClientRect();
      return computeRawScrollProgress(rect.top, rect.height, window.innerHeight, navHeightRef.current);
    };

    const tick = (now: number) => {
      const prevTs = lastFrameTsRef.current ?? now;
      const dtSeconds = Math.max(0, (now - prevTs) / 1000);
      lastFrameTsRef.current = now;

      const target = targetProgressRef.current;
      const next = stepSmoothedProgress(displayProgressRef.current, target, dtSeconds, 9.5);
      displayProgressRef.current = next;
      applyProgress(next);

      if (next !== target) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        rafIdRef.current = null;
        lastFrameTsRef.current = null;
      }
    };

    const scheduleTick = () => {
      if (rafIdRef.current === null) {
        lastFrameTsRef.current = null;
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      targetProgressRef.current = computeTarget();
      scheduleTick();
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const prev = lastSizeRef.current;
      // Ignore small mobile browser URL-bar height-only jitter
      if (prev.width === w && Math.abs(prev.height - h) <= 120) {
        return;
      }
      lastSizeRef.current = { width: w, height: h };
      readNavHeight();
      targetProgressRef.current = computeTarget();
      scheduleTick();
    };

    const handleSeeked = () => {
      if (pendingTimeRef.current !== null) {
        const next = pendingTimeRef.current;
        pendingTimeRef.current = null;
        flushVideoSeek(next);
      }
    };

    const handleLoadedMetadata = () => {
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const targetTime = mapProgressToVideoTime(displayProgressRef.current, video.duration);
      flushVideoSeek(targetTime);
    };

    readNavHeight();
    lastSizeRef.current = { width: window.innerWidth, height: window.innerHeight };
    const initialProgress = computeTarget();
    displayProgressRef.current = initialProgress;
    targetProgressRef.current = initialProgress;
    applyProgress(initialProgress);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    video?.addEventListener('seeked', handleSeeked);
    video?.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      video?.removeEventListener('seeked', handleSeeked);
      video?.removeEventListener('loadedmetadata', handleLoadedMetadata);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [staticFallback]);

  if (staticFallback) {
    return (
      <div className="walkin-static-stack">
        <section
          id="top"
          className="walkin-static-band anchored-section"
          aria-label="Latah Bootworks workshop exterior"
        >
          <WalkInStillPicture posterId="hero-walk-in-start" priority={true} />
          <div className="walkin-scrim-layer walkin-scrim-hero-layer" aria-hidden="true" />
          <div className="walkin-scrim-bottom-layer" aria-hidden="true" />
          <div className="walkin-static-content">
            <HeroOverlayContent showStepInside={true} />
          </div>
        </section>

        <section
          id="inside"
          className="walkin-static-band walkin-static-band-inside anchored-section"
          aria-label="1.0 Inside Latah"
        >
          <WalkInStillPicture posterId="hero-walk-in-end" priority={false} />
          <div className="walkin-scrim-layer walkin-scrim-interior-layer" aria-hidden="true" />
          <div className="walkin-static-content">
            <InsideLatahContent />
          </div>
        </section>
      </div>
    );
  }

  return (
    <section
      id="top"
      ref={stageRef}
      className="walkin-stage"
      aria-label="Latah Bootworks workshop entrance"
      data-testid="hero-walkin-stage"
    >
      <div id="inside" className="walkin-anchor-inside" tabIndex={-1} aria-hidden="true" />

      <div ref={viewportRef} className="walkin-viewport">
        {/* Layer 1: Exact first-frame exterior poster (instant LCP, CLS 0) */}
        <WalkInStillPicture posterId="hero-walk-in-start" priority={true} />

        {/* Layer 2: Silent Blob-backed scrubbed video */}
        <video
          ref={videoRef}
          muted
          playsInline
          disablePictureInPicture
          preload="auto"
          aria-label={HERO_WALK_IN_CLIP.ariaLabel}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          className={`walkin-video ${videoReady ? 'walkin-video-ready' : ''}`}
        />

        {/* Layer 3: Dynamic directional + bottom scrims */}
        <div className="walkin-scrim-wrap" aria-hidden="true">
          <div className="walkin-scrim-layer walkin-scrim-hero-dynamic" />
          <div className="walkin-scrim-layer walkin-scrim-interior-dynamic" />
          <div className="walkin-scrim-layer walkin-scrim-mobile-dynamic" />
        </div>
        <div className="walkin-scrim-bottom-layer" aria-hidden="true" />

        {/* Layer 4: Hero editorial overlay (0.00 -> 0.22) */}
        <div
          ref={heroOverlayRef}
          aria-hidden={!heroInteractive}
          data-testid="walkin-hero-overlay"
          className="walkin-overlay walkin-overlay-hero"
        >
          <HeroOverlayContent showStepInside={true} />
        </div>

        {/* Layer 5: 1.0 Inside Latah editorial overlay (0.72 -> 1.00) */}
        <div
          ref={insideOverlayRef}
          aria-hidden={!insideInteractive}
          data-testid="walkin-inside-overlay"
          className="walkin-overlay walkin-overlay-inside"
        >
          <InsideLatahContent />
        </div>

        {/* Layer 6: Quiet 2px bottom walk-in progress hairline */}
        <div className="walkin-progress-hairline" aria-hidden="true" />
      </div>

      {/* No-JS static interior fallback */}
      <noscript>
        <div className="walkin-static-band walkin-static-band-inside">
          <WalkInStillPicture posterId="hero-walk-in-end" priority={false} />
          <div className="walkin-scrim-layer walkin-scrim-interior-layer" aria-hidden="true" />
          <div className="walkin-static-content">
            <InsideLatahContent />
          </div>
        </div>
      </noscript>
    </section>
  );
}
