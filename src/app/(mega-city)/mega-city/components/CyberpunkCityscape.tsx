'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AtmosphereRenderer } from '../scene/atmosphereShader';
import {
  drawBlueprintGrid,
  drawDistantSkylineLayer,
  drawForegroundLayer,
  drawMidgroundBackLayer,
  drawMidgroundFrontLayer,
} from '../scene/cityLayers';
import { DynamicEnvironment } from '../scene/dynamicEffects';
import {
  COMPLETE_INTRO_PROGRESS,
  computeIntroProgress,
  INTRO_DURATION_SEC,
  IntroProgress,
} from '../scene/introTimeline';
import {
  clamp,
  computeViewportTransform,
  lerp,
  PALETTE,
  rgba,
  SCENE_HEIGHT,
  SCENE_WIDTH,
  ViewportTransform,
} from '../scene/palette';
import {
  createMainRailwaySpline,
  createParallaxCamera,
  generatePierPlacements,
  TrainTrafficEngine,
} from '../scene/railwayMath';
import { renderRailwayAndTrains } from '../scene/railwayRenderer';
import { createPrintPatterns, PrintPatterns } from '../scene/textures';

interface StaticLayerCache {
  distant: HTMLCanvasElement;
  midBack: HTMLCanvasElement;
  midFront: HTMLCanvasElement;
  foreground: HTMLCanvasElement;
  ready: boolean;
}

function buildStaticLayerCache(patterns: PrintPatterns): StaticLayerCache {
  const makeLayer = (
    drawFn: (c: CanvasRenderingContext2D) => void
  ): HTMLCanvasElement => {
    const canvas = document.createElement('canvas');
    canvas.width = SCENE_WIDTH;
    canvas.height = SCENE_HEIGHT;
    const c = canvas.getContext('2d');
    if (c) {
      drawFn(c);
    }
    return canvas;
  };

  return {
    distant: makeLayer((c) => drawDistantSkylineLayer(c, patterns, COMPLETE_INTRO_PROGRESS)),
    midBack: makeLayer((c) => drawMidgroundBackLayer(c, patterns, COMPLETE_INTRO_PROGRESS)),
    midFront: makeLayer((c) => drawMidgroundFrontLayer(c, patterns, COMPLETE_INTRO_PROGRESS)),
    foreground: makeLayer((c) => drawForegroundLayer(c, patterns, COMPLETE_INTRO_PROGRESS)),
    ready: true,
  };
}

export default function CyberpunkCityscape() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const svgOverlayRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const bgCanvas = bgCanvasRef.current;
    const mainCanvas = mainCanvasRef.current;
    if (!container || !bgCanvas || !mainCanvas) return;

    const mainCtx = mainCanvas.getContext('2d', { alpha: true });
    if (!mainCtx) return;

    // Query params & reduced-motion detection
    const params = new URLSearchParams(window.location.search);
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;
    const autostart = params.get('autostart') === '1';
    const introSecParam = params.get('introSec');
    const fixedIntroSec = introSecParam !== null ? parseFloat(introSecParam) : null;
    const skipIntro = autostart || reducedMotion;

    // Core simulation & rendering subsystems
    const atmosphere = new AtmosphereRenderer(bgCanvas);
    const patterns = createPrintPatterns(mainCtx);
    const spline = createMainRailwaySpline();
    const piers = generatePierPlacements(spline);
    const traffic = new TrainTrafficEngine(spline);
    const env = new DynamicEnvironment();

    if (skipIntro) {
      env.warmStart();
    }

    // Static layer cache built once intro reaches 100% completion for 60 FPS continuous motion
    let layerCache: StaticLayerCache | null = null;
    if (skipIntro) {
      layerCache = buildStaticLayerCache(patterns);
    }

    // GSAP-driven master intro clock (never resets or shifts geometry when complete)
    const introDriver = {
      seconds:
        fixedIntroSec !== null && !Number.isNaN(fixedIntroSec)
          ? clamp(fixedIntroSec, 0, INTRO_DURATION_SEC)
          : skipIntro
            ? INTRO_DURATION_SEC
            : 0,
    };

    let introTween: gsap.core.Tween | null = null;
    if (!skipIntro && fixedIntroSec === null) {
      introTween = gsap.to(introDriver, {
        seconds: INTRO_DURATION_SEC,
        duration: INTRO_DURATION_SEC,
        ease: 'none',
        onComplete: () => {
          introDriver.seconds = INTRO_DURATION_SEC;
          if (!layerCache) {
            layerCache = buildStaticLayerCache(patterns);
          }
        },
      });
    }

    // Viewport & adaptive DPR tracking
    let cssW = container.clientWidth || window.innerWidth;
    let cssH = container.clientHeight || window.innerHeight;
    let dpr = atmosphere.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    let vt: ViewportTransform = computeViewportTransform(cssW, cssH);

    const resize = () => {
      cssW = container.clientWidth || window.innerWidth;
      cssH = container.clientHeight || window.innerHeight;
      dpr = atmosphere.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      vt = computeViewportTransform(cssW, cssH);

      const pw = Math.max(1, Math.round(cssW * dpr));
      const ph = Math.max(1, Math.round(cssH * dpr));

      bgCanvas.width = pw;
      bgCanvas.height = ph;
      mainCanvas.width = pw;
      mainCanvas.height = ph;
    };
    resize();

    const onResize = () => resize();
    window.addEventListener('resize', onResize, { passive: true });

    // Restrained pointer interactivity state
    let targetPtrX = 0;
    let targetPtrY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let pointerSceneX = SCENE_WIDTH * 0.5;
    let pointerSceneY = SCENE_HEIGHT * 0.5;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = clamp(((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -1, 1);
      const ny = clamp(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1, -1, 1);
      targetPtrX = nx;
      targetPtrY = ny;
      pointerSceneX = (e.clientX - rect.left - vt.offsetX) / vt.scale;
      pointerSceneY = (e.clientY - rect.top - vt.offsetY) / vt.scale;
    };

    const onPointerLeave = () => {
      targetPtrX = 0;
      targetPtrY = 0;
      pointerSceneX = SCENE_WIDTH * 0.5;
      pointerSceneY = SCENE_HEIGHT * 0.5;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      container.dataset.reducedMotion = String(reducedMotion);
    };
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    // Pause cleanly when browser tab is hidden
    let hidden = document.hidden;
    let lastTimestamp = performance.now();
    let elapsedTime = 0;
    let rafId = 0;
    let lastAttrUpdate = 0;

    // Adaptive quality throttle counter for software renderers
    let slowFrameStreak = 0;

    const onVisibilityChange = () => {
      hidden = document.hidden;
      if (!hidden) {
        lastTimestamp = performance.now();
        if (introTween && introDriver.seconds < INTRO_DURATION_SEC) {
          introTween.resume();
        }
      } else if (introTween) {
        introTween.pause();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // WebGL context loss resilience
    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    bgCanvas.addEventListener('webglcontextlost', onContextLost);

    container.dataset.trainCount = String(traffic.trains.length);
    container.dataset.reducedMotion = String(reducedMotion);

    const drawFrame = (now: number) => {
      rafId = window.requestAnimationFrame(drawFrame);
      if (hidden) return;

      const rawDt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;
      const dt = clamp(rawDt, 0.001, 0.06);

      // Adaptive DPR downscale if device consistently exceeds 32ms/frame
      if (!atmosphere.isSoftwareGl && dpr > 1.1) {
        if (rawDt > 0.036) {
          slowFrameStreak++;
          if (slowFrameStreak > 45) {
            dpr = 1;
            const pw = Math.max(1, Math.round(cssW * dpr));
            const ph = Math.max(1, Math.round(cssH * dpr));
            bgCanvas.width = pw;
            bgCanvas.height = ph;
            mainCanvas.width = pw;
            mainCanvas.height = ph;
            slowFrameStreak = 0;
          }
        } else {
          slowFrameStreak = Math.max(0, slowFrameStreak - 1);
        }
      }

      elapsedTime += dt * (reducedMotion ? 0.25 : 1);

      // Exponential damping for smooth restrained pointer parallax
      const damp = 1 - Math.exp(-4.2 * dt);
      const maxPtr = reducedMotion ? 0.2 : 1.0;
      ptrX = lerp(ptrX, targetPtrX * maxPtr, damp);
      ptrY = lerp(ptrY, targetPtrY * maxPtr, damp);

      const intro: IntroProgress = computeIntroProgress(introDriver.seconds);

      // Update non-visual inspection data attributes at ~6Hz (zero React re-renders)
      if (now - lastAttrUpdate > 160) {
        lastAttrUpdate = now;
        container.dataset.scenePhase = intro.phaseName;
        container.dataset.introComplete = String(intro.isComplete);
        container.dataset.introProgress = intro.total.toFixed(2);
      }

      // Sync subtle SVG architectural drafting overlay opacity during Phases 1-4
      if (svgOverlayRef.current) {
        svgOverlayRef.current.style.opacity = String(
          Number((intro.blueprintAlpha * 0.72).toFixed(3))
        );
      }

      // Build static layer cache right as intro completes
      if (intro.isComplete && !layerCache) {
        layerCache = buildStaticLayerCache(patterns);
      }

      // Step trains (smoothly accelerate from 0 during Phase 4 into full cruise speed)
      if (intro.trainMotionFactor > 0.001) {
        const trainSpeedScale = intro.trainMotionFactor * (reducedMotion ? 0.25 : 1);
        traffic.step(dt, trainSpeedScale);
      }

      // Step continuous dynamic environment (steam, haze, windows, fans, cables, aircraft)
      env.update(dt, intro.machineryActivation, pointerSceneX, pointerSceneY, reducedMotion);

      // 1. Render Layer A (GLSL Sky, Monumental Vermilion Sun, Grain & Drifting Clouds)
      atmosphere.render(
        cssW,
        cssH,
        bgCanvas.width,
        bgCanvas.height,
        vt,
        elapsedTime,
        intro,
        ptrX,
        ptrY
      );

      // 2. Render Layers B -> C1 -> D (3D Railway & Trains) -> C2 -> E -> Atmospheric Polish
      const ctx = mainCtx;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);

      // Apply exact shared DPR + ViewportTransform so every layer aligns seamlessly
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(vt.offsetX, vt.offsetY);
      ctx.scale(vt.scale, vt.scale);

      // Phase 1 architectural construction blueprint lines
      if (intro.blueprintAlpha > 0.01) {
        drawBlueprintGrid(ctx, intro.blueprintAlpha);
      }

      // Distant aerial silhouettes crossing the hazy sky below the sun
      env.drawDistantAircraft(ctx, intro.distantHaze * intro.livingFactor + intro.machineryActivation * 0.4);

      // LAYER B: Distant Skyline & Mid-Distant Megastructures (subtle far parallax)
      ctx.save();
      ctx.translate(-ptrX * 8, -ptrY * 4);
      if (layerCache && intro.isComplete) {
        ctx.drawImage(layerCache.distant, 0, 0);
      } else {
        drawDistantSkylineLayer(ctx, patterns, intro);
      }
      env.drawWindows(ctx, 'distant', intro.lightsActivation);
      env.drawBeacons(ctx, 'distant', intro.lightsActivation);
      ctx.restore();

      // Atmospheric drifting mist separating distant skyline from midground
      env.drawHazeBand(ctx, 0, intro.distantHaze);

      // LAYER C1: Midground Back Architecture & Central Truss Bridges (behind railway)
      ctx.save();
      ctx.translate(-ptrX * 15, -ptrY * 7);
      if (layerCache && intro.isComplete) {
        ctx.drawImage(layerCache.midBack, 0, 0);
      } else {
        drawMidgroundBackLayer(ctx, patterns, intro);
      }
      ctx.restore();

      // Canyon atmospheric mist drifting beneath and behind the elevated railway
      env.drawHazeBand(ctx, 1, intro.distantHaze);

      // LAYER D: Shared 3D-Projected Sweeping Elevated Railway & Articulated Multi-Carriage Trains
      const parallaxCam = createParallaxCamera(ptrX, ptrY);
      renderRailwayAndTrains(ctx, spline, piers, traffic, parallaxCam, intro, patterns, elapsedTime);

      // LAYER C2: Iconic Right Modular Tower (cleanly occluding far-right viaduct exit!) & Left Stepped Block
      ctx.save();
      ctx.translate(-ptrX * 17, -ptrY * 8);
      if (layerCache && intro.isComplete) {
        ctx.drawImage(layerCache.midFront, 0, 0);
      } else {
        drawMidgroundFrontLayer(ctx, patterns, intro);
      }
      env.drawWindows(ctx, 'midground', intro.lightsActivation);
      env.drawFans(ctx, 'midground', intro.midgroundFill);
      env.drawCables(ctx, 'midground', intro.midgroundFill);
      env.drawSteam(ctx, 'midground');
      env.drawBeacons(ctx, 'midground', intro.lightsActivation);
      ctx.restore();

      // LAYER E: Foreground Dark Industrial Framing Structures, Overhead Bridge & Curved Pipes
      ctx.save();
      ctx.translate(-ptrX * 26, -ptrY * 12);
      if (layerCache && intro.isComplete) {
        ctx.drawImage(layerCache.foreground, 0, 0);
      } else {
        drawForegroundLayer(ctx, patterns, intro);
      }
      env.drawWindows(ctx, 'foreground', intro.lightsActivation);
      env.drawFans(ctx, 'foreground', intro.foregroundReveal);
      env.drawCables(ctx, 'foreground', intro.foregroundReveal);
      env.drawSteam(ctx, 'foreground');
      env.drawBeacons(ctx, 'foreground', intro.lightsActivation);
      ctx.restore();

      // Subtle sunlit dust motes drifting across the warm central canyon
      env.drawDustMotes(ctx, intro.machineryActivation);

      // Restrained local warm illumination response near pointer
      if (intro.isComplete && !reducedMotion) {
        const ptrGlow = ctx.createRadialGradient(
          pointerSceneX,
          pointerSceneY,
          10,
          pointerSceneX,
          pointerSceneY,
          280
        );
        ptrGlow.addColorStop(0, rgba(PALETTE.horizonPeach, 0.055));
        ptrGlow.addColorStop(1, rgba(PALETTE.horizonPeach, 0));
        ctx.fillStyle = ptrGlow;
        ctx.fillRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);
      }

      // Unified screen-print paper fiber grain overlay & subtle cinematic vignette
      if (patterns.paperGrain) {
        ctx.save();
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = patterns.paperGrain;
        ctx.fillRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);
        ctx.restore();
      }

      const vig = ctx.createRadialGradient(
        SCENE_WIDTH * 0.5,
        SCENE_HEIGHT * 0.44,
        SCENE_WIDTH * 0.28,
        SCENE_WIDTH * 0.5,
        SCENE_HEIGHT * 0.5,
        SCENE_WIDTH * 0.66
      );
      vig.addColorStop(0, 'rgba(20,19,18,0)');
      vig.addColorStop(1, 'rgba(20,19,18,0.28)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);

      ctx.restore();
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (introTween) introTween.kill();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
      bgCanvas.removeEventListener('webglcontextlost', onContextLost);
      atmosphere.dispose();
    };
  }, []);

  return (
    <main
      ref={containerRef}
      data-testid="cyberpunk-cityscape"
      aria-label="Animated retro-futuristic cyberpunk megacity illustration with elevated trains"
      className="relative w-screen h-screen overflow-hidden bg-[#F3E5C2] m-0 p-0"
    >
      {/* Layer A: WebGL GLSL atmospheric sky, vermilion sun, grain & organic drifting clouds */}
      <canvas
        ref={bgCanvasRef}
        data-testid="atmosphere-canvas"
        className="absolute inset-0 block w-full h-full"
      />

      {/* Layers B-E: Architectural city illustration, 3D elevated railway, articulated trains & particles */}
      <canvas
        ref={mainCanvasRef}
        data-testid="cityscape-canvas"
        className="absolute inset-0 block w-full h-full"
      />

      {/* Phase 1-3 crisp vector architectural drafting compass & technical alignment lines */}
      <svg
        ref={svgOverlayRef}
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <g stroke="#8B3727" strokeWidth="1" fill="none" opacity="0.45">
          <circle cx="960" cy="336" r="250" strokeDasharray="10 6" />
          <circle cx="960" cy="336" r="302" strokeDasharray="3 9" />
          <line x1="960" y1="0" x2="960" y2="1080" strokeDasharray="6 10" />
          <line x1="0" y1="468" x2="1920" y2="468" strokeDasharray="12 8" />
          <path d="M 790 1080 Q 1340 720 960 555 T 1650 515" strokeDasharray="8 6" strokeWidth="1.2" />
        </g>
      </svg>
    </main>
  );
}
