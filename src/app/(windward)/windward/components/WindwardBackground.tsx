'use client';

import React, { useEffect, useRef } from 'react';
import {
  STAGE_HEIGHT,
  STAGE_WIDTH,
  clamp,
  computeStageTransform,
  damp,
  lerp,
} from '../utils/math';
import {
  AtmospherePresetId,
  PALETTES,
  WindwardPalette,
  hexToRgba,
  lerpPalette,
} from '../utils/palette';
import {
  addHostScrollListener,
  getHostScrollRange,
  getHostScrollY,
} from '../utils/hostScroll';
import { getPaperGrainDataUrl } from '../geometry/paperTexture';
import {
  SCENE_ANCHORS,
  drawCitadelArchitectureAndScaffolding,
  drawFarRightCliffAndTower,
  drawForegroundPromontory,
  drawMainCitadelRockAndArch,
  drawSecondaryNeedleSpire,
} from '../geometry/spireGeometry';
import {
  INTRO_DURATION_SECONDS,
  IntroStageId,
  evaluateIntroReveal,
} from '../systems/IntroRevealTimeline';
import { WindField } from '../systems/WindField';
import { CloudSeaSystem } from '../systems/CloudSeaSystem';
import { WindmillAnimator } from '../systems/WindmillAnimator';
import { ClothAndBridgeSystem } from '../systems/ClothAndBridgeSystem';
import { GliderFlightSystem } from '../systems/GliderFlightSystem';
import { VegetationSystem } from '../systems/VegetationSystem';

export interface WindwardTelemetry {
  fps: number;
  revealProgress: number;
  stageId: IntroStageId;
  stageLabel: string;
}

export interface WindwardBackgroundProps {
  preset: AtmospherePresetId;
  paused: boolean;
  windStrength: number;
  parallaxEnabled: boolean;
  /** Manual scroll depth override (0..1) or null to follow live window scroll. */
  scrollOverride: number | null;
  /** Live scrub override for intro reveal (0..1) or null for automatic progression. */
  scrubReveal: number | null;
  /** Incremented to trigger a clean Replay Intro from 0. */
  replayNonce: number;
  /** Incremented to jump straight into the completed living loop. */
  skipNonce: number;
  /** Optional initial reveal lock from URL query params (?reveal=0.45 / ?skipReveal=1). */
  initialRevealLock: number | null;
  initialSkipReveal: boolean;
  reducedMotion: boolean;
  hudExpanded: boolean;
  onTelemetry?: (data: WindwardTelemetry) => void;
}

export default function WindwardBackground({
  preset,
  paused,
  windStrength,
  parallaxEnabled,
  scrollOverride,
  scrubReveal,
  replayNonce,
  skipNonce,
  initialRevealLock,
  initialSkipReveal,
  reducedMotion,
  hudExpanded,
  onTelemetry,
}: WindwardBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const paperLayerRef = useRef<HTMLDivElement | null>(null);

  // Store reactive props in a ref so the single rAF loop never tears down the canvas
  const propsRef = useRef({
    preset,
    paused,
    windStrength,
    parallaxEnabled,
    scrollOverride,
    scrubReveal,
    reducedMotion,
    hudExpanded,
    onTelemetry,
  });

  useEffect(() => {
    propsRef.current = {
      preset,
      paused,
      windStrength,
      parallaxEnabled,
      scrollOverride,
      scrubReveal,
      reducedMotion,
      hudExpanded,
      onTelemetry,
    };
  }, [
    preset,
    paused,
    windStrength,
    parallaxEnabled,
    scrollOverride,
    scrubReveal,
    reducedMotion,
    hudExpanded,
    onTelemetry,
  ]);

  // Persistent engine state refs across renders
  const revealProgressRef = useRef<number>(
    initialRevealLock !== null
      ? clamp(initialRevealLock, 0, 1)
      : initialSkipReveal || reducedMotion
      ? 1
      : 0
  );
  const lockedRevealRef = useRef<number | null>(initialRevealLock);

  const prevReplayRef = useRef(replayNonce);
  const prevSkipRef = useRef(skipNonce);

  useEffect(() => {
    if (replayNonce !== prevReplayRef.current) {
      prevReplayRef.current = replayNonce;
      lockedRevealRef.current = null;
      revealProgressRef.current = 0;
    }
  }, [replayNonce]);

  useEffect(() => {
    if (skipNonce !== prevSkipRef.current) {
      prevSkipRef.current = skipNonce;
      lockedRevealRef.current = null;
      revealProgressRef.current = 1;
    }
  }, [skipNonce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Apply URL query overrides (?reveal=0.45, ?skipReveal=1, ?autostart=1) and prefers-reduced-motion on client mount
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const revealParam = params.get('reveal');
      const skipParam =
        params.get('skipReveal') === '1' ||
        params.get('skipReveal') === 'true' ||
        params.get('autostart') === '1';
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (revealParam !== null && !Number.isNaN(parseFloat(revealParam))) {
        const locked = clamp(parseFloat(revealParam), 0, 1);
        lockedRevealRef.current = locked;
        revealProgressRef.current = locked;
      } else if (skipParam || prefersReduced) {
        lockedRevealRef.current = null;
        revealProgressRef.current = 1;
      }
    }

    // Apply procedural cold-press watercolor paper grain once on the static overlay layer
    const paperUrl = getPaperGrainDataUrl();
    if (paperUrl && paperLayerRef.current) {
      paperLayerRef.current.style.backgroundImage = `url(${paperUrl})`;
    }

    // Instantiate modular simulation systems once
    const windField = new WindField();
    const cloudSea = new CloudSeaSystem();
    const windmills = new WindmillAnimator(
      SCENE_ANCHORS.primaryWindmillHub,
      SCENE_ANCHORS.secondaryWindmillHub
    );
    const clothAndBridges = new ClothAndBridgeSystem();
    const gliders = new GliderFlightSystem();
    const vegetation = new VegetationSystem();

    // Smooth palette transition state
    let activePreset: AtmospherePresetId = propsRef.current.preset;
    let fromPalette: WindwardPalette = PALETTES[activePreset];
    let toPalette: WindwardPalette = PALETTES[activePreset];
    let paletteBlend = 1;

    // Viewport & DPR sizing
    let viewW = container.clientWidth || window.innerWidth;
    let viewH = container.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      viewW = Math.max(1, container.clientWidth || window.innerWidth);
      viewH = Math.max(1, container.clientHeight || window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
    };
    resizeCanvas();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);

    // Damped 2.5D pointer parallax & pointer wind-ripple state
    const isTouchDevice =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let parallaxX = 0;
    let parallaxY = 0;
    let lastStagePointerX: number | null = null;
    let lastStagePointerY: number | null = null;
    let lastPointerTime = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || isTouchDevice) return;
      const nx = clamp((e.clientX / Math.max(1, viewW)) * 2 - 1, -1, 1);
      const ny = clamp((e.clientY / Math.max(1, viewH)) * 2 - 1, -1, 1);
      pointerTargetX = -nx * 28;
      pointerTargetY = -ny * 16;

      // Convert viewport coordinates to 1920x1080 virtual stage for wind ripples
      const transform = computeStageTransform(viewW, viewH);
      const sx = (e.clientX - transform.offsetX) / transform.scale;
      const sy = (e.clientY - transform.offsetY) / transform.scale;
      const now = performance.now();
      const elapsed = Math.max(0.008, (now - lastPointerTime) / 1000);
      if (lastStagePointerX !== null && lastStagePointerY !== null) {
        const vx = (sx - lastStagePointerX) / elapsed;
        const vy = (sy - lastStagePointerY) / elapsed;
        if (!propsRef.current.paused) {
          windField.injectPointerGust(sx, sy, vx, vy);
        }
      }
      lastStagePointerX = sx;
      lastStagePointerY = sy;
      lastPointerTime = now;
    };

    const handlePointerLeave = () => {
      pointerTargetX = 0;
      pointerTargetY = 0;
      lastStagePointerX = null;
      lastStagePointerY = null;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Scroll depth progress (0 -> 1)
    let windowScrollProgress = 0;
    let dampedScroll = 0;

    const updateScrollProgress = () => {
      const maxScroll = Math.max(1, getHostScrollRange());
      windowScrollProgress = clamp(getHostScrollY() / maxScroll, 0, 1);
    };
    updateScrollProgress();
    const removeScroll = addHostScrollListener(updateScrollProgress, { passive: true });

    // Animation loop state
    let rafId = 0;
    let simTime = 0;
    let lastFrameTime = performance.now();
    let fpsAccum = 0;
    let fpsFrames = 0;
    let currentFps = 60;
    let lastHudSync = 0;
    let hidden = document.hidden;
    let lastDrawnSig = '';

    const handleVisibility = () => {
      hidden = document.hidden;
      if (!hidden) {
        lastFrameTime = performance.now();
        if (!rafId) {
          rafId = requestAnimationFrame(renderFrame);
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const drawSkyBackdrop = (
      palette: WindwardPalette,
      skyWash: number,
      skyGlowBloom: number,
      px: number,
      py: number,
      scrollP: number
    ) => {
      // Base warm cold-press illustration paper
      ctx.fillStyle = palette.paperBase;
      ctx.fillRect(-200, -200, STAGE_WIDTH + 400, STAGE_HEIGHT + 400);

      if (skyWash <= 0.002) return;

      ctx.save();
      ctx.globalAlpha = skyWash;
      ctx.translate(px * 0.15, py * 0.15 - scrollP * 18);

      // Primary sky gradient (cerulean zenith -> powdery mist -> warm haze -> golden-apricot horizon)
      const skyGrad = ctx.createLinearGradient(0, -80, 0, 820);
      skyGrad.addColorStop(0, palette.skyZenith);
      skyGrad.addColorStop(0.32, palette.skyMid);
      skyGrad.addColorStop(0.68, palette.skyHaze);
      skyGrad.addColorStop(1, palette.skyHorizon);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(-260, -140, STAGE_WIDTH + 520, STAGE_HEIGHT + 300);

      // Luminous golden-apricot horizon watercolor bloom expanding from the sunlit left-center gap
      const bloomRadius = lerp(240, 1020, skyGlowBloom);
      const glowGrad = ctx.createRadialGradient(
        560,
        690,
        40,
        560,
        690,
        bloomRadius
      );
      glowGrad.addColorStop(0, hexToRgba(palette.skyHorizon, 0.85 * skyGlowBloom));
      glowGrad.addColorStop(0.5, hexToRgba(palette.skyHaze, 0.36 * skyGlowBloom));
      glowGrad.addColorStop(1, hexToRgba(palette.skyHaze, 0));
      ctx.fillStyle = glowGrad;
      ctx.fillRect(-260, -140, STAGE_WIDTH + 520, STAGE_HEIGHT + 300);

      // Silky diffused sunlit horizon mist ribbon across the calm upper-left negative space
      const mistGrad = ctx.createLinearGradient(0, 420, 0, 760);
      mistGrad.addColorStop(0, hexToRgba(palette.skyStreak, 0));
      mistGrad.addColorStop(0.55, hexToRgba(palette.skyStreak, 0.16 * skyGlowBloom));
      mistGrad.addColorStop(1, hexToRgba(palette.skyHorizon, 0.28 * skyGlowBloom));
      ctx.fillStyle = mistGrad;
      ctx.fillRect(-260, 420, STAGE_WIDTH + 520, 360);

      ctx.restore();
    };

    const renderFrame = (now: number) => {
      if (hidden) {
        rafId = 0;
        return;
      }

      const rawDt = (now - lastFrameTime) / 1000;
      lastFrameTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

      // FPS tracking
      fpsAccum += rawDt;
      fpsFrames += 1;
      if (fpsAccum >= 0.45) {
        currentFps = Math.round(fpsFrames / fpsAccum);
        fpsAccum = 0;
        fpsFrames = 0;
      }

      const p = propsRef.current;

      // Smooth palette interpolation on Atmosphere Preset switch
      if (p.preset !== activePreset) {
        fromPalette = lerpPalette(fromPalette, toPalette, paletteBlend);
        toPalette = PALETTES[p.preset];
        activePreset = p.preset;
        paletteBlend = 0;
      }
      if (paletteBlend < 1) {
        paletteBlend = Math.min(1, paletteBlend + dt * 1.65);
      }
      const palette = lerpPalette(fromPalette, toPalette, paletteBlend);

      // Determine current reveal progress
      if (p.scrubReveal !== null) {
        revealProgressRef.current = clamp(p.scrubReveal, 0, 1);
      } else if (lockedRevealRef.current !== null) {
        revealProgressRef.current = lockedRevealRef.current;
      } else if (!p.paused && revealProgressRef.current < 1) {
        revealProgressRef.current = Math.min(
          1,
          revealProgressRef.current + dt / INTRO_DURATION_SECONDS
        );
      }

      const reveal = evaluateIntroReveal(revealProgressRef.current);

      // Update wind & motion systems when not paused
      const effectiveWind = p.reducedMotion ? p.windStrength * 0.35 : p.windStrength;
      windField.setStrength(effectiveWind);

      if (!p.paused) {
        const timeStep = p.reducedMotion ? dt * 0.35 : dt;
        simTime += timeStep;
        windField.update(timeStep);
        const globalWind = windField.getGlobalWind(simTime);
        cloudSea.update(timeStep, globalWind.strength, reveal.lifeBlend);
        windmills.update(timeStep, windField, simTime, reveal.windmillRamp);
        clothAndBridges.update(timeStep, windField, simTime);
        gliders.update(timeStep, windField, simTime);
      }

      // Damped 2.5D pointer parallax & scroll elevation
      const allowParallax = p.parallaxEnabled && !p.reducedMotion && !isTouchDevice;
      const targetPX = allowParallax ? pointerTargetX : 0;
      const targetPY = allowParallax ? pointerTargetY : 0;
      parallaxX = damp(parallaxX, targetPX, 5.2, dt);
      parallaxY = damp(parallaxY, targetPY, 5.2, dt);

      const targetScroll =
        p.scrollOverride !== null
          ? clamp(p.scrollOverride, 0, 1)
          : p.reducedMotion
          ? 0
          : windowScrollProgress;
      dampedScroll = damp(dampedScroll, targetScroll, 6.0, dt);

      // Skip redundant GPU/CPU canvas repaints when paused and all transitions have settled
      const drawSig = `${viewW}x${viewH}:${paletteBlend.toFixed(3)}:${activePreset}:${reveal.progress.toFixed(4)}:${parallaxX.toFixed(2)}:${parallaxY.toFixed(2)}:${dampedScroll.toFixed(4)}:${simTime.toFixed(4)}`;
      if (p.paused && paletteBlend >= 0.999 && drawSig === lastDrawnSig) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      lastDrawnSig = drawSig;

      // -----------------------------------------------------------------------
      // RENDER MULTI-LAYER 2.5D LIGNE CLAIRE SCENE (1920x1080 Virtual Stage)
      // -----------------------------------------------------------------------
      const transform = computeStageTransform(viewW, viewH);
      const globalWind = windField.getGlobalWind(simTime);
      const windowFlicker =
        0.5 + 0.35 * Math.sin(simTime * 3.1) + 0.15 * Math.sin(simTime * 7.4 + 1.1);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(transform.offsetX, transform.offsetY);
      ctx.scale(transform.scale, transform.scale);

      // 1. Paper Base + Sky Gouache Wash (parallax 0.15x)
      drawSkyBackdrop(
        palette,
        reveal.skyWash,
        reveal.skyGlowBloom,
        parallaxX,
        parallaxY,
        dampedScroll
      );

      // 2. Far Horizon & Upper-Mid Cloud Sea Planes (parallax 0.28x & 0.42x)
      cloudSea.drawPlane(
        ctx,
        'farHorizon',
        palette,
        simTime,
        reveal.cloudsFarReveal,
        parallaxX,
        parallaxY,
        dampedScroll
      );
      cloudSea.drawPlane(
        ctx,
        'upperMid',
        palette,
        simTime,
        reveal.cloudsFarReveal,
        parallaxX,
        parallaxY,
        dampedScroll
      );

      // 3. Secondary Slender Needle Spire (parallax 0.42x)
      const needlePX = parallaxX * 0.42;
      const needlePY = parallaxY * 0.42 - dampedScroll * 16;
      ctx.save();
      ctx.translate(needlePX, needlePY);
      drawSecondaryNeedleSpire(
        ctx,
        palette,
        reveal.farSpireInk,
        reveal.farSpireFill
      );
      clothAndBridges.drawNeedlePennant(
        ctx,
        palette,
        windField,
        simTime,
        reveal.farSpireFill,
        reveal.clothRamp
      );
      ctx.restore();

      // 4. Lower Suspension Bridge (pixel-locked between Needle Spire and Far-Right Cliff)
      const farCliffPX = parallaxX * 0.56;
      const farCliffPY = parallaxY * 0.56 - dampedScroll * 22;
      clothAndBridges.drawLowerSuspensionBridge(
        ctx,
        palette,
        windField,
        simTime,
        reveal.scaffoldingAndBridgesInk,
        reveal.clothRamp,
        {
          x: SCENE_ANCHORS.lowerBridgeLeft.x + needlePX,
          y: SCENE_ANCHORS.lowerBridgeLeft.y + needlePY,
        },
        {
          x: SCENE_ANCHORS.lowerBridgeRight.x + farCliffPX,
          y: SCENE_ANCHORS.lowerBridgeRight.y + farCliffPY,
        }
      );

      // 5. Cloud Plane Behind Main Spires (parallax 0.58x)
      cloudSea.drawPlane(
        ctx,
        'behindSpires',
        palette,
        simTime,
        reveal.cloudsMidReveal,
        parallaxX,
        parallaxY,
        dampedScroll
      );

      // 6. Far-Right Cliff & Sentinel Tower (parallax 0.56x)
      ctx.save();
      ctx.translate(farCliffPX, farCliffPY);
      drawFarRightCliffAndTower(
        ctx,
        palette,
        reveal.farCliffInk,
        reveal.farCliffFill,
        windowFlicker
      );
      clothAndBridges.drawFarTowerCloth(
        ctx,
        palette,
        windField,
        simTime,
        reveal.farCliffFill,
        reveal.clothRamp
      );
      ctx.restore();

      // 7. Upper Suspension Bridge (pixel-locked between Main Citadel Gatehouse and Far-Right Tower)
      const mainCitadelPX = parallaxX * 0.65;
      const mainCitadelPY = parallaxY * 0.65 - dampedScroll * 28;
      clothAndBridges.drawUpperSuspensionBridge(
        ctx,
        palette,
        windField,
        simTime,
        reveal.scaffoldingAndBridgesInk,
        reveal.clothRamp,
        {
          x: SCENE_ANCHORS.upperBridgeLeft.x + mainCitadelPX,
          y: SCENE_ANCHORS.upperBridgeLeft.y + mainCitadelPY,
        },
        {
          x: SCENE_ANCHORS.upperBridgeRight.x + farCliffPX,
          y: SCENE_ANCHORS.upperBridgeRight.y + farCliffPY,
        }
      );

      // 8. Main Sandstone Citadel Spire, Left Arch, Crown, Scaffolding, Twin Windmills & Cloth (parallax 0.65x)
      ctx.save();
      ctx.translate(mainCitadelPX, mainCitadelPY);
      drawMainCitadelRockAndArch(
        ctx,
        palette,
        reveal.mainRockInk,
        reveal.mainRockFill,
        reveal.archAndStairsInk,
        reveal.archAndStairsFill,
        windowFlicker
      );
      drawCitadelArchitectureAndScaffolding(
        ctx,
        palette,
        reveal.citadelCrownInk,
        reveal.citadelCrownFill,
        reveal.scaffoldingAndBridgesInk,
        reveal.scaffoldingAndBridgesFill,
        windowFlicker
      );
      // Twin 4-blade canvas windmills anchored cleanly to upper-left & upper-right trusses
      windmills.drawPrimary(
        ctx,
        palette,
        reveal.windmillStructureInk,
        reveal.scaffoldingAndBridgesFill,
        globalWind.gust
      );
      windmills.drawSecondary(
        ctx,
        palette,
        reveal.windmillStructureInk,
        reveal.scaffoldingAndBridgesFill,
        globalWind.gust
      );
      // Pennants, cliff banner, hanging bunting & pulley
      clothAndBridges.drawMainCitadelCloth(
        ctx,
        palette,
        windField,
        simTime,
        reveal.citadelCrownFill,
        reveal.clothRamp
      );
      ctx.restore();

      // 9. Soaring Paper-Winged Gliders & Subtle Atmospheric Wind Wisps (parallax ~0.7x-0.9x)
      gliders.drawAtmospherePolish(
        ctx,
        palette,
        globalWind.strength,
        simTime,
        reveal.atmospherePolish,
        parallaxX,
        parallaxY
      );
      gliders.drawGliders(
        ctx,
        palette,
        simTime,
        reveal.gliderEnter,
        parallaxX,
        parallaxY,
        dampedScroll
      );

      // 10. Translucent Mist Wisps curling around spire base & under stone arch
      cloudSea.drawSpireMistWisps(
        ctx,
        palette,
        simTime,
        reveal.cloudsNearReveal,
        parallaxX,
        parallaxY
      );

      // 11. Near Cloud Sea Layers (aroundSpireBase 0.78x & frontBillows 1.0x)
      cloudSea.drawPlane(
        ctx,
        'aroundSpireBase',
        palette,
        simTime,
        reveal.cloudsMidReveal,
        parallaxX,
        parallaxY,
        dampedScroll
      );
      cloudSea.drawPlane(
        ctx,
        'frontBillows',
        palette,
        simTime,
        reveal.cloudsNearReveal,
        parallaxX,
        parallaxY,
        dampedScroll
      );

      // 12. Bottom-Right Shadowed Promontory Ledge & Windswept Coastal Grasses (parallax 1.55x)
      const fgEntryOffset = (1 - reveal.foregroundRockReveal) * 42;
      const fgPX = parallaxX * 1.55;
      const fgPY = parallaxY * 1.55 + fgEntryOffset + dampedScroll * 54;
      ctx.save();
      ctx.translate(fgPX, fgPY);
      drawForegroundPromontory(
        ctx,
        palette,
        reveal.foregroundRockInk,
        reveal.foregroundRockReveal
      );
      vegetation.draw(
        ctx,
        palette,
        windField,
        simTime,
        reveal.grassSprout,
        reveal.lifeBlend
      );
      ctx.restore();

      ctx.restore(); // End virtual 1920x1080 stage transform

      // Expose testable attributes on container only when values change (zero 60Hz DOM churn)
      const progStr = reveal.progress.toFixed(2);
      if (container.dataset.revealProgress !== progStr) {
        container.dataset.revealProgress = progStr;
      }
      if (container.dataset.stage !== reveal.stageId) {
        container.dataset.stage = reveal.stageId;
      }
      const doneStr = reveal.progress >= 0.999 ? 'true' : 'false';
      if (container.dataset.revealComplete !== doneStr) {
        container.dataset.revealComplete = doneStr;
      }

      // Throttle HUD readouts to ~10Hz (only when Controls panel is open)
      if (p.hudExpanded && p.onTelemetry && now - lastHudSync > 100) {
        lastHudSync = now;
        p.onTelemetry({
          fps: currentFps,
          revealProgress: reveal.progress,
          stageId: reveal.stageId,
          stageLabel: reveal.stageLabel,
        });
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      removeScroll();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="windward-stage"
      data-preset={preset}
      data-paused={paused ? 'true' : 'false'}
      className="sticky top-0 left-0 w-full h-screen overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        data-testid="windward-canvas"
        aria-label="WINDWARD interactive Ligne Claire cloud-sea windmill citadel illustration"
        role="img"
        className="block w-full h-full"
      />
      <div
        ref={paperLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.075]"
      />
    </div>
  );
}
