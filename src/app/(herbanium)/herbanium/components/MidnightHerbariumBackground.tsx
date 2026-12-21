'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  evaluateExposureBreath,
  LOOP_DURATION,
  normalizeLoopTime,
} from '../lib/herbarium/animation';
import { renderSpecimen } from '../lib/herbarium/botanicalRenderer';
import { HERBARIUM_SPECIMENS } from '../lib/herbarium/composition';
import {
  DEFAULT_DUAL_THEME,
  deriveHerbariumPalette,
  DerivedHerbariumPalette,
  DualColorTheme,
} from '../lib/herbarium/palette';
import {
  allocateCyanotypeTextures,
  CachedCyanotypeTextures,
  createPrecomputedPaperField,
  PrecomputedPaperField,
  tintCyanotypeTextures,
} from '../lib/herbarium/paperTexture';
import {
  BotanicalSpecimen,
  DepthLayer,
  LOGICAL_HEIGHT,
  LOGICAL_WIDTH,
  ViewportTransform,
} from '../lib/herbarium/types';
import { computeViewportTransform } from '../lib/herbarium/viewport';
import DualColorWheelControl from './DualColorWheelControl';

export interface MidnightHerbariumBackgroundProps {
  /** Optional className for embedding inside a sized parent container */
  className?: string;
  /** Whether to show the unobtrusive floating dual-color wheel toggle (default: true) */
  showColorControl?: boolean;
}

const DEPTH_ORDER: DepthLayer[] = ['background', 'midground', 'foreground'];

const SPECIMENS_BY_DEPTH: Record<DepthLayer, BotanicalSpecimen[]> = {
  background: HERBARIUM_SPECIMENS.filter((s) => s.depth === 'background'),
  midground: HERBARIUM_SPECIMENS.filter((s) => s.depth === 'midground'),
  foreground: HERBARIUM_SPECIMENS.filter((s) => s.depth === 'foreground'),
};

/**
 * Self-contained, continuously animated 19th-century botanical photogram background.
 * Uses a single shared 16-second seamless periodic loop, precomputed offscreen paper
 * heightfields for instant dual-color re-tinting, arc-length-preserving elastic stem
 * bending, and high-DPI responsive cover rendering.
 */
export default function MidnightHerbariumBackground({
  className,
  showColorControl = true,
}: MidnightHerbariumBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [theme, setTheme] = useState<DualColorTheme>(DEFAULT_DUAL_THEME);

  const derivedPalette = useMemo(() => deriveHerbariumPalette(theme), [theme]);
  const paletteRef = useRef<DerivedHerbariumPalette>(derivedPalette);

  // Refs shared with the live canvas loop so color updates re-tint in place without restarting RAF
  const paperFieldRef = useRef<PrecomputedPaperField | null>(null);
  const texturesRef = useRef<CachedCyanotypeTextures | null>(null);
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const repaintStaticRef = useRef<(() => void) | null>(null);

  // Keep refs updated and re-tint the cached paper canvas immediately when user changes colors
  useEffect(() => {
    paletteRef.current = derivedPalette;
    if (paperFieldRef.current && texturesRef.current && scratchCanvasRef.current) {
      tintCyanotypeTextures(
        paperFieldRef.current,
        texturesRef.current,
        derivedPalette,
        scratchCanvasRef.current
      );
      repaintStaticRef.current?.();
    }
  }, [derivedPalette]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Optional query parameter ?t=<seconds> allows deterministic frame inspection
    const params = new URLSearchParams(window.location.search);
    const fixedTimeParam = params.get('t');
    const fixedTime =
      fixedTimeParam !== null && !Number.isNaN(Number(fixedTimeParam))
        ? normalizeLoopTime(Number(fixedTimeParam))
        : null;

    // Compute paper FBM heightfield ONCE, then tint with active dual-color palette
    const field = createPrecomputedPaperField();
    const textures = allocateCyanotypeTextures();
    const scratchCanvas = document.createElement('canvas');

    paperFieldRef.current = field;
    texturesRef.current = textures;
    scratchCanvasRef.current = scratchCanvas;

    tintCyanotypeTextures(field, textures, paletteRef.current, scratchCanvas);

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let viewTransform: ViewportTransform = computeViewportTransform(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight
    );

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const cssW = Math.max(1, Math.round(rect.width || window.innerWidth));
      const cssH = Math.max(1, Math.round(rect.height || window.innerHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      viewTransform = computeViewportTransform(cssW, cssH);
    };

    const drawFrame = (loopTimeSeconds: number) => {
      const activePalette = paletteRef.current;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fallback fill outside logical cover bounds synced to active paper color
      ctx.fillStyle = activePalette.paperHex;
      ctx.fillRect(0, 0, viewTransform.viewportWidth, viewTransform.viewportHeight);

      // Apply responsive 1600x900 uniform-scale cover transform
      ctx.translate(viewTransform.offsetX, viewTransform.offsetY);
      ctx.scale(viewTransform.scale, viewTransform.scale);

      // 1. Cached photographic paper base tinted to active dual-color palette
      ctx.drawImage(textures.paperCanvas, 0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      // 2. Ultra-subtle evolving atmospheric exposure drift (16s periodic, pre-baked sprites)
      const breath = evaluateExposureBreath(loopTimeSeconds, reducedMotion);

      ctx.save();
      ctx.globalAlpha = breath.toneOpacity * 1.35;
      ctx.drawImage(
        textures.veilDarkCanvas,
        520 + breath.shiftX1 - 560,
        360 + breath.shiftY1 - 560,
        1120,
        1120
      );
      ctx.globalAlpha = breath.toneOpacity * 1.15;
      ctx.drawImage(
        textures.veilLightCanvas,
        1180 + breath.shiftX2 - 540,
        600 + breath.shiftY2 - 540,
        1080,
        1080
      );
      ctx.restore();

      // 3. Render all botanical specimens ordered strictly by depth layer
      for (const layer of DEPTH_ORDER) {
        const group = SPECIMENS_BY_DEPTH[layer];
        for (let i = 0; i < group.length; i++) {
          renderSpecimen(ctx, group[i], loopTimeSeconds, reducedMotion, activePalette.tones);
        }
      }

      ctx.restore();
    };

    syncCanvasSize();
    canvas.dataset.reducedMotion = String(reducedMotion);

    let rafId: number | null = null;
    let yieldTimerId: number | null = null;
    let startTimestamp: number | null = null;

    const scheduleNext = (frameDurationMs: number) => {
      if (frameDurationMs > 28) {
        yieldTimerId = window.setTimeout(() => {
          yieldTimerId = null;
          rafId = window.requestAnimationFrame(tick);
        }, 12);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      rafId = null;
      if (startTimestamp === null) {
        startTimestamp = now;
      }
      const frameStart = performance.now();
      const elapsedSeconds = (now - startTimestamp) / 1000;
      const loopTime = normalizeLoopTime(elapsedSeconds);
      drawFrame(loopTime);
      const frameDurationMs = performance.now() - frameStart;
      scheduleNext(frameDurationMs);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (yieldTimerId !== null) {
        window.clearTimeout(yieldTimerId);
        yieldTimerId = null;
      }
    };

    const startOrRenderStatic = () => {
      stopLoop();
      canvas.dataset.reducedMotion = String(reducedMotion);

      if (fixedTime !== null) {
        drawFrame(fixedTime);
        return;
      }

      if (reducedMotion) {
        drawFrame(0);
        return;
      }

      startTimestamp = null;
      rafId = window.requestAnimationFrame(tick);
    };

    repaintStaticRef.current = () => {
      if (reducedMotion || fixedTime !== null) {
        drawFrame(fixedTime ?? 0);
      }
    };

    startOrRenderStatic();

    const handleResize = () => {
      syncCanvasSize();
      if (reducedMotion || fixedTime !== null) {
        drawFrame(fixedTime ?? 0);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    const handleMotionPrefChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      startOrRenderStatic();
    };
    mediaQuery.addEventListener('change', handleMotionPrefChange);

    return () => {
      stopLoop();
      repaintStaticRef.current = null;
      paperFieldRef.current = null;
      texturesRef.current = null;
      scratchCanvasRef.current = null;
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      mediaQuery.removeEventListener('change', handleMotionPrefChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={
        className ??
        'fixed inset-0 h-screen w-screen overflow-hidden'
      }
      style={{ backgroundColor: derivedPalette.paperHex }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Midnight Herbarium animated botanical photogram background"
        data-testid="midnight-herbarium-canvas"
        data-loop-duration={String(LOOP_DURATION)}
        data-specimen-count={String(HERBARIUM_SPECIMENS.length)}
        data-paper-color={derivedPalette.paperHex}
        data-flora-color={derivedPalette.floraHex}
        className="block h-full w-full"
      />
      {showColorControl && (
        <DualColorWheelControl theme={theme} onChange={setTheme} />
      )}
    </div>
  );
}
