'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import {
  Ruler,
  Shield,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import {
  BOOT_BUILDS,
  LASTS,
  LEATHERS,
  OUTSOLES,
  SIZES,
  WIDTHS,
  type BootBuild,
  type BuildId,
  type LeatherId,
} from '../../data/latahData';
import { BOOT_CUTOUT_MANIFEST, type BootCutoutKey } from '../../data/latahMedia';
import {
  calculateConfiguratorTotal,
  formatWholeDollars,
  type PairConfig,
} from '../../lib/latahLogic';
import {
  computeBezierFlightKeyframes,
  computeCarouselSlotPose,
  computeCircularOffset,
  computeFitBox,
  computeLayerParallaxTransform,
  computeParallaxStep,
  computeSharedMaxAspectRatio,
  resolveNextBuildIndex,
} from './bootStageMath';
import { motion, useReducedMotion } from 'motion/react';
import { LatahPicture } from './LatahMedia';
import {
  AnimatedDollars,
  AnimatedInlineValue,
  SPRING_PILL,
  SPRING_TACTILE,
} from './MotionPrimitives';

interface BootSelectorStageProps {
  config: PairConfig;
  bagCount: number;
  onSelectBuildForConfig: (buildId: BuildId, leatherOverride?: LeatherId) => void;
  onUpdateSize: (size: string) => void;
  onUpdateWidth: (width: string) => void;
  onAddPairToBag: (
    triggerEl: HTMLElement | null,
    options?: { deferOpenDrawer?: boolean },
  ) => void;
  onOpenBagDrawer: () => void;
}

const ALL_KEYS: BootCutoutKey[] = [
  'builderpro',
  'hotshot',
  'falcon',
  'overlander',
  'lineman',
  'station',
  'ranger',
  'packer',
  'mocwork',
  'urbanlogger',
];

const SHARED_BOX_AR = computeSharedMaxAspectRatio(
  ALL_KEYS.map((key) => ({
    bbox: BOOT_CUTOUT_MANIFEST[key].bbox,
    imgWidth: BOOT_CUTOUT_MANIFEST[key].width,
    imgHeight: BOOT_CUTOUT_MANIFEST[key].height,
    shaftScale: BOOT_CUTOUT_MANIFEST[key].shaftScale,
  })),
);

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function SlideSlot({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const [displayed, setDisplayed] = useState(value);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const tokenRef = useRef(0);

  useEffect(() => {
    if (value === displayed) return;
    tokenRef.current += 1;
    const token = tokenRef.current;
    const el = innerRef.current;

    if (!el || typeof el.animate !== 'function' || prefersReducedMotion()) {
      const raf = window.requestAnimationFrame(() => {
        if (tokenRef.current === token) setDisplayed(value);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    el.getAnimations().forEach((a) => a.cancel());
    const outAnim = el.animate(
      [
        { transform: 'translateY(0%)', opacity: 1 },
        { transform: 'translateY(-100%)', opacity: 0 },
      ],
      { duration: 240, easing: 'cubic-bezier(0.5, 0, 0.75, 0)', fill: 'forwards' },
    );

    const onFinish = () => {
      if (tokenRef.current !== token) return;
      setDisplayed(value);
      requestAnimationFrame(() => {
        if (tokenRef.current !== token || !innerRef.current) return;
        innerRef.current.getAnimations().forEach((a) => a.cancel());
        innerRef.current.animate(
          [
            { transform: 'translateY(100%)', opacity: 0 },
            { transform: 'translateY(0%)', opacity: 1 },
          ],
          { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' },
        );
      });
    };

    outAnim.finished.then(onFinish).catch(() => {});
  }, [value, displayed]);

  return (
    <span className="stage-slide-mask">
      <span ref={innerRef} className={className ? `stage-slide-inner ${className}` : 'stage-slide-inner'}>
        {displayed}
      </span>
    </span>
  );
}

export function BootSelectorStage({
  config,
  bagCount,
  onSelectBuildForConfig,
  onUpdateSize,
  onUpdateWidth,
  onAddPairToBag,
  onOpenBagDrawer,
}: BootSelectorStageProps) {
  const reducedMotion = useReducedMotion();
  const [notr, setNotr] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const [failedCutouts, setFailedCutouts] = useState<Partial<Record<BuildId, boolean>>>({});

  const sectionRef = useRef<HTMLElement | null>(null);
  const bootWrapRef = useRef<HTMLDivElement | null>(null);
  const bootTiltRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const ctaBadgeRef = useRef<HTMLSpanElement | null>(null);
  const layerRefs = useRef<Partial<Record<BuildId, HTMLDivElement | null>>>({});
  const discRefs = useRef<Partial<Record<BuildId, HTMLButtonElement | null>>>({});

  const prevBuildIdRef = useRef<BuildId>(config.buildId);
  const prevCarouselIndexRef = useRef<number | null>(null);
  const switchTokenRef = useRef(0);
  const switchingRef = useRef(false);
  const pendingSwitchRef = useRef<{ id: BuildId; dir: 1 | -1 } | null>(null);
  const pendingDirRef = useRef<1 | -1>(1);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const openDrawerTimerRef = useRef<number | null>(null);
  const activeFlyerRef = useRef<HTMLDivElement | null>(null);

  const activeBuild: BootBuild = useMemo(
    () => BOOT_BUILDS.find((b) => b.id === config.buildId) ?? BOOT_BUILDS[0],
    [config.buildId],
  );

  const activeIndex = useMemo(() => {
    const idx = BOOT_BUILDS.findIndex((b) => b.id === config.buildId);
    return idx >= 0 ? idx : 0;
  }, [config.buildId]);

  const activeCutout = BOOT_CUTOUT_MANIFEST[config.buildId];
  const activeLeather = LEATHERS[config.leatherId];
  const activeLast = LASTS[config.lastId];
  const activeOutsole = OUTSOLES.find((o) => o.id === config.outsoleId) ?? OUTSOLES[0];
  const totalPrice = calculateConfiguratorTotal(config);
  const benchCoordinate = `${activeLast.monoCode}, ${config.size} ${config.width}, ${activeLeather.name}, ${activeOutsole.name}`;
  const compactCoord = `${activeLast.monoCode}, ${config.size} ${config.width}, ${activeLeather.name}`;

  // Remove initial .notr class cleanly after two frames
  useEffect(() => {
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setNotr(false);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, []);

  // Cleanup timers and any active flying boot clone on unmount
  useEffect(() => {
    return () => {
      if (openDrawerTimerRef.current !== null) {
        window.clearTimeout(openDrawerTimerRef.current);
      }
      if (activeFlyerRef.current) {
        activeFlyerRef.current.remove();
        activeFlyerRef.current = null;
      }
    };
  }, []);

  // Position circular carousel slots so activeIndex is always dead-center and seam wraps never cross the middle
  useLayoutEffect(() => {
    const total = BOOT_BUILDS.length;
    const prevIdx = prevCarouselIndexRef.current;
    const step = prevIdx === null ? 0 : computeCircularOffset(activeIndex, prevIdx, total);
    const reduced = prefersReducedMotion();

    const applyPose = (
      el: HTMLButtonElement,
      pose: ReturnType<typeof computeCarouselSlotPose>,
    ) => {
      el.style.setProperty('--cx', String(pose.xUnits));
      el.style.setProperty('--cy', `${pose.yPx}px`);
      el.style.setProperty('--cs', String(pose.scale));
      el.style.setProperty('--co', String(pose.opacity));
      el.style.setProperty('--cz', String(pose.zIndex));
      el.dataset.carouselHidden = pose.interactive ? 'false' : 'true';
    };

    const wrappedEls: HTMLButtonElement[] = [];

    if (prevIdx !== null && step !== 0 && !reduced) {
      BOOT_BUILDS.forEach((build, idx) => {
        const el = discRefs.current[build.id];
        if (!el) return;
        const prevOffset = computeCircularOffset(idx, prevIdx, total);
        const nextOffset = computeCircularOffset(idx, activeIndex, total);
        const expectedStartOffset = nextOffset + step;
        if (expectedStartOffset !== prevOffset) {
          el.style.transition = 'none';
          applyPose(el, computeCarouselSlotPose(expectedStartOffset));
          wrappedEls.push(el);
        }
      });

      if (wrappedEls.length > 0 && trackRef.current) {
        void trackRef.current.offsetWidth;
        for (const el of wrappedEls) {
          el.style.transition = '';
        }
      }
    }

    BOOT_BUILDS.forEach((build, idx) => {
      const el = discRefs.current[build.id];
      if (!el) return;
      const offset = computeCircularOffset(idx, activeIndex, total);
      applyPose(el, computeCarouselSlotPose(offset));
    });

    prevCarouselIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Queue-safe boot switch dispatcher (uses shortest circular path direction)
  const goToBuild = useCallback(
    (targetId: BuildId, dirHint?: 1 | -1) => {
      if (targetId === config.buildId) return;
      const curIdx = BOOT_BUILDS.findIndex((b) => b.id === config.buildId);
      const nextIdx = BOOT_BUILDS.findIndex((b) => b.id === targetId);
      const circularDelta = computeCircularOffset(nextIdx, curIdx, BOOT_BUILDS.length);
      const dir: 1 | -1 = dirHint ?? (circularDelta >= 0 ? 1 : -1);

      if (switchingRef.current && !prefersReducedMotion()) {
        pendingSwitchRef.current = { id: targetId, dir };
        return;
      }

      pendingDirRef.current = dir;
      onSelectBuildForConfig(targetId);
    },
    [config.buildId, onSelectBuildForConfig],
  );

  // Non-overlapping WAAPI choreography when active build changes
  useLayoutEffect(() => {
    const prevId = prevBuildIdRef.current;
    const nextId = config.buildId;
    if (prevId === nextId) return;

    prevBuildIdRef.current = nextId;
    switchTokenRef.current += 1;
    const token = switchTokenRef.current;
    const dir = pendingDirRef.current;

    if (prefersReducedMotion()) {
      switchingRef.current = false;
      pendingSwitchRef.current = null;
      return;
    }

    switchingRef.current = true;

    const prevLayer = layerRefs.current[prevId];
    const nextLayer = layerRefs.current[nextId];

    // 1. Old boot sweeps out cleanly (360ms) before new boot glides in
    if (prevLayer && typeof prevLayer.animate === 'function') {
      prevLayer.dataset.layerState = 'exiting';
      prevLayer.getAnimations().forEach((a) => a.cancel());
      const outAnim = prevLayer.animate(
        [
          { transform: 'translate3d(0%, 0, 0) rotate(0deg)', opacity: 1 },
          {
            transform: `translate3d(${dir * -32}%, 0, 0) rotate(${dir * -6}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 360,
          easing: 'cubic-bezier(0.45, 0, 0.55, 1)',
          fill: 'forwards',
        },
      );
      outAnim.finished
        .then(() => {
          if (switchTokenRef.current !== token) return;
          if (prevLayer.dataset.bootLayer !== config.buildId) {
            prevLayer.dataset.layerState = 'hidden';
          }
          outAnim.cancel();
        })
        .catch(() => {});
    }

    // 2. New boot glides in after old boot clears (delay 360ms, duration 760ms)
    if (nextLayer && typeof nextLayer.animate === 'function') {
      nextLayer.dataset.layerState = 'active';
      nextLayer.getAnimations().forEach((a) => a.cancel());
      const inAnim = nextLayer.animate(
        [
          {
            transform: `translate3d(${dir * 32}%, 0, 0) rotate(${dir * 6}deg)`,
            opacity: 0,
          },
          { transform: 'translate3d(0%, 0, 0) rotate(0deg)', opacity: 1 },
        ],
        {
          duration: 760,
          delay: 360,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        },
      );
      inAnim.finished
        .then(() => {
          if (switchTokenRef.current !== token) return;
          switchingRef.current = false;
          const queued = pendingSwitchRef.current;
          if (queued) {
            pendingSwitchRef.current = null;
            if (queued.id !== nextId) {
              pendingDirRef.current = queued.dir;
              onSelectBuildForConfig(queued.id);
            }
          }
        })
        .catch(() => {
          if (switchTokenRef.current === token) {
            switchingRef.current = false;
          }
        });
    } else {
      switchingRef.current = false;
    }

  }, [config.buildId, onSelectBuildForConfig]);

  // Fine-pointer grounded cursor parallax & subtle 3D boot tilt (paused off-screen via IntersectionObserver)
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 60rem)');
    if (!finePointer.matches) return;

    const section = sectionRef.current;
    if (!section) return;

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let visible = true;
    let rafId = 0;

    const pxNodes = Array.from(section.querySelectorAll<HTMLElement>('.stage-px')).map((el) => ({
      el,
      depth: Number(el.dataset.d || '0'),
    }));

    const applyTransforms = (bootTransform: string) => {
      const tiltEl = bootTiltRef.current;
      if (tiltEl) {
        tiltEl.style.transform = bootTransform;
      }
      for (const item of pxNodes) {
        item.el.style.transform = computeLayerParallaxTransform(mx, my, item.depth);
      }
    };

    const tick = () => {
      rafId = 0;
      if (!visible) return;
      const step = computeParallaxStep(mx, my, tx, ty, 0.07);
      mx = step.mx;
      my = step.my;
      applyTransforms(step.bootTransform);
      if (!step.settled) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ensureLoop = () => {
      if (!rafId && visible && finePointer.matches) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== 'mouse' || !finePointer.matches) return;
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      ensureLoop();
    };

    const handlePointerLeave = () => {
      tx = 0;
      ty = 0;
      ensureLoop();
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              visible = Boolean(entries[0]?.isIntersecting);
              if (!visible && rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
              } else if (visible && (Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002)) {
                ensureLoop();
              }
            },
            { threshold: 0.02 },
          )
        : null;

    observer?.observe(section);
    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const handleStep = useCallback(
    (delta: -1 | 1, wrap = false) => {
      if (BOOT_BUILDS.length <= 1) return;
      const nextIdx = resolveNextBuildIndex(activeIndex, delta, BOOT_BUILDS.length, wrap);
      const nextBuild = BOOT_BUILDS[nextIdx];
      if (nextBuild && nextBuild.id !== config.buildId) {
        goToBuild(nextBuild.id, delta);
      }
    },
    [activeIndex, config.buildId, goToBuild],
  );

  const handleSectionKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1, true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1, true);
    }
  };

  const handleStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleStagePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || e.pointerType === 'mouse') return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      handleStep(dx < 0 ? 1 : -1, true);
    }
  };

  const handleStagePointerCancel = () => {
    swipeStartRef.current = null;
  };

  // Quadratic Bezier boot-to-bag flight
  const launchBootFlight = useCallback(
    (onLanded: () => void) => {
      const stageWrap = bootWrapRef.current;
      const headerBagButtons = Array.from(
        document.querySelectorAll<HTMLElement>('[data-bag-trigger]'),
      );
      const headerBagBtn = headerBagButtons.find((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      });
      const targetEl = headerBagBtn ?? ctaBadgeRef.current;
      const bootAsset = BOOT_CUTOUT_MANIFEST[config.buildId];

      if (!stageWrap || !targetEl || failedCutouts[config.buildId]) {
        onLanded();
        return;
      }

      const startRect = stageWrap.getBoundingClientRect();
      const endRect = targetEl.getBoundingClientRect();
      if (startRect.width <= 0 || startRect.height <= 0 || endRect.width <= 0) {
        onLanded();
        return;
      }

      const fit = computeFitBox(
        bootAsset.bbox,
        bootAsset.width,
        bootAsset.height,
        SHARED_BOX_AR,
        bootAsset.shaftScale,
      );

      if (activeFlyerRef.current) {
        activeFlyerRef.current.remove();
        activeFlyerRef.current = null;
      }

      const flyer = document.createElement('div');
      flyer.className = 'boot-flyer';
      flyer.setAttribute('aria-hidden', 'true');
      flyer.style.left = `${startRect.left}px`;
      flyer.style.top = `${startRect.top}px`;
      flyer.style.width = `${startRect.width}px`;
      flyer.style.height = `${startRect.height}px`;

      const fitBox = document.createElement('div');
      fitBox.className = 'boot-fit';
      fitBox.dataset.boot = config.buildId;

      const img = document.createElement('img');
      img.className = 'boot-flyer-img';
      img.alt = '';
      img.src = bootAsset.srcWebp800 ?? bootAsset.src;
      img.style.width = `${fit.imgWidthPct}%`;
      img.style.height = `${fit.imgHeightPct}%`;
      img.style.left = `${fit.imgLeftPct}%`;
      img.style.top = `${fit.imgTopPct}%`;

      fitBox.appendChild(img);
      flyer.appendChild(fitBox);
      const scopedSection = sectionRef.current?.closest<HTMLElement>(
        '[data-ol-template="latahbootworks"], .ol-latahbootworks',
      );
      let flyerHost: HTMLElement = document.body;
      if (scopedSection) {
        const portalId = 'ol-latahbootworks-portal';
        let portal = document.getElementById(portalId);
        if (!portal) {
          portal = document.createElement('div');
          portal.id = portalId;
          portal.className = 'ol-latahbootworks ol-latahbootworks-portal';
          document.body.appendChild(portal);
        }
        flyerHost = portal;
      }
      flyerHost.appendChild(flyer);
      activeFlyerRef.current = flyer;

      const frames = computeBezierFlightKeyframes(startRect, endRect, 16);
      const waapiFrames: Keyframe[] = frames.map((f) => ({
        offset: f.offset,
        transform: f.transform,
        opacity: f.opacity,
      }));

      const cleanup = () => {
        if (activeFlyerRef.current === flyer) {
          activeFlyerRef.current = null;
        }
        flyer.remove();
      };

      const finishLanding = () => {
        cleanup();
        if (ctaBadgeRef.current && typeof ctaBadgeRef.current.animate === 'function') {
          ctaBadgeRef.current.animate(
            [
              { transform: 'scale(0.8)', offset: 0 },
              { transform: 'scale(1.2)', offset: 0.55 },
              { transform: 'scale(1)', offset: 1 },
            ],
            { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
          );
        }
        if (typeof targetEl.animate === 'function') {
          targetEl.animate(
            [
              { transform: 'scale(1)', offset: 0 },
              { transform: 'scale(1.07)', offset: 0.45 },
              { transform: 'scale(1)', offset: 1 },
            ],
            { duration: 240, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
          );
        }
        openDrawerTimerRef.current = window.setTimeout(() => {
          openDrawerTimerRef.current = null;
          onLanded();
        }, 180);
      };

      if (typeof flyer.animate !== 'function') {
        finishLanding();
        return;
      }

      const anim = flyer.animate(waapiFrames, {
        duration: 820,
        easing: 'cubic-bezier(0.45, 0, 0.35, 1)',
        fill: 'forwards',
      });
      anim.finished.then(finishLanding).catch(cleanup);
    },
    [config.buildId, failedCutouts],
  );

  const handleAddClick = (triggerEl: HTMLButtonElement) => {
    const reduced = prefersReducedMotion();
    const msg = `Added ${activeBuild.name} (${benchCoordinate}) to order bag at ${formatWholeDollars(totalPrice)}.`;
    setAnnouncement(msg);

    if (openDrawerTimerRef.current !== null) {
      window.clearTimeout(openDrawerTimerRef.current);
      openDrawerTimerRef.current = null;
    }

    if (reduced) {
      onAddPairToBag(triggerEl, { deferOpenDrawer: false });
      return;
    }

    onAddPairToBag(triggerEl, { deferOpenDrawer: true });
    launchBootFlight(() => {
      onOpenBagDrawer();
    });
  };

  return (
    <section
      ref={sectionRef}
      id="builds"
      data-build-theme={config.buildId}
      data-testid="boot-selector-stage"
      onKeyDown={handleSectionKeyDown}
      className={notr ? 'anchored-section boot-stage-section notr' : 'anchored-section boot-stage-section'}
    >
      <div className="stage-shell">
        {/* Top-Left: Stage Title & Vertical Spec Stack */}
        <div className="stage-tl stage-px" data-d="7">
          <div className="stage-tl-head">
            <h2 className="stage-heading">2.0 Choose your build</h2>

            <p className="stage-filter-count">
              {BOOT_BUILDS.length} flagship builds
            </p>
          </div>

          <div className="stage-spec-stack">
            <div className="stage-spec-head">
              <div className="stage-index-badge" aria-hidden="true">
                <SlideSlot value={activeCutout.indexLabel} />
              </div>
              <div className="stage-spec-head-copy">
                <h3 className="stage-spec-model">
                  <SlideSlot value={activeCutout.specTitle} />
                </h3>
                <p className="stage-spec-sub">
                  <SlideSlot value={activeCutout.specSubtitle} />
                </p>
              </div>
            </div>

            <ul className="stage-spec-rows">
              <li className="stage-spec-row">
                <span className="stage-icon-token" aria-hidden="true">
                  <Ruler size={16} strokeWidth={1.5} />
                </span>
                <div className="stage-spec-row-copy">
                  <span className="stage-spec-val">
                    <SlideSlot value={activeLast.name} />
                  </span>
                  <span className="stage-spec-cap">Last profile</span>
                </div>
              </li>

              <li className="stage-spec-row">
                <span className="stage-icon-token" aria-hidden="true">
                  <Shield size={16} strokeWidth={1.5} />
                </span>
                <div className="stage-spec-row-copy">
                  <span className="stage-spec-val">
                    <SlideSlot value={activeLeather.name} />
                  </span>
                  <span className="stage-spec-cap">7 to 8 oz leather</span>
                </div>
              </li>

              <li className="stage-spec-row">
                <span className="stage-icon-token" aria-hidden="true">
                  <Wrench size={16} strokeWidth={1.5} />
                </span>
                <div className="stage-spec-row-copy">
                  <span className="stage-spec-val">
                    <SlideSlot value={activeOutsole.name} />
                  </span>
                  <span className="stage-spec-cap">Replaceable sole</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Center Theater: Cut-Out Boot + Circular Rail */}
        <div className="stage-center">
          <div
            role="region"
            aria-label={`${activeBuild.name} showcase. Use Left and Right arrow keys or swipe horizontally to step flagship builds.`}
            tabIndex={0}
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerCancel}
            className="stage-hero-zone"
          >
            {/* Centered Hero Transparent Cut-Out Boot */}
            <div ref={bootWrapRef} className="stage-boot-wrap">
              <div ref={bootTiltRef} className="stage-boot-tilt">
                {BOOT_BUILDS.map((build) => {
                  const cutout = BOOT_CUTOUT_MANIFEST[build.id];
                  const isActive = build.id === config.buildId;
                  const layerState = isActive ? 'active' : 'hidden';
                  const hasFailed = Boolean(failedCutouts[build.id]);

                  return (
                    <div
                      key={build.id}
                      ref={(el) => {
                        layerRefs.current[build.id] = el;
                      }}
                      data-boot-layer={build.id}
                      data-layer-state={layerState}
                      aria-hidden={!isActive}
                      className="boot-layer"
                    >
                      {hasFailed ? (
                        <figure className="boot-fallback-frame">
                          <LatahPicture
                            id={cutout.fallbackMediaId}
                            priority={build.id === 'builderpro'}
                            sizes="(min-width: 60rem) 440px, 78vw"
                          />
                        </figure>
                      ) : (
                        <div data-boot={build.id} className="boot-fit">
                          <picture className="boot-cutout-picture">
                            {cutout.srcWebp800 && cutout.srcWebp1600 && (
                              <source
                                type="image/webp"
                                srcSet={`${cutout.srcWebp800} 800w, ${cutout.srcWebp1600} 1600w`}
                                sizes="(min-width: 60rem) 460px, 78vw"
                              />
                            )}
                            <img
                              src={cutout.src}
                              alt={cutout.alt}
                              width={cutout.width}
                              height={cutout.height}
                              loading={build.id === 'builderpro' ? 'eager' : 'lazy'}
                              decoding="async"
                              draggable={false}
                              className="boot-cutout-img"
                              onError={() =>
                                setFailedCutouts((prev) => ({ ...prev, [build.id]: true }))
                              }
                            />
                          </picture>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Centered Circular Boot Carousel (Active Boot Always in the Middle) */}
          <div
            className="stage-selector stage-px"
            data-d="4"
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerCancel}
          >
            <div
              ref={trackRef}
              role="group"
              aria-label="Select flagship boot build"
              className="stage-rail-track"
            >
              {BOOT_BUILDS.map((build, idx) => {
                const cutout = BOOT_CUTOUT_MANIFEST[build.id];
                const isSelected = build.id === config.buildId;
                const hasFailed = Boolean(failedCutouts[build.id]);
                const offset = computeCircularOffset(idx, activeIndex, BOOT_BUILDS.length);
                const pose = computeCarouselSlotPose(offset);

                return (
                  <button
                    key={build.id}
                    ref={(el) => {
                      discRefs.current[build.id] = el;
                    }}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${cutout.indexLabel} ${cutout.shortName} ${formatWholeDollars(build.basePrice)}`}
                    data-carousel-offset={offset}
                    data-carousel-hidden={pose.interactive ? 'false' : 'true'}
                    tabIndex={pose.interactive ? 0 : -1}
                    onClick={() => goToBuild(build.id)}
                    className="stage-disc-btn"
                  >
                    <span className="stage-disc-boot" aria-hidden="true">
                      {hasFailed ? (
                        <LatahPicture
                          id={cutout.fallbackMediaId}
                          sizes="120px"
                        />
                      ) : (
                        <span data-boot={build.id} className="boot-fit">
                          <picture className="boot-cutout-picture">
                            {cutout.srcWebp800 && (
                              <source type="image/webp" srcSet={cutout.srcWebp800} />
                            )}
                            <img
                              src={cutout.src}
                              alt=""
                              width={cutout.width}
                              height={cutout.height}
                              loading="eager"
                              decoding="async"
                              draggable={false}
                              className="boot-cutout-img"
                            />
                          </picture>
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top-Right (Desktop) / Below Rail (Mobile): BOOTS Watermark & Size/Width Selector */}
        <div className="stage-tr stage-px" data-d="7">
          <div className="stage-watermark" aria-hidden="true">
            BOOTS
          </div>

          <div className="stage-size-panel" aria-label="Boot size and width selector">
            <div className="stage-size-head">
              <span className="stage-size-heading">Size &amp; width</span>
              <span className="stage-size-current" data-testid="stage-selected-size">
                <AnimatedInlineValue valueKey={`${config.size}-${config.width}`}>
                  US {config.size} · {config.width}
                </AnimatedInlineValue>
              </span>
            </div>

            <div className="stage-size-group">
              <span className="stage-size-label" id="stage-length-label">
                Length (US)
              </span>
              <div
                role="group"
                aria-labelledby="stage-length-label"
                className="stage-size-grid"
              >
                {SIZES.map((size) => {
                  const isSelected = config.size === size;
                  return (
                    <motion.button
                      key={size}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`US size ${size}`}
                      onClick={() => onUpdateSize(size)}
                      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                      transition={SPRING_TACTILE}
                      className="stage-size-btn"
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="stage-size-active"
                          aria-hidden="true"
                          className="stage-size-active-bg"
                          transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                        />
                      )}
                      <span className="stage-size-btn-label">{size}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="stage-size-group">
              <span className="stage-size-label" id="stage-width-label">
                Width
              </span>
              <div
                role="group"
                aria-labelledby="stage-width-label"
                className="stage-width-grid"
              >
                {WIDTHS.map((width) => {
                  const isSelected = config.width === width;
                  return (
                    <motion.button
                      key={width}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`Width ${width}`}
                      onClick={() => onUpdateWidth(width)}
                      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                      transition={SPRING_TACTILE}
                      className="stage-size-btn"
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="stage-width-active"
                          aria-hidden="true"
                          className="stage-size-active-bg"
                          transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                        />
                      )}
                      <span className="stage-size-btn-label">{width}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Strip */}
        <div className="stage-bottom stage-px" data-d="5">
          {/* Bottom-Center: Compact Live Config Pill */}
          <div className="stage-bc">
            <span className="stage-bc-swatch" aria-hidden="true">
              <LatahPicture
                id={activeLeather.mediaId}
                priority={true}
                sizes="40px"
              />
            </span>
            <span className="stage-bc-coord" title={compactCoord}>
              <AnimatedInlineValue valueKey={compactCoord}>
                {compactCoord}
              </AnimatedInlineValue>
            </span>
          </div>

          {/* Bottom-Right: Primary Add pair to bag Pill CTA + Live Count Badge */}
          <div className="stage-br">
            <motion.button
              type="button"
              onClick={(e) => handleAddClick(e.currentTarget)}
              whileHover={reducedMotion ? undefined : { y: -2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              transition={SPRING_TACTILE}
              className="stage-bag-cta"
            >
              <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Add pair to bag</span>
              <AnimatedDollars amount={totalPrice} className="font-semibold" />
              <span
                ref={ctaBadgeRef}
                aria-label={`${bagCount} items in order bag`}
                className="stage-bag-cta-badge"
              >
                {bagCount}
              </span>
            </motion.button>
            <p role="status" aria-live="polite" className="sr-only">
              {announcement}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
