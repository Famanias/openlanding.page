'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  RotateCcw,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import {
  CLUB_ORDER,
  CourseSurface,
  GOLF_CLUBS,
  GOLF_HOLES,
  GOLF_STORAGE_KEY,
  GolfBestScores,
  GolfClubId,
  GolfPhase,
  GolfSimState,
  METERS_TO_YARDS,
  SURFACE_CONFIG,
  cancelSwingMeter,
  clampAimYaw,
  createInitialGolfState,
  estimateIdealPower,
  getDistanceToPinMeters,
  getHoleConfig,
  getParCallout,
  groundHeightAt,
  loadBestScoresFromStorage,
  lockSwingStrike,
  predictAimTrajectory,
  saveBestScoresToStorage,
  selectClub,
  startSwingMeter,
  stepGolfSimulation,
  updateBestScores,
} from '../lib/golf-engine';
import {
  buildAimArcRig,
  buildArticulatedGolfer,
  buildClubhousePavilion,
  buildCoastalBayAndShoreline,
  buildCoursePropsAndFoliage,
  buildCourseTerrainMesh,
  buildFlightTracerRig,
  buildHoleCupAndFlag,
  createContactShadowTexture,
  createGoldenSkyTexture,
  createGolfBallMesh,
  createGroundBumpTexture,
  createParticleSystem3D,
  createWaterBumpTexture,
  disposeObject3D,
  poseGolfer,
} from '../lib/golf-scene-builders';
import { golfAudio } from '../lib/golf-audio';
import { useMediaQuery } from '../hooks/use-media-query';

const EMPTY_SCORES: GolfBestScores = { overallBest: null, byHole: {} };

// SSR-safe localStorage best-score store (zero setState in useEffect)
let cachedRawScores: string | null = null;
let cachedParsedScores: GolfBestScores = EMPTY_SCORES;
const scoreListeners = new Set<() => void>();

function subscribeBestScores(callback: () => void): () => void {
  scoreListeners.add(callback);
  const onStorage = () => callback();
  if (typeof window !== 'undefined') window.addEventListener('storage', onStorage);
  return () => {
    scoreListeners.delete(callback);
    if (typeof window !== 'undefined') window.removeEventListener('storage', onStorage);
  };
}

function getBestScoresSnapshot(): GolfBestScores {
  if (typeof window === 'undefined') return EMPTY_SCORES;
  try {
    const raw = window.localStorage.getItem(GOLF_STORAGE_KEY);
    if (raw === cachedRawScores) return cachedParsedScores;
    cachedRawScores = raw;
    cachedParsedScores = loadBestScoresFromStorage(window.localStorage);
    return cachedParsedScores;
  } catch {
    return EMPTY_SCORES;
  }
}

function writeBestScoresSnapshot(next: GolfBestScores): void {
  if (typeof window === 'undefined') return;
  saveBestScoresToStorage(window.localStorage, next);
  try {
    cachedRawScores = window.localStorage.getItem(GOLF_STORAGE_KEY);
  } catch {
    cachedRawScores = null;
  }
  cachedParsedScores = next;
  scoreListeners.forEach((cb) => cb());
}

// Reusable scratch vectors outside render loop (zero GC)
const _desiredCamPos = new THREE.Vector3();
const _desiredCamLook = new THREE.Vector3();
const _currentCamLook = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function FooterGolfGame() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false);
  const bestScores = useSyncExternalStore(
    subscribeBestScores,
    getBestScoresSnapshot,
    () => EMPTY_SCORES
  );

  // Discrete UI state only (never mutated at 60Hz)
  const [holeIndex, setHoleIndex] = useState(0);
  const [phase, setPhase] = useState<GolfPhase>('aiming');
  const [surface, setSurface] = useState<CourseSurface>('tee');
  const [club, setClub] = useState<GolfClubId>('iron');
  const [strokes, setStrokes] = useState(0);
  const [distanceYds, setDistanceYds] = useState(() =>
    Math.round(getDistanceToPinMeters(GOLF_HOLES[0].tee, GOLF_HOLES[0]) * METERS_TO_YARDS)
  );
  const [idealPct, setIdealPct] = useState(() =>
    Math.round(
      estimateIdealPower(
        'iron',
        'tee',
        getDistanceToPinMeters(GOLF_HOLES[0].tee, GOLF_HOLES[0])
      ) * 100
    )
  );
  const [scoutCam, setScoutCam] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);
  const [muted, setMuted] = useState(false);
  const [waterNotice, setWaterNotice] = useState(false);
  const [webglReady, setWebglReady] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const meterFillRef = useRef<HTMLDivElement>(null);
  const meterNeedleRef = useRef<HTMLDivElement>(null);
  const meterReadoutRef = useRef<HTMLSpanElement>(null);

  const simRef = useRef<GolfSimState>(createInitialGolfState(0));
  const rebuildHoleSceneRef = useRef<((holeIdx: number) => void) | null>(null);
  const resetTracerRef = useRef<(() => void) | null>(null);
  const scoutCamRef = useRef(false);
  const reducedMotionRef = useRef(reducedMotion);
  const bestScoresRef = useRef(bestScores);
  const dragStateRef = useRef<{ active: boolean; startX: number; moved: boolean; startYaw: number }>({
    active: false,
    startX: 0,
    moved: false,
    startYaw: 0,
  });

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    bestScoresRef.current = bestScores;
  }, [bestScores]);

  useEffect(() => {
    scoutCamRef.current = scoutCam;
  }, [scoutCam]);

  const activeHole = getHoleConfig(holeIndex);
  const holeBest = bestScores.byHole[activeHole.id] ?? null;

  const syncMeterDom = useCallback((power: number, activeCharging: boolean) => {
    const pct = Math.max(0, Math.min(100, Math.round(power * 100)));
    if (meterFillRef.current) {
      meterFillRef.current.style.transform = `scaleX(${Math.max(0.02, Math.min(1, power))})`;
      meterFillRef.current.style.opacity = activeCharging ? '1' : '0.48';
    }
    if (meterNeedleRef.current) {
      meterNeedleRef.current.style.left = `${pct}%`;
    }
    if (meterReadoutRef.current) {
      meterReadoutRef.current.textContent = `${pct}%`;
    }
  }, []);

  const syncDiscreteReadouts = useCallback(
    (s: GolfSimState) => {
      const hole = getHoleConfig(s.holeIndex);
      const distM = getDistanceToPinMeters(s.ball, hole);
      const yds = Math.max(1, Math.round(distM * METERS_TO_YARDS));
      const ideal = Math.round(estimateIdealPower(s.club, s.surface, distM) * 100);
      setPhase(s.phase);
      setSurface(s.surface);
      setClub(s.club);
      setStrokes(s.strokes);
      setDistanceYds(yds);
      setIdealPct(ideal);
    },
    []
  );

  const loadHole = useCallback(
    (nextIdx: number) => {
      const safeIdx = ((nextIdx % GOLF_HOLES.length) + GOLF_HOLES.length) % GOLF_HOLES.length;
      const fresh = createInitialGolfState(safeIdx);
      simRef.current = fresh;
      setHoleIndex(safeIdx);
      setScoutCam(false);
      setIsNewBest(false);
      setWaterNotice(false);
      resetTracerRef.current?.();
      rebuildHoleSceneRef.current?.(safeIdx);
      syncDiscreteReadouts(fresh);
      syncMeterDom(fresh.meterPower, false);
    },
    [syncDiscreteReadouts, syncMeterDom]
  );

  const resetCurrentHole = useCallback(() => {
    loadHole(simRef.current.holeIndex);
  }, [loadHole]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      golfAudio.setMuted(next);
      return next;
    });
  }, []);

  const handleSelectClub = useCallback(
    (clubId: GolfClubId) => {
      const curr = simRef.current;
      if (curr.phase !== 'aiming') return;
      const next = selectClub(curr, clubId);
      simRef.current = next;
      syncDiscreteReadouts(next);
      syncMeterDom(next.meterPower, false);
    },
    [syncDiscreteReadouts, syncMeterDom]
  );

  const nudgeAim = useCallback((deltaRad: number) => {
    const curr = simRef.current;
    if (curr.phase !== 'aiming') return;
    const nextYaw = clampAimYaw(curr.aimYaw + deltaRad, curr.baseAimYaw);
    simRef.current = { ...curr, aimYaw: nextYaw };
    if (stageRef.current) {
      stageRef.current.dataset.aimDeg = String(Math.round((nextYaw * 180) / Math.PI));
    }
  }, []);

  const handlePrimaryAction = useCallback(() => {
    const curr = simRef.current;
    if (curr.phase === 'aiming') {
      setScoutCam(false);
      const next = startSwingMeter(curr);
      simRef.current = next;
      setPhase('charging');
      syncMeterDom(next.meterPower, true);
    } else if (curr.phase === 'charging') {
      const next = lockSwingStrike(curr);
      simRef.current = next;
      setPhase('swinging');
      syncMeterDom(next.meterPower, true);
    } else if (curr.phase === 'sunk') {
      loadHole(curr.holeIndex + 1);
    }
  }, [loadHole, syncMeterDom]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const curr = simRef.current;
    if (curr.phase === 'charging') {
      handlePrimaryAction();
      return;
    }
    if (curr.phase !== 'aiming') return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      moved: false,
      startYaw: curr.aimYaw,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || simRef.current.phase !== 'aiming') return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) drag.moved = true;
    const nextYaw = clampAimYaw(drag.startYaw + dx * 0.0036, simRef.current.baseAimYaw);
    simRef.current = { ...simRef.current, aimYaw: nextYaw };
    if (stageRef.current) {
      stageRef.current.dataset.aimDeg = String(Math.round((nextYaw * 180) / Math.PI));
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    drag.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!drag.moved && simRef.current.phase === 'aiming') {
      handlePrimaryAction();
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const curr = simRef.current;
    if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      resetCurrentHole();
      return;
    }
    if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleMute();
      return;
    }
    if (e.key === 'v' || e.key === 'V') {
      e.preventDefault();
      if (curr.phase === 'aiming') setScoutCam((v) => !v);
      return;
    }
    if (e.key === '1') {
      e.preventDefault();
      handleSelectClub('iron');
      return;
    }
    if (e.key === '2') {
      e.preventDefault();
      handleSelectClub('wedge');
      return;
    }
    if (e.key === '3') {
      e.preventDefault();
      handleSelectClub('putter');
      return;
    }
    if (e.key === 'Escape' && curr.phase === 'charging') {
      e.preventDefault();
      const canceled = cancelSwingMeter(curr);
      simRef.current = canceled;
      setPhase('aiming');
      syncMeterDom(canceled.meterPower, false);
      return;
    }
    if (e.key === 'ArrowLeft' && curr.phase === 'aiming') {
      e.preventDefault();
      nudgeAim(-0.045);
      return;
    }
    if (e.key === 'ArrowRight' && curr.phase === 'aiming') {
      e.preventDefault();
      nudgeAim(0.045);
      return;
    }
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handlePrimaryAction();
    }
  };

  // Mounted once: Full 3D Three.js Coastal Links Scene + Articulated Golfer + Follow-Cam
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdcc6a0);
    scene.fog = new THREE.FogExp2(0xd8c39d, 0.0019);

    // Mandatory studio environment reflection (identical lighting across GPU & Software WebGL)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.2, 420);

    // Golden-Hour Coastal Sky Dome matching hero-fairway_2fb2bea0.png
    const skyTex = createGoldenSkyTexture();
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(290, 32, 20),
      new THREE.MeshBasicMaterial({
        map: skyTex,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
      })
    );
    // rotation.y = 0 places the sun (u=0.70) right-of-center directly over the clubhouse & coastal bay!
    skyDome.rotation.y = 0;
    scene.add(skyDome);

    // Dramatic Low Golden-Hour Raking Sun Key Light + Cool Sky/Warm Earth Hemisphere Fill (<= 1 shadow caster)
    const sunLight = new THREE.DirectionalLight(0xffd48a, 2.85);
    sunLight.position.set(48, 17, -88);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 210;
    sunLight.shadow.camera.left = -62;
    sunLight.shadow.camera.right = 62;
    sunLight.shadow.camera.top = 62;
    sunLight.shadow.camera.bottom = -62;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.03;
    scene.add(sunLight);

    const hemiLight = new THREE.HemisphereLight(0x9ab5cc, 0x4c4324, 0.68);
    scene.add(hemiLight);

    const fillLight = new THREE.DirectionalLight(0xc2d5e6, 0.34);
    fillLight.position.set(-48, 28, 36);
    scene.add(fillLight);

    // Shared procedural textures (preserved across hole swaps)
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const groundBump = createGroundBumpTexture(maxAniso);
    const waterBump = createWaterBumpTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    const sharedTextures = new Set<THREE.Texture>([skyTex, groundBump, waterBump, shadowTex]);

    // Persistent bay water & far shoreline
    const { group: bayGroup } = buildCoastalBayAndShoreline(waterBump);
    scene.add(bayGroup);

    // Dynamic per-hole geometry container
    const holeContainer = new THREE.Group();
    scene.add(holeContainer);
    let activeFlagRig = buildHoleCupAndFlag(getHoleConfig(0));

    const rebuildHoleScene = (idx: number) => {
      while (holeContainer.children.length > 0) {
        const child = holeContainer.children[0];
        holeContainer.remove(child);
        disposeObject3D(child, sharedTextures);
      }
      const hole = getHoleConfig(idx);
      const terrain = buildCourseTerrainMesh(hole, groundBump);
      const clubhouse = buildClubhousePavilion(hole);
      const props = buildCoursePropsAndFoliage(hole);
      activeFlagRig = buildHoleCupAndFlag(hole);
      holeContainer.add(terrain, clubhouse, props, activeFlagRig.group);
    };
    rebuildHoleScene(0);
    rebuildHoleSceneRef.current = rebuildHoleScene;

    // Articulated 3D Golfer, Ball, Aim Arc, Flight Tracer & Pooled Particles
    const golferRig = buildArticulatedGolfer(shadowTex);
    scene.add(golferRig.root);

    const { ballMesh, ballShadow } = createGolfBallMesh(shadowTex);
    scene.add(ballMesh, ballShadow);

    const aimArcRig = buildAimArcRig(22);
    scene.add(aimArcRig.group);

    const tracerRig = buildFlightTracerRig(68);
    scene.add(tracerRig.line);
    resetTracerRef.current = () => tracerRig.reset();

    const particles = createParticleSystem3D(56);
    scene.add(particles.mesh);

    // Initialize golfer, golf ball, aim trajectory arc & camera synchronously BEFORE first paint!
    const initSim = simRef.current;
    const initHole = getHoleConfig(initSim.holeIndex);
    ballMesh.position.set(initSim.ball.x, initSim.ball.y, initSim.ball.z);
    const initGroundY = groundHeightAt(initHole, initSim.ball.x, initSim.ball.z);
    ballShadow.position.set(initSim.ball.x, initGroundY + 0.03, initSim.ball.z);
    poseGolfer(golferRig, initSim, initHole, 0, reducedMotionRef.current);

    const initArcPts = predictAimTrajectory(initSim, initSim.meterPower, aimArcRig.dots.length);
    for (let i = 0; i < aimArcRig.dots.length; i += 1) {
      const dot = aimArcRig.dots[i];
      if (i < initArcPts.length) {
        dot.visible = true;
        dot.position.set(initArcPts[i].x, initArcPts[i].y, initArcPts[i].z);
        dot.scale.setScalar(0.72 + (i / initArcPts.length) * 0.55);
      } else {
        dot.visible = false;
      }
    }
    const initLastPt = initArcPts[initArcPts.length - 1];
    if (initLastPt) {
      aimArcRig.landingRing.visible = true;
      aimArcRig.landingRing.position.set(
        initLastPt.x,
        groundHeightAt(initHole, initLastPt.x, initLastPt.z) + 0.08,
        initLastPt.z
      );
    }

    const initDirX = Math.sin(initSim.aimYaw);
    const initDirZ = -Math.cos(initSim.aimYaw);
    const initRightX = Math.cos(initSim.aimYaw);
    const initRightZ = Math.sin(initSim.aimYaw);
    camera.position.set(
      initSim.ball.x - initDirX * 5.6 + initRightX * 0.52,
      initSim.ball.y + 2.48,
      initSim.ball.z - initDirZ * 5.6 + initRightZ * 0.52
    );
    _currentCamLook.set(initHole.greenCenter.x, initHole.greenElevation + 0.8, initHole.greenCenter.z);
    camera.lookAt(_currentCamLook);

    const syncViewportSize = () => {
      const rect = mount.getBoundingClientRect();
      const w = Math.max(280, Math.round(rect.width));
      const h = Math.max(260, Math.round(rect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    syncViewportSize();
    const ro = new ResizeObserver(syncViewportSize);
    ro.observe(mount);

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    setWebglReady(true);

    let disposed = false;
    let rafId = 0;
    let timeoutId = 0;
    let prevNow = performance.now();
    let elapsed = 0;
    let tracerTick = 0;

    // Software-WebGL GPU fence pacing (never setTimeout right after render)
    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        timeoutId = window.setTimeout(cb, 85);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const st = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (st === gl.UNSIGNALED) {
          timeoutId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          timeoutId = window.setTimeout(cb, 80);
        }
      };
      timeoutId = window.setTimeout(poll, 6);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.max(0.001, Math.min((now - prevNow) / 1000, 0.05));
      prevNow = now;
      if (!reducedMotionRef.current) {
        elapsed += dt;
      }

      // 1. Step pure 3D par-3 golf physics
      const prevSim = simRef.current;
      const nextSim = stepGolfSimulation(prevSim, dt);
      simRef.current = nextSim;
      const hole = getHoleConfig(nextSim.holeIndex);

      // Live 60Hz DOM meter update (zero React state churn)
      if (nextSim.phase === 'charging' || nextSim.phase === 'swinging') {
        syncMeterDom(nextSim.meterPower, true);
      }

      // Discrete event hooks (audio, pooled 3D particles, tracer, React state)
      if (nextSim.lastEvent === 'iron' || nextSim.lastEvent === 'wedge' || nextSim.lastEvent === 'putt') {
        if (nextSim.lastEvent === 'iron') golfAudio.playIronStrike(nextSim.meterPower);
        else if (nextSim.lastEvent === 'wedge') golfAudio.playWedgeStrike(nextSim.meterPower);
        else golfAudio.playPuttTap(nextSim.meterPower);

        tracerRig.reset();
        if (nextSim.lastEvent !== 'putt') {
          tracerRig.push(nextSim.ball.x, nextSim.ball.y, nextSim.ball.z);
        }
        setWaterNotice(false);
        syncDiscreteReadouts(nextSim);

        if (!reducedMotionRef.current) {
          const pColor =
            prevSim.surface === 'bunker'
              ? 0xdccbb0
              : nextSim.lastEvent === 'putt'
                ? 0xf4f1e8
                : 0x5c7c3a;
          particles.spawn(
            nextSim.ball.x,
            nextSim.ball.y,
            nextSim.ball.z,
            prevSim.surface === 'bunker' ? 16 : nextSim.lastEvent === 'putt' ? 5 : 10,
            pColor,
            prevSim.surface === 'bunker' ? 3.4 : 2.2,
            prevSim.surface === 'bunker' ? 4.2 : 2.8,
            prevSim.surface === 'bunker' ? 1.1 : 0.9
          );
        }
      } else if (nextSim.lastEvent === 'bounce') {
        golfAudio.playTurfBounce();
        if (!reducedMotionRef.current) {
          particles.spawn(nextSim.ball.x, nextSim.ball.y, nextSim.ball.z, 6, 0x6c8944, 1.4, 2.2, 0.7);
        }
      } else if (nextSim.lastEvent === 'sand') {
        golfAudio.playSandSplash(0.95);
        if (!reducedMotionRef.current) {
          particles.spawn(nextSim.ball.x, nextSim.ball.y, nextSim.ball.z, 18, 0xdfcfb4, 2.6, 3.6, 1.0);
        }
      } else if (nextSim.lastEvent === 'rough') {
        golfAudio.playRoughRustle();
        if (!reducedMotionRef.current) {
          particles.spawn(nextSim.ball.x, nextSim.ball.y, nextSim.ball.z, 8, 0x857d47, 1.8, 2.1, 0.75);
        }
      } else if (nextSim.lastEvent === 'water') {
        golfAudio.playWaterSplash();
        setWaterNotice(true);
        syncDiscreteReadouts(nextSim);
        if (!reducedMotionRef.current) {
          particles.spawn(nextSim.ball.x, nextSim.ball.y + 0.1, nextSim.ball.z, 22, 0xe8f3f7, 3.4, 5.2, 1.15);
        }
      } else if (nextSim.lastEvent === 'lipout') {
        golfAudio.playLipOut();
        if (!reducedMotionRef.current) {
          particles.spawn(nextSim.ball.x, nextSim.ball.y, nextSim.ball.z, 8, 0xc99a3b, 1.8, 2.4, 0.75);
        }
      } else if (nextSim.lastEvent === 'sunk') {
        golfAudio.playCupDrop();
        const updated = updateBestScores(bestScoresRef.current, hole.id, nextSim.strokes);
        writeBestScoresSnapshot(updated.next);
        setIsNewBest(updated.isNewHoleBest || updated.isNewOverallBest);
        syncDiscreteReadouts(nextSim);
        if (!reducedMotionRef.current) {
          particles.spawn(hole.cup.x, nextSim.ball.y + 0.2, hole.cup.z, 24, 0xeec442, 3.2, 5.4, 1.05);
        }
      }

      if (
        (prevSim.phase === 'rolling' || prevSim.phase === 'flight' || prevSim.phase === 'water_drop') &&
        nextSim.phase === 'aiming'
      ) {
        setWaterNotice(false);
        syncDiscreteReadouts(nextSim);
        syncMeterDom(nextSim.meterPower, false);
      }

      // 2. Append soaring ball positions to flight tracer ribbon
      if (nextSim.phase === 'flight') {
        tracerTick += dt;
        if (tracerTick >= 0.025) {
          tracerTick = 0;
          tracerRig.push(nextSim.ball.x, nextSim.ball.y, nextSim.ball.z);
        }
      }

      // 3. Update 3D Ball, Contact Shadow & Articulated 3D Golfer Pose
      ballMesh.position.set(nextSim.ball.x, nextSim.ball.y, nextSim.ball.z);
      const groundAtBall = groundHeightAt(hole, nextSim.ball.x, nextSim.ball.z);
      const heightAbove = Math.max(0, nextSim.ball.y - groundAtBall);
      ballShadow.visible = nextSim.phase !== 'sunk' && nextSim.phase !== 'water_drop';
      ballShadow.position.set(nextSim.ball.x, groundAtBall + 0.03, nextSim.ball.z);
      const shadowScale = Math.max(0.45, 1.15 - heightAbove * 0.06);
      ballShadow.scale.set(shadowScale, shadowScale, 1);

      poseGolfer(golferRig, nextSim, hole, elapsed, reducedMotionRef.current);

      // 4. Update 3D Trajectory Aim Arc & Landing Reticle (only during aiming & charging)
      const showAim = nextSim.phase === 'aiming' || nextSim.phase === 'charging';
      aimArcRig.group.visible = showAim;
      if (showAim) {
        const arcPts = predictAimTrajectory(nextSim, nextSim.meterPower, aimArcRig.dots.length);
        for (let i = 0; i < aimArcRig.dots.length; i += 1) {
          const dot = aimArcRig.dots[i];
          if (i < arcPts.length) {
            dot.visible = true;
            dot.position.set(arcPts[i].x, arcPts[i].y, arcPts[i].z);
            const s = nextSim.club === 'putter' ? 0.55 : 0.72 + (i / arcPts.length) * 0.55;
            dot.scale.setScalar(s);
          } else {
            dot.visible = false;
          }
        }
        const lastPt = arcPts[arcPts.length - 1];
        if (lastPt && nextSim.club !== 'putter') {
          aimArcRig.landingRing.visible = true;
          aimArcRig.landingRing.position.set(
            lastPt.x,
            groundHeightAt(hole, lastPt.x, lastPt.z) + 0.08,
            lastPt.z
          );
        } else {
          aimArcRig.landingRing.visible = false;
        }
      }

      // 5. Gentle ambient bay water shimmer & fluttering yellow flagstick
      if (!reducedMotionRef.current) {
        waterBump.offset.x = (elapsed * 0.015) % 1;
        waterBump.offset.y = (elapsed * 0.008) % 1;

        const fAttr = activeFlagRig.flagMesh.geometry.attributes.position as THREE.BufferAttribute;
        const baseArr = activeFlagRig.flagBasePositions;
        for (let i = 0; i < fAttr.count; i += 1) {
          const bx = baseArr[i * 3];
          const wave = Math.sin(elapsed * 5.2 - bx * 4.5) * bx * 0.12;
          fAttr.setZ(i, wave);
        }
        fAttr.needsUpdate = true;
      }
      const distCup = Math.hypot(nextSim.ball.x - hole.cup.x, nextSim.ball.z - hole.cup.z);
      const liftY = nextSim.phase === 'sunk' ? 0.85 : distCup < 2.6 ? (1 - distCup / 2.6) * 0.65 : 0;
      activeFlagRig.poleGroup.position.y = THREE.MathUtils.damp(
        activeFlagRig.poleGroup.position.y,
        liftY,
        8,
        dt
      );

      // 6. Pooled 3D particle update
      particles.update(dt);

      // 7. Smooth Damped 3D Camera Choreography (Address / Scout Green / Dynamic Flight Follow-Cam)
      const dirX = Math.sin(nextSim.aimYaw);
      const dirZ = -Math.cos(nextSim.aimYaw);
      const rightX = Math.cos(nextSim.aimYaw);
      const rightZ = Math.sin(nextSim.aimYaw);
      const cupY = groundHeightAt(hole, hole.cup.x, hole.cup.z);

      let targetFov = 48;
      let camLambda = 5.5;

      if (scoutCamRef.current && nextSim.phase === 'aiming') {
        // Elevated scenic Scout Green camera showing bunkers, slope, pin & bay
        _desiredCamPos.set(hole.greenCenter.x + 8.5, cupY + 11.5, hole.greenCenter.z + 20.5);
        _desiredCamLook.set(hole.cup.x, cupY + 0.4, hole.cup.z);
        targetFov = 46;
        camLambda = 4.2;
      } else if (nextSim.phase === 'flight') {
        // Dynamic follow-cam sweeping smoothly behind the soaring golf ball!
        const horizSpd = Math.hypot(nextSim.vel.x, nextSim.vel.z);
        const fDirX = horizSpd > 0.5 ? nextSim.vel.x / horizSpd : dirX;
        const fDirZ = horizSpd > 0.5 ? nextSim.vel.z / horizSpd : dirZ;
        const backDist = 7.4;
        const desiredY = Math.max(
          groundHeightAt(hole, nextSim.ball.x - fDirX * backDist, nextSim.ball.z - fDirZ * backDist) + 2.2,
          nextSim.ball.y + 2.4
        );
        _desiredCamPos.set(
          nextSim.ball.x - fDirX * backDist,
          desiredY,
          nextSim.ball.z - fDirZ * backDist
        );
        _desiredCamLook.set(
          nextSim.ball.x + fDirX * 8,
          Math.max(cupY, nextSim.ball.y - 0.8),
          nextSim.ball.z + fDirZ * 8
        );
        targetFov = 54;
        camLambda = 4.6;
      } else if (nextSim.phase === 'rolling' || nextSim.phase === 'water_drop') {
        // Track landing bounce & green roll smoothly toward the flagstick
        const toCupX = hole.cup.x - nextSim.ball.x;
        const toCupZ = hole.cup.z - nextSim.ball.z;
        const toCupD = Math.hypot(toCupX, toCupZ) || 1;
        const nx = toCupX / toCupD;
        const nz = toCupZ / toCupD;
        const back = Math.min(7.5, Math.max(4.4, toCupD * 0.35));
        _desiredCamPos.set(
          nextSim.ball.x - nx * back,
          Math.max(groundAtBall + 2.6, cupY + 2.2),
          nextSim.ball.z - nz * back
        );
        _desiredCamLook.set(
          nextSim.ball.x * 0.6 + hole.cup.x * 0.4,
          groundAtBall * 0.6 + cupY * 0.4 + 0.35,
          nextSim.ball.z * 0.6 + hole.cup.z * 0.4
        );
        targetFov = 48;
        camLambda = 4.8;
      } else if (nextSim.phase === 'sunk') {
        // Warm hero close-up at the cup & fluttering yellow flagstick
        _desiredCamPos.set(hole.cup.x + 3.4, cupY + 2.5, hole.cup.z + 5.2);
        _desiredCamLook.set(hole.cup.x, cupY + 0.6, hole.cup.z);
        targetFov = 44;
        camLambda = 3.8;
      } else {
        // Behind-the-golfer address camera framing golfer, club, ball & full coastal course!
        const isPutt = nextSim.club === 'putter';
        const backDist = isPutt ? 4.2 : 5.6;
        const upHeight = isPutt ? 1.85 : 2.48;
        const rightBias = isPutt ? 0.35 : 0.52;
        const camX = nextSim.ball.x - dirX * backDist + rightX * rightBias;
        const camZ = nextSim.ball.z - dirZ * backDist + rightZ * rightBias;
        const camGround = groundHeightAt(hole, camX, camZ);
        _desiredCamPos.set(camX, Math.max(camGround + 1.35, nextSim.ball.y + upHeight), camZ);

        const lookAhead = isPutt ? Math.min(14, distCup + 2) : 34;
        _desiredCamLook.set(
          nextSim.ball.x + dirX * lookAhead,
          isPutt ? cupY + 0.3 : Math.max(cupY + 0.8, nextSim.ball.y - 0.8),
          nextSim.ball.z + dirZ * lookAhead
        );
        targetFov = isPutt ? 45 : 49;
        camLambda = 5.4;
      }

      const dampAlpha = 1 - Math.exp(-camLambda * dt);
      camera.position.lerp(_desiredCamPos, dampAlpha);
      _currentCamLook.lerp(_desiredCamLook, dampAlpha);
      camera.lookAt(_currentCamLook);

      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 4.5, dt);
        camera.updateProjectionMatrix();
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      ro.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeObject3D(scene);
      skyTex.dispose();
      groundBump.dispose();
      waterBump.dispose();
      shadowTex.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [syncDiscreteReadouts, syncMeterDom]);

  const lieInfo = SURFACE_CONFIG[surface];
  const primaryLabel =
    phase === 'charging'
      ? 'Strike'
      : phase === 'swinging' || phase === 'flight' || phase === 'rolling' || phase === 'water_drop'
        ? 'In Play…'
        : phase === 'sunk'
          ? 'Next Hole'
          : 'Start Swing';

  return (
    <section
      aria-label="Hole 19 3D Coastal Links Par-3 Golf"
      className="mb-14 sm:mb-16"
    >
      {/* Unified Perimeter Scorecard Header */}
      <div className="mb-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono-telemetry text-[11px] text-[#C99A3B]">
            COASTAL PAR-3 EXPERIENCE · GORSE BLUFF LINKS
          </p>
          <h2 className="mt-1.5 font-display text-[30px] sm:text-[38px] leading-[1.06] font-medium text-[#F4F1E8]">
            Play a hole before you go.
          </h2>
        </div>

        {/* Unboxed Tabular Scorecard Readouts */}
        <div className="grid grid-cols-2 gap-4 border-t border-[#244839] pt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 lg:border-t-0 lg:pt-0">
          <div>
            <span className="block font-mono-telemetry text-[10px] text-[#A9BDB2]">
              TO PIN
            </span>
            <span
              data-testid="golf-distance"
              className="mt-0.5 block font-mono text-[16px] sm:text-[18px] leading-none font-medium text-[#F4F1E8] tabular-nums whitespace-nowrap"
            >
              {distanceYds} YDS
            </span>
          </div>

          <div className="hidden sm:block h-7 w-px bg-[#244839]" aria-hidden="true" />

          <div>
            <span className="block font-mono-telemetry text-[10px] text-[#A9BDB2]">
              COASTAL WIND
            </span>
            <span
              data-testid="golf-wind"
              className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-[#C99A3B] tabular-nums whitespace-nowrap"
            >
              <Wind className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeHole.windLabel}</span>
            </span>
          </div>

          <div className="hidden sm:block h-7 w-px bg-[#244839]" aria-hidden="true" />

          <div>
            <span className="block font-mono-telemetry text-[10px] text-[#A9BDB2]">
              STROKES
            </span>
            <span
              data-testid="golf-strokes"
              className="mt-0.5 block font-mono text-[18px] sm:text-[20px] leading-none font-medium text-[#F4F1E8] tabular-nums"
            >
              {strokes}
            </span>
          </div>

          <div className="hidden sm:block h-7 w-px bg-[#244839]" aria-hidden="true" />

          <div>
            <span className="block font-mono-telemetry text-[10px] text-[#A9BDB2]">
              BEST · PAR {activeHole.par}
            </span>
            <span
              data-testid="golf-best"
              className="mt-0.5 block font-mono text-[18px] sm:text-[20px] leading-none font-medium text-[#F4F1E8] tabular-nums"
            >
              {holeBest !== null ? holeBest : bestScores.overallBest !== null ? bestScores.overallBest : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* Perimeter Hole Selector & Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-b-0 border-[#244839] bg-[#163529] px-3.5 py-2.5 sm:px-5">
        <div
          role="group"
          aria-label="Choose coastal par-3 hole"
          className="flex flex-wrap items-center gap-1.5"
        >
          {GOLF_HOLES.map((h, idx) => {
            const active = idx === holeIndex;
            return (
              <button
                key={h.id}
                type="button"
                aria-pressed={active}
                onClick={() => loadHole(idx)}
                className={`larkmoor-tactile px-3 py-1.5 font-mono-telemetry text-[10px] sm:text-[11px] whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#C99A3B] text-[#0E241C] font-medium'
                    : 'bg-[#0E241C]/70 text-[#A9BDB2] hover:text-[#F4F1E8] border border-[#244839]'
                }`}
              >
                {h.indexLabel} · {h.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setScoutCam((v) => !v)}
            disabled={phase !== 'aiming'}
            aria-pressed={scoutCam}
            aria-label="Scout green camera view"
            className={`larkmoor-tactile inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono-telemetry text-[10px] sm:text-[11px] whitespace-nowrap cursor-pointer disabled:opacity-45 ${
              scoutCam
                ? 'border-[#C99A3B] bg-[#C99A3B] text-[#0E241C] font-medium'
                : 'border-[#244839] bg-[#0E241C] text-[#F4F1E8] hover:border-[#C99A3B]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{scoutCam ? 'Player Cam' : 'Scout Green'}</span>
          </button>

          <button
            type="button"
            onClick={resetCurrentHole}
            aria-label="Reset hole to tee box"
            className="larkmoor-tactile inline-flex items-center gap-1.5 border border-[#244839] bg-[#0E241C] px-3 py-1.5 font-mono-telemetry text-[10px] sm:text-[11px] text-[#F4F1E8] hover:border-[#C99A3B] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#C99A3B]" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute golf sound' : 'Mute golf sound'}
            aria-pressed={muted}
            className="larkmoor-tactile flex h-8 w-8 items-center justify-center border border-[#244839] bg-[#0E241C] text-[#A9BDB2] hover:border-[#C99A3B] hover:text-[#F4F1E8] cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#C99A3B]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full 3D Three.js Coastal Golf Course Viewport + Docked Bottom Swing Console */}
      <div
        ref={stageRef}
        data-reticle="none"
        data-testid="golf-3d-stage"
        data-phase={phase}
        data-surface={surface}
        data-club={club}
        data-strokes={strokes}
        data-scout={scoutCam ? 'true' : 'false'}
        data-webgl-ready={webglReady ? 'true' : 'false'}
        data-aim-deg="0"
        className="border border-[#244839] bg-[#0B1E17]"
      >
        <div
          tabIndex={0}
          role="application"
          aria-label={`Larkmoor 3D Coastal Par-3 Golf — ${activeHole.name}, ${distanceYds} yards to pin. Drag horizontally or use Left and Right Arrows to aim, press 1, 2, or 3 to switch clubs, and press Space or click to swing.`}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onKeyDown={handleStageKeyDown}
          className={`relative aspect-[16/11] sm:aspect-[16/9] min-h-[310px] max-h-[580px] w-full overflow-hidden bg-[#CBB99B] touch-none focus-visible:outline-2 focus-visible:outline-[#C99A3B] ${
            phase === 'aiming' || phase === 'charging' ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
          }`}
        >
          {/* Isolated sibling WebGL mount container (zero React children inside) */}
          <div ref={canvasMountRef} className="h-full w-full" />

          {/* Brief solid water-hazard penalty banner (zero backdrop-blur) */}
          {waterNotice && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 border border-[#C99A3B]/80 bg-[#0E241C]/95 px-4 py-2 font-mono-telemetry text-[11px] text-[#F4F1E8]"
            >
              WATER HAZARD · +1 PENALTY · DROPPING TO PREVIOUS LIE
            </div>
          )}

          {/* World-matched inline completion card on calm left margin when sunk (zero backdrop-blur) */}
          {phase === 'sunk' && (
            <div
              role="status"
              aria-live="polite"
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute inset-y-4 left-4 right-4 sm:right-auto sm:w-[320px] flex flex-col justify-between border border-[#C99A3B]/75 bg-[#0E241C]/95 p-5 shadow-[0_12px_32px_rgba(7,20,15,0.72)]"
            >
              <div>
                <p className="font-mono-telemetry text-[10px] text-[#C99A3B]">
                  {isNewBest ? 'NEW HOLE RECORD' : `${activeHole.indexLabel} · ${activeHole.name}`}
                </p>
                <p className="mt-1 font-display text-[34px] leading-tight text-[#F4F1E8]">
                  {getParCallout(strokes, activeHole.par)}
                </p>
                <p className="mt-1.5 font-mono text-[12px] tabular-nums text-[#A9BDB2]">
                  {strokes} {strokes === 1 ? 'stroke' : 'strokes'} on Par {activeHole.par} · Best{' '}
                  {holeBest ?? strokes}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={resetCurrentHole}
                  className="larkmoor-tactile flex-1 border border-[#244839] bg-[#163529] px-3 py-2 text-[13px] font-medium text-[#F4F1E8] hover:border-[#C99A3B] whitespace-nowrap cursor-pointer"
                >
                  Replay Hole
                </button>
                <button
                  type="button"
                  onClick={() => loadHole(holeIndex + 1)}
                  className="larkmoor-cta larkmoor-cta-brass flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer"
                >
                  <span>Next Hole</span>
                  <ArrowRight className="cta-arrow h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Docked Bottom Club, Aim & Classic Golf Swing Meter Console (zero viewport occlusion) */}
        <div className="flex flex-col gap-3 border-t border-[#244839] bg-[#0E241C] px-3.5 py-3 lg:flex-row lg:items-center lg:gap-4 sm:px-5">
          {/* Club Switcher + Lie Readout + Aim Steer */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-start shrink-0">
            <div role="group" aria-label="Select golf club" className="flex items-center gap-1">
              {CLUB_ORDER.map((cid) => {
                const cfg = GOLF_CLUBS[cid];
                const active = cid === club;
                return (
                  <button
                    key={cid}
                    type="button"
                    aria-pressed={active}
                    disabled={phase !== 'aiming'}
                    onClick={() => handleSelectClub(cid)}
                    className={`larkmoor-tactile px-2.5 py-1.5 font-mono-telemetry text-[10px] whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                      active
                        ? 'bg-[#C99A3B] text-[#0E241C] font-medium'
                        : 'border border-[#244839] bg-[#163529] text-[#A9BDB2] hover:text-[#F4F1E8]'
                    }`}
                  >
                    {cfg.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <div className="min-w-[82px]">
                <span className="block font-mono-telemetry text-[9px] text-[#A9BDB2]">
                  LIE
                </span>
                <span
                  data-testid="golf-surface"
                  className={`mt-0.5 block font-mono text-[10px] font-medium tracking-[0.08em] whitespace-nowrap ${
                    surface === 'bunker'
                      ? 'text-[#E3DEC9]'
                      : surface === 'rough'
                        ? 'text-[#C99A3B]'
                        : 'text-[#F4F1E8]'
                  }`}
                >
                  {lieInfo.label}
                </span>
              </div>

              <div className="flex items-center gap-1" role="group" aria-label="Steer shot aim">
                <button
                  type="button"
                  onClick={() => nudgeAim(-0.055)}
                  disabled={phase !== 'aiming'}
                  aria-label="Aim left"
                  className="larkmoor-tactile flex h-8 w-8 items-center justify-center border border-[#244839] bg-[#163529] text-[#F4F1E8] hover:border-[#C99A3B] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeAim(0.055)}
                  disabled={phase !== 'aiming'}
                  aria-label="Aim right"
                  className="larkmoor-tactile flex h-8 w-8 items-center justify-center border border-[#244839] bg-[#163529] text-[#F4F1E8] hover:border-[#C99A3B] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Classic Horizontal Oscillating Golf Swing Meter */}
          <div className="flex-1 min-w-0">
            <div className="mb-1.5 flex items-center justify-between font-mono-telemetry text-[10px]">
              <span className="text-[#A9BDB2] truncate">
                {GOLF_CLUBS[club].name.toUpperCase()}{' '}
                <span className="text-[#C99A3B]">· TARGET {idealPct}%</span>
              </span>
              <span
                ref={meterReadoutRef}
                data-testid="golf-power"
                className="font-mono text-[11px] font-medium text-[#F4F1E8] tabular-nums shrink-0"
              >
                {idealPct}%
              </span>
            </div>

            <div
              className="relative h-3 w-full border border-[#244839] bg-[#081712]"
              aria-hidden="true"
            >
              <div className="pointer-events-none absolute inset-y-0 left-1/4 w-px bg-[#244839]/80" />
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[#244839]/80" />
              <div className="pointer-events-none absolute inset-y-0 left-3/4 w-px bg-[#244839]/80" />

              {/* Target distance calibration marker */}
              <div
                className="pointer-events-none absolute -top-1 -bottom-1 w-0.5 bg-[#F4F1E8]/85"
                style={{ left: `${idealPct}%` }}
              />

              {/* Smooth GPU-scaled brass fill (60Hz direct ref) */}
              <div
                ref={meterFillRef}
                className="h-full w-full origin-left bg-[#C99A3B]"
                style={{ transform: `scaleX(${idealPct / 100})`, opacity: 0.48 }}
              />

              {/* Crisp oscillating swing needle */}
              <div
                ref={meterNeedleRef}
                className="pointer-events-none absolute -top-1 -bottom-1 -ml-[2px] w-[4px] bg-[#F4F1E8] shadow-[0_0_6px_rgba(201,154,59,0.75)]"
                style={{ left: `${idealPct}%` }}
              />
            </div>
          </div>

          {/* Primary Two-Tap Golf Action CTA */}
          <button
            type="button"
            data-testid="golf-primary-action"
            onClick={handlePrimaryAction}
            disabled={
              phase === 'swinging' ||
              phase === 'flight' ||
              phase === 'rolling' ||
              phase === 'water_drop'
            }
            className={`larkmoor-tactile shrink-0 min-w-[136px] px-4 py-2.5 font-mono-telemetry text-[11px] font-medium tracking-[0.14em] whitespace-nowrap cursor-pointer disabled:opacity-55 ${
              phase === 'charging'
                ? 'bg-[#F4F1E8] text-[#0E241C] hover:bg-[#FFFFFF]'
                : 'bg-[#C99A3B] text-[#0E241C] hover:bg-[#D5A94E]'
            }`}
          >
            {primaryLabel}
          </button>
        </div>
      </div>

      {/* Single flat borderless control hint line */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#A9BDB2]">
        <p className="font-mono-telemetry text-[10px] sm:text-[11px] text-[#A9BDB2]/90">
          DRAG OR ARROWS AIM · 1–3 CLUBS · SPACE / CLICK SWING &amp; STRIKE · V SCOUT GREEN
        </p>
        <p className="text-[12px] text-[#A9BDB2]/85">{activeHole.holeNote}</p>
      </div>
    </section>
  );
}
