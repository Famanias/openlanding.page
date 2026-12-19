'use client';

import * as THREE from 'three';
import {
  BALL_RADIUS,
  CUP_RADIUS,
  GolfClubId,
  GolfHoleConfig,
  GolfSimState,
  WATER_LEVEL,
  groundHeightAt,
  sampleCourseSurface,
} from './golf-engine';

export interface GolferRig {
  root: THREE.Group;
  hips: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  swingPivot: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  clubHolder: THREE.Group;
  clubs: Record<GolfClubId, THREE.Group>;
  shadowDisc: THREE.Mesh;
}

export interface FlagRig {
  group: THREE.Group;
  poleGroup: THREE.Group;
  flagMesh: THREE.Mesh;
  flagBasePositions: Float32Array;
}

export interface ParticleState {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  scale: number;
}

export interface ParticleSystem3D {
  mesh: THREE.InstancedMesh;
  pool: ParticleState[];
  cursor: number;
  spawn: (
    x: number,
    y: number,
    z: number,
    count: number,
    colorHex: number,
    spread: number,
    upSpeed: number,
    size?: number
  ) => void;
  update: (dt: number) => void;
}

export interface AimArcRig {
  group: THREE.Group;
  dots: THREE.Mesh[];
  landingRing: THREE.Mesh;
}

export interface TracerRig {
  line: THREE.Line;
  positions: Float32Array;
  count: number;
  maxPoints: number;
  reset: () => void;
  push: (x: number, y: number, z: number) => void;
}

// Reusable module-scope scratch objects (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function seededRand(seed: number): number {
  const s = Math.sin(seed * 12.9898 + 4.1414) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Generates a painterly golden-hour coastal sky dome texture matching the warm low sun,
 * backlit cream/slate clouds, and soft champagne-peach horizon over the bay.
 */
export function createGoldenSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.colorSpace = THREE.SRGBColorSpace;
    return fallback;
  }

  // Deep golden-hour coastal sky gradient (matches hero-fairway golden dusk/sunrise)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0.0, '#4F6980');
  skyGrad.addColorStop(0.22, '#73899C');
  skyGrad.addColorStop(0.36, '#A69E95');
  skyGrad.addColorStop(0.45, '#DFC191');
  skyGrad.addColorStop(0.51, '#F8D99B');
  skyGrad.addColorStop(0.56, '#E8C68F');
  skyGrad.addColorStop(0.68, '#9D937B');
  skyGrad.addColorStop(1.0, '#5B624D');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Low golden sun orb positioned right-of-center above the clubhouse bay (u=0.70, rotation.y=0)
  const sunX = canvas.width * 0.70;
  const sunY = canvas.height * 0.425;

  const halo = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, 260);
  halo.addColorStop(0.0, 'rgba(255, 253, 240, 1.0)');
  halo.addColorStop(0.06, 'rgba(255, 234, 174, 0.94)');
  halo.addColorStop(0.18, 'rgba(250, 204, 128, 0.62)');
  halo.addColorStop(0.42, 'rgba(235, 178, 108, 0.24)');
  halo.addColorStop(1.0, 'rgba(232, 180, 120, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Dramatic warm diagonal sunbeams pouring down onto the coastal bay
  ctx.save();
  for (let i = -4; i <= 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(sunX + i * 7, sunY);
    ctx.lineTo(sunX + i * 32 - 22, canvas.height * 0.56);
    ctx.lineTo(sunX + i * 32 + 22, canvas.height * 0.56);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 228, 166, 0.085)';
    ctx.fill();
  }
  ctx.restore();

  // Layered dramatic backlit coastal clouds (cool slate-taupe shadow bellies + bright amber-gold rims)
  for (let i = 0; i < 64; i += 1) {
    const cx = seededRand(i * 3.1 + 1) * canvas.width;
    const cy = (0.12 + seededRand(i * 5.7 + 2) * 0.34) * canvas.height;
    const rx = 38 + seededRand(i * 7.3 + 4) * 108;
    const ry = 9 + seededRand(i * 9.1 + 8) * 22;
    const distSun = Math.min(
      Math.abs(cx - sunX),
      canvas.width - Math.abs(cx - sunX)
    ) / canvas.width;
    const warmFactor = Math.max(0, 1 - distSun * 3.2);

    // Rich slate-taupe cloud body (gives sculptural contrast against the golden sky!)
    const cloudShadow = ctx.createRadialGradient(cx, cy + ry * 0.15, rx * 0.06, cx, cy, rx);
    cloudShadow.addColorStop(
      0,
      `rgba(${Math.round(92 + warmFactor * 82)}, ${Math.round(96 + warmFactor * 60)}, ${Math.round(104 + warmFactor * 26)}, 0.62)`
    );
    cloudShadow.addColorStop(
      0.55,
      `rgba(${Math.round(118 + warmFactor * 70)}, ${Math.round(116 + warmFactor * 48)}, ${Math.round(114 + warmFactor * 18)}, 0.32)`
    );
    cloudShadow.addColorStop(1, 'rgba(110, 112, 116, 0)');
    ctx.fillStyle = cloudShadow;
    ctx.beginPath();
    ctx.ellipse(cx, cy + ry * 0.15, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sun-kissed golden-cream lower/side rim facing the sun
    const rimX = cx + (sunX > cx ? rx * 0.18 : -rx * 0.18);
    const cloudHighlight = ctx.createRadialGradient(rimX, cy + ry * 0.32, rx * 0.04, rimX, cy + ry * 0.22, rx * 0.78);
    cloudHighlight.addColorStop(
      0,
      `rgba(255, ${Math.round(226 + warmFactor * 24)}, ${Math.round(170 + warmFactor * 44)}, ${0.28 + warmFactor * 0.44})`
    );
    cloudHighlight.addColorStop(1, 'rgba(255, 224, 168, 0)');
    ctx.fillStyle = cloudHighlight;
    ctx.beginPath();
    ctx.ellipse(rimX, cy + ry * 0.25, rx * 0.78, ry * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crisp glowing sun disc peeking through cloud gap
  const discGrad = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 22);
  discGrad.addColorStop(0, 'rgba(255, 255, 248, 1)');
  discGrad.addColorStop(0.55, 'rgba(255, 244, 206, 0.94)');
  discGrad.addColorStop(1, 'rgba(255, 220, 148, 0)');
  ctx.fillStyle = discGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Generates a tileable grayscale micro-grain turf/sand bump texture (linear space).
 */
export function createGroundBumpTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6500; i += 1) {
      const x = seededRand(i * 1.7 + 3) * 256;
      const y = seededRand(i * 2.9 + 7) * 256;
      const v = Math.round(92 + seededRand(i * 4.1 + 11) * 76);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(34, 34);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  return tex;
}

/**
 * Generates a gentle horizontal coastal bay ripple bump texture.
 */
export function createWaterBumpTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 3) {
      const wave = Math.round(128 + Math.sin((y / 256) * Math.PI * 18) * 32);
      ctx.fillStyle = `rgb(${wave},${wave},${wave})`;
      ctx.fillRect(0, y, 256, 2);
    }
    for (let i = 0; i < 600; i += 1) {
      const x = seededRand(i * 5.3) * 256;
      const y = seededRand(i * 8.1) * 256;
      const w = 14 + seededRand(i * 2.7) * 26;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(180,180,180,0.28)' : 'rgba(85,85,85,0.28)';
      ctx.fillRect(x, y, w, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 12);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  return tex;
}

/**
 * Generates a soft radial shadow disc texture (used beneath golfer & golf ball).
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 58);
    grad.addColorStop(0, 'rgba(12, 20, 14, 0.62)');
    grad.addColorStop(0.55, 'rgba(12, 20, 14, 0.28)');
    grad.addColorStop(1, 'rgba(12, 20, 14, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a soft translucent mist wisp texture for subtle coastal morning haze.
 */
export function createMistTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 64, 8, 128, 64, 122);
    grad.addColorStop(0, 'rgba(242, 229, 204, 0.34)');
    grad.addColorStop(0.5, 'rgba(235, 220, 194, 0.14)');
    grad.addColorStop(1, 'rgba(235, 220, 194, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a crisp high-resolution 512x512 procedural albedo texture for the links terrain
 * so mowing stripes, circular tee rings, dark collars, sod-wall bunker rims, and golden-ochre
 * fescue dunes look sharp and painterly (matching hero-fairway_2fb2bea0.png).
 */
function createCourseAlbedoTexture(hole: GolfHoleConfig, sizeMeters: number): THREE.CanvasTexture {
  const res = 512;
  const canvas = document.createElement('canvas');
  canvas.width = res;
  canvas.height = res;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fb = new THREE.CanvasTexture(canvas);
    fb.colorSpace = THREE.SRGBColorSpace;
    return fb;
  }

  const img = ctx.createImageData(res, res);
  const data = img.data;

  for (let py = 0; py < res; py += 1) {
    // PlaneGeometry rotated -PI/2 around X maps v=1 (py=0) to -Z and v=0 (py=res-1) to +Z
    const vz = (py / (res - 1) - 0.5) * sizeMeters;
    for (let px = 0; px < res; px += 1) {
      const vx = (px / (res - 1) - 0.5) * sizeMeters;
      const vy = groundHeightAt(hole, vx, vz);
      const surf = sampleCourseSurface(hole, vx, vz);

      // Fine organic grass grain & mowing stripe wave
      const grain =
        Math.sin(vx * 3.7 + vz * 2.9) * Math.cos(vx * 2.1 - vz * 4.3) * 0.5 + 0.5;
      const stripe = 0.5 + 0.5 * Math.sin((vx * 0.85 + vz * 0.42) * 1.45);
      const fineNoise = ((Math.sin(px * 12.9898 + py * 78.233) * 43758.5453) % 1 + 1) % 1;

      let r = 82;
      let g = 96;
      let b = 46;

      if (surf === 'water') {
        r = 74;
        g = 76;
        b = 58;
      } else if (surf === 'bunker') {
        let edgeFactor = 0;
        for (const bk of hole.bunkers) {
          const dx = vx - bk.x;
          const dz = vz - bk.z;
          const cos = Math.cos(-bk.rot);
          const sin = Math.sin(-bk.rot);
          const lx = (dx * cos - dz * sin) / bk.rx;
          const lz = (dx * sin + dz * cos) / bk.rz;
          const rad = Math.hypot(lx, lz);
          if (rad <= 1.06) {
            edgeFactor = Math.max(edgeFactor, Math.max(0, (rad - 0.72) / 0.3));
          }
        }
        // Warm golden-tan links sand with carved dark sod-wall shadow rim
        const sandShade = 0.88 + grain * 0.14 + (fineNoise - 0.5) * 0.06;
        r = 202 * sandShade;
        g = 181 * sandShade;
        b = 143 * sandShade;
        if (edgeFactor > 0) {
          const t = Math.min(1, edgeFactor * 0.92);
          r = r * (1 - t) + 46 * t;
          g = g * (1 - t) + 44 * t;
          b = b * (1 - t) + 27 * t;
        }
      } else if (surf === 'green') {
        const distG =
          Math.hypot(
            (vx - hole.greenCenter.x) / hole.greenRadiusX,
            (vz - hole.greenCenter.z) / hole.greenRadiusZ
          );
        const sVal = stripe * 0.7 + grain * 0.25;
        r = 68 + sVal * 26;
        g = 104 + sVal * 30;
        b = 42 + sVal * 12;
        if (distG > 0.88) {
          const collar = (distG - 0.88) / 0.12;
          r *= 1 - collar * 0.25;
          g *= 1 - collar * 0.22;
          b *= 1 - collar * 0.18;
        }
      } else if (surf === 'tee') {
        const distT = Math.hypot(vx - hole.tee.x, vz - hole.tee.z) / hole.teeRadius;
        const sVal = stripe * 0.65 + grain * 0.25;
        r = 64 + sVal * 24;
        g = 96 + sVal * 28;
        b = 38 + sVal * 12;
        // Crisp darker circular collar edge around tee pad (signature detail in reference photo!)
        if (distT > 0.89) {
          const rim = Math.min(1, (distT - 0.89) / 0.11);
          r = r * (1 - rim * 0.45) + 38 * rim * 0.45;
          g = g * (1 - rim * 0.45) + 48 * rim * 0.45;
          b = b * (1 - rim * 0.45) + 22 * rim * 0.45;
        }
      } else if (surf === 'fairway') {
        const sVal = stripe * 0.75 + grain * 0.22;
        r = 72 + sVal * 28;
        g = 102 + sVal * 32;
        b = 42 + sVal * 14;
      } else {
        // Authentic Scottish links fescue dunes: deep olive shadow valleys, golden-ochre sunlit crests
        const crestT = Math.max(0, Math.min(1, (vy - 0.35) / 3.4));
        const sunSlope = Math.max(
          0,
          Math.min(1, 0.5 + (groundHeightAt(hole, vx + 0.6, vz - 0.6) - vy) * 0.45)
        );
        const goldMix = Math.max(0, Math.min(1, crestT * 0.72 + sunSlope * 0.32 + grain * 0.18));
        r = 58 + goldMix * 96 + (fineNoise - 0.5) * 14;
        g = 64 + goldMix * 74 + (fineNoise - 0.5) * 12;
        b = 32 + goldMix * 36 + (fineNoise - 0.5) * 8;

        // Crisp dark sod-wall lip right outside each bunker
        for (const bk of hole.bunkers) {
          const dx = vx - bk.x;
          const dz = vz - bk.z;
          const cos = Math.cos(-bk.rot);
          const sin = Math.sin(-bk.rot);
          const rad = Math.hypot((dx * cos - dz * sin) / bk.rx, (dx * sin + dz * cos) / bk.rz);
          if (rad > 1.0 && rad < 1.2) {
            const lip = (1.2 - rad) / 0.2;
            r = r * (1 - lip * 0.55) + 42 * lip * 0.55;
            g = g * (1 - lip * 0.55) + 40 * lip * 0.55;
            b = b * (1 - lip * 0.55) + 24 * lip * 0.55;
          }
        }
      }

      const idx = (py * res + px) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(r)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      data[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Builds the continuous 190m x 190m sculpted 3D coastal links terrain mesh for a hole,
 * textured with a sharp painterly 512x512 links albedo + micro-grain bump map.
 */
export function buildCourseTerrainMesh(
  hole: GolfHoleConfig,
  bumpMap: THREE.Texture
): THREE.Mesh {
  const size = 190;
  const segs = 128;
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i += 1) {
    const vx = pos.getX(i);
    const vz = pos.getZ(i);
    pos.setY(i, groundHeightAt(hole, vx, vz));
  }
  geo.computeVertexNormals();

  const albedoMap = createCourseAlbedoTexture(hole, size);
  const mat = new THREE.MeshStandardMaterial({
    map: albedoMap,
    roughness: 0.92,
    metalness: 0.02,
    bumpMap,
    bumpScale: 0.075,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds the calm wide silver-blue coastal bay + glowing golden sunpath reflection + dark forested shoreline.
 */
export function buildCoastalBayAndShoreline(
  waterBump: THREE.Texture
): { group: THREE.Group; waterMat: THREE.MeshStandardMaterial } {
  const group = new THREE.Group();

  // Wide calm silver-slate coastal bay water
  const waterGeo = new THREE.PlaneGeometry(380, 185, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x5c798e,
    roughness: 0.16,
    metalness: 0.42,
    bumpMap: waterBump,
    bumpScale: 0.045,
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.set(0, WATER_LEVEL, -132);
  group.add(waterMesh);

  // Shimmering golden sunpath reflection across the bay directly beneath the low sun & behind clubhouse
  const pathCanvas = document.createElement('canvas');
  pathCanvas.width = 256;
  pathCanvas.height = 512;
  const pCtx = pathCanvas.getContext('2d');
  if (pCtx) {
    const grad = pCtx.createRadialGradient(128, 220, 4, 128, 250, 122);
    grad.addColorStop(0, 'rgba(255, 246, 206, 0.96)');
    grad.addColorStop(0.28, 'rgba(255, 224, 152, 0.68)');
    grad.addColorStop(0.62, 'rgba(244, 198, 122, 0.24)');
    grad.addColorStop(1, 'rgba(244, 198, 122, 0)');
    pCtx.fillStyle = grad;
    pCtx.fillRect(0, 0, 256, 512);

    // Subtle horizontal water sparkle ripples across the golden reflection strip
    pCtx.fillStyle = 'rgba(255, 252, 232, 0.45)';
    for (let i = 0; i < 42; i += 1) {
      const sy = 50 + i * 9.5;
      const sw = 18 + Math.sin(i * 1.9) * 14 + (1 - Math.abs(sy - 230) / 230) * 32;
      pCtx.fillRect(128 - sw * 0.5, sy, sw, 2);
    }
  }
  const pathTex = new THREE.CanvasTexture(pathCanvas);
  pathTex.colorSpace = THREE.SRGBColorSpace;
  const pathGeo = new THREE.PlaneGeometry(34, 130);
  pathGeo.rotateX(-Math.PI / 2);
  const pathMat = new THREE.MeshBasicMaterial({
    map: pathTex,
    transparent: true,
    depthWrite: false,
    fog: false,
    opacity: 0.92,
  });
  const pathMesh = new THREE.Mesh(pathGeo, pathMat);
  pathMesh.position.set(34, WATER_LEVEL + 0.04, -108);
  group.add(pathMesh);

  // Distant dark forested headland across the bay (silhouetted against the golden horizon)
  const farShoreGeo = new THREE.PlaneGeometry(380, 42, 72, 6);
  farShoreGeo.rotateX(-Math.PI / 2);
  const fPos = farShoreGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < fPos.count; i += 1) {
    const x = fPos.getX(i);
    const z = fPos.getZ(i);
    const backT = Math.max(0, Math.min(1, (-z + 21) / 42));
    const ridge =
      backT *
      (5.2 +
        Math.sin(x * 0.032) * 2.6 +
        Math.cos(x * 0.085 + 1.1) * 1.3 +
        Math.sin(x * 0.24) * 0.65);
    fPos.setY(i, ridge - 1.1);
  }
  farShoreGeo.computeVertexNormals();
  const farShoreMat = new THREE.MeshStandardMaterial({
    color: 0x3b4938,
    roughness: 0.96,
    metalness: 0.0,
  });
  const farShore = new THREE.Mesh(farShoreGeo, farShoreMat);
  farShore.position.set(0, WATER_LEVEL, -166);
  group.add(farShore);

  return { group, waterMat };
}

/**
 * Builds the composite 12+ part Larkmoor Clubhouse Pavilion matching the low-slung stone,
 * timber veranda, pitched slate roof, and stone chimney overlooking the coastal bay.
 */
export function buildClubhousePavilion(hole: GolfHoleConfig): THREE.Group {
  const club = new THREE.Group();
  const baseY = groundHeightAt(hole, hole.clubhousePos.x, hole.clubhousePos.z);
  club.position.set(hole.clubhousePos.x, baseY - 0.12, hole.clubhousePos.z);
  club.rotation.y = -0.22;

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8a8376, roughness: 0.92, metalness: 0.03 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0x4f4338, roughness: 0.85, metalness: 0.04 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x4e524f, roughness: 0.78, metalness: 0.08 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x3b4846,
    emissive: 0xffc978,
    emissiveIntensity: 0.55,
    roughness: 0.16,
    metalness: 0.25,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xc99a3b, roughness: 0.35, metalness: 0.65 });

  // 1. Stone plinth terrace foundation
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(15.2, 1.0, 9.4), stoneMat);
  plinth.position.set(0, 0.5, 0);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  club.add(plinth);

  // 2. Main stone & weathered timber hall
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(11.6, 3.2, 6.4), stoneMat);
  mainBody.position.set(-0.6, 2.5, -0.3);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  club.add(mainBody);

  // 3. Secondary east terrace wing
  const eastWing = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.5, 5.2), timberMat);
  eastWing.position.set(5.4, 2.15, 0.2);
  eastWing.castShadow = true;
  club.add(eastWing);

  // 4. Pitched slate main roof (4-sided pyramid stretched into hipped roof)
  const mainRoofGeo = new THREE.ConeGeometry(8.6, 2.9, 4);
  mainRoofGeo.rotateY(Math.PI / 4);
  mainRoofGeo.scale(1.08, 1.0, 0.68);
  const mainRoof = new THREE.Mesh(mainRoofGeo, roofMat);
  mainRoof.position.set(-0.6, 5.5, -0.3);
  mainRoof.castShadow = true;
  club.add(mainRoof);

  // 5. East wing hipped roof
  const wingRoofGeo = new THREE.ConeGeometry(4.2, 1.9, 4);
  wingRoofGeo.rotateY(Math.PI / 4);
  wingRoofGeo.scale(0.95, 1.0, 0.82);
  const wingRoof = new THREE.Mesh(wingRoofGeo, roofMat);
  wingRoof.position.set(5.4, 4.3, 0.2);
  wingRoof.castShadow = true;
  club.add(wingRoof);

  // 6. Covered front veranda porch canopy
  const verandaRoof = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.28, 2.4), roofMat);
  verandaRoof.position.set(-0.5, 3.45, 3.6);
  verandaRoof.rotation.x = 0.14;
  club.add(verandaRoof);

  // 7. Veranda timber columns (6)
  const colGeo = new THREE.BoxGeometry(0.24, 2.55, 0.24);
  for (let i = 0; i < 6; i += 1) {
    const col = new THREE.Mesh(colGeo, timberMat);
    col.position.set(-5.8 + i * 2.15, 2.15, 4.45);
    col.castShadow = true;
    club.add(col);
  }

  // 8. Warm glowing recessed front windows (4 bays)
  const winGeo = new THREE.BoxGeometry(1.85, 1.65, 0.16);
  for (let i = 0; i < 4; i += 1) {
    const win = new THREE.Mesh(winGeo, glassMat);
    win.position.set(-4.3 + i * 2.5, 2.35, 2.92);
    club.add(win);
  }

  // 9. Tall stone chimney rising cleanly above the slate roofline
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.15, 4.8, 1.15), stoneMat);
  chimney.position.set(-2.9, 5.3, -1.1);
  chimney.castShadow = true;
  club.add(chimney);

  const chimneyCap = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.22, 1.38), roofMat);
  chimneyCap.position.set(-2.9, 7.75, -1.1);
  club.add(chimneyCap);

  // 10. Subtle brass veranda lantern accents
  const lanternGeo = new THREE.SphereGeometry(0.14, 8, 8);
  for (const lx of [-3.65, 2.8]) {
    const lantern = new THREE.Mesh(lanternGeo, trimMat);
    lantern.position.set(lx, 3.1, 4.45);
    club.add(lantern);
  }

  return club;
}

/**
 * Generates an alpha-cutout feathery golden coastal fescue tuft texture (24 slender curving blades).
 */
function createFescueTuftTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 28; i += 1) {
      const baseX = 24 + seededRand(i * 4.1 + 1) * 80;
      const sway = (seededRand(i * 7.3 + 2) - 0.42) * 58;
      const h = 44 + seededRand(i * 9.7 + 3) * 74;
      const grad = ctx.createLinearGradient(baseX, 128, baseX + sway, 128 - h);
      grad.addColorStop(0, '#3a4120');
      grad.addColorStop(0.45, '#7e733b');
      grad.addColorStop(0.85, '#c5aa62');
      grad.addColorStop(1, '#e4cf8b');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.1 + seededRand(i * 5.9) * 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(baseX, 128);
      ctx.quadraticCurveTo(baseX + sway * 0.35, 128 - h * 0.58, baseX + sway, 128 - h);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a displaced organic scrub geometry (no smooth plastic spheres!).
 */
function createOrganicScrubGeometry(radius: number, stretchX: number, stretchY: number): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(radius, 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const lump =
      1 +
      0.26 * Math.sin(x * 4.2 + z * 3.1) +
      0.18 * Math.cos(y * 5.1 - x * 3.8);
    pos.setXYZ(
      i,
      x * stretchX * lump,
      Math.max(-radius * 0.25, y * stretchY * lump),
      z * (stretchX * 0.9) * lump
    );
  }
  geo.translate(0, radius * stretchY * 0.45, 0);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Populates natural Scottish/Northmere coastal links flora: feathery windswept golden fescue
 * tuft banks (alpha-cutout crossed cards), low displaced gorse scrub along outer dunes,
 * sparse distant wind-sculpted maritime pines near the bay edge, and brass tee markers.
 */
export function buildCoursePropsAndFoliage(hole: GolfHoleConfig): THREE.Group {
  const group = new THREE.Group();

  // 1. Feathery Golden-Amber Fescue Grass Banks (alpha-cutout crossed cards — ZERO chunky cones!)
  const fescueTex = createFescueTuftTexture();
  const cardA = new THREE.PlaneGeometry(1.15, 0.78);
  cardA.translate(0, 0.36, 0);
  const cardMat = new THREE.MeshStandardMaterial({
    map: fescueTex,
    alphaTest: 0.28,
    side: THREE.DoubleSide,
    roughness: 0.92,
    metalness: 0.0,
  });

  const fescueSpots: { x: number; y: number; z: number; s: number; rot: number; tone: number }[] = [];
  for (let i = 0; i < 900 && fescueSpots.length < 340; i += 1) {
    const x = (seededRand(i * 4.3 + 1) - 0.5) * 96;
    const z = -42 + seededRand(i * 7.1 + 2) * 86;
    const surf = sampleCourseSurface(hole, x, z);
    if (surf !== 'rough') continue;
    // Keep tee camera corridor cleanly framed while letting golden grass hug side dunes
    if (Math.hypot(x - hole.tee.x, z - (hole.tee.z + 5.0)) < 5.4) continue;
    const y = groundHeightAt(hole, x, z);
    if (y < WATER_LEVEL + 0.45) continue;
    fescueSpots.push({
      x,
      y,
      z,
      s: 0.8 + seededRand(i * 9.7) * 0.9,
      rot: seededRand(i * 11.3) * Math.PI * 2,
      tone: seededRand(i * 17.9),
    });
  }

  const fescueMesh = new THREE.InstancedMesh(cardA, cardMat, fescueSpots.length * 2);
  let fIdx = 0;
  const fPalette = [0xf5e5b8, 0xe8d49c, 0xd4c384, 0xc4b876];
  for (const spot of fescueSpots) {
    for (let k = 0; k < 2; k += 1) {
      _dummy.position.set(spot.x, spot.y - 0.05, spot.z);
      _dummy.rotation.set(0.08, spot.rot + k * (Math.PI * 0.48), 0);
      _dummy.scale.set(spot.s, spot.s * (0.85 + k * 0.2), spot.s);
      _dummy.updateMatrix();
      fescueMesh.setMatrixAt(fIdx, _dummy.matrix);
      _color.setHex(fPalette[Math.floor(spot.tone * fPalette.length) % fPalette.length]);
      fescueMesh.setColorAt(fIdx, _color);
      fIdx += 1;
    }
  }
  fescueMesh.instanceMatrix.needsUpdate = true;
  if (fescueMesh.instanceColor) fescueMesh.instanceColor.needsUpdate = true;
  fescueMesh.computeBoundingSphere();
  group.add(fescueMesh);

  // 2. Low Irregular Coastal Gorse Scrub (only on outer dune fringes — open sweeping links!)
  const scrubGeo = createOrganicScrubGeometry(0.62, 1.35, 0.52);
  const scrubMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.95,
    metalness: 0.0,
  });

  const bushSpots: { x: number; y: number; z: number; s: number; rot: number; tone: number }[] = [];
  for (let i = 0; i < 360 && bushSpots.length < 44; i += 1) {
    const x = (seededRand(i * 6.7 + 19) - 0.5) * 118;
    const z = -44 + seededRand(i * 3.9 + 29) * 86;
    const surf = sampleCourseSurface(hole, x, z);
    if (surf !== 'rough') continue;
    // Keep wide central coastal vista completely open (just like hero-fairway_2fb2bea0.png!)
    if (Math.abs(x - hole.greenCenter.x) < 18 && z > -30 && z < hole.tee.z + 4) continue;
    if (Math.hypot(x - hole.clubhousePos.x, z - hole.clubhousePos.z) < 12) continue;
    const y = groundHeightAt(hole, x, z);
    if (y < WATER_LEVEL + 0.7) continue;
    bushSpots.push({
      x,
      y,
      z,
      s: 0.7 + seededRand(i * 8.3) * 0.95,
      rot: seededRand(i * 12.1) * Math.PI * 2,
      tone: seededRand(i * 15.7),
    });
  }

  const bushMesh = new THREE.InstancedMesh(scrubGeo, scrubMat, bushSpots.length);
  bushMesh.castShadow = true;
  bushMesh.receiveShadow = true;
  const bPalette = [0x2d3d20, 0x384624, 0x26341c, 0x454f27];
  for (let i = 0; i < bushSpots.length; i += 1) {
    const b = bushSpots[i];
    _dummy.position.set(b.x, b.y - 0.08, b.z);
    _dummy.rotation.set(0, b.rot, 0);
    _dummy.scale.set(b.s, b.s * 0.85, b.s);
    _dummy.updateMatrix();
    bushMesh.setMatrixAt(i, _dummy.matrix);
    _color.setHex(bPalette[Math.floor(b.tone * bPalette.length) % bPalette.length]);
    bushMesh.setColorAt(i, _color);
  }
  bushMesh.instanceMatrix.needsUpdate = true;
  if (bushMesh.instanceColor) bushMesh.instanceColor.needsUpdate = true;
  bushMesh.computeBoundingSphere();
  group.add(bushMesh);

  // 3. Sparse Distant Wind-Sculpted Coastal Pines strictly along far bay fringe (matches photo!)
  const pineCoords: { x: number; z: number; s: number }[] = [
    { x: -38, z: -46, s: 1.05 },
    { x: -52, z: -42, s: 1.25 },
    { x: -24, z: -50, s: 0.78 },
    { x: 42, z: -46, s: 1.1 },
    { x: 54, z: -40, s: 1.35 },
    { x: 60, z: -34, s: 1.25 },
    { x: 48, z: -48, s: 0.95 },
  ];

  const trunkGeo = new THREE.CylinderGeometry(0.11, 0.22, 2.4, 7);
  trunkGeo.translate(0, 1.2, 0);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3e3226, roughness: 0.94 });
  const canopyGeo = createOrganicScrubGeometry(1.55, 1.45, 0.42);
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, pineCoords.length);
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, pineCoords.length * 2);
  canopies.castShadow = true;

  let cIdx = 0;
  for (let i = 0; i < pineCoords.length; i += 1) {
    const p = pineCoords[i];
    const y = groundHeightAt(hole, p.x, p.z);
    _dummy.position.set(p.x, y - 0.14, p.z);
    _dummy.rotation.set(0.06, i * 1.3, 0.08);
    _dummy.scale.set(p.s, p.s, p.s);
    _dummy.updateMatrix();
    trunks.setMatrixAt(i, _dummy.matrix);

    _dummy.position.set(p.x + 0.32 * p.s, y + 2.0 * p.s, p.z);
    _dummy.rotation.set(0, i * 0.9, -0.05);
    _dummy.scale.set(p.s * 1.05, p.s * 0.85, p.s);
    _dummy.updateMatrix();
    canopies.setMatrixAt(cIdx, _dummy.matrix);
    _color.setHex(i % 2 === 0 ? 0x2b3b24 : 0x34432a);
    canopies.setColorAt(cIdx, _color);
    cIdx += 1;

    _dummy.position.set(p.x - 0.18 * p.s, y + 2.65 * p.s, p.z + 0.12 * p.s);
    _dummy.rotation.set(0, i * 2.1, 0.04);
    _dummy.scale.set(p.s * 0.78, p.s * 0.76, p.s * 0.76);
    _dummy.updateMatrix();
    canopies.setMatrixAt(cIdx, _dummy.matrix);
    _color.setHex(0x3a4a2d);
    canopies.setColorAt(cIdx, _color);
    cIdx += 1;
  }
  trunks.instanceMatrix.needsUpdate = true;
  canopies.instanceMatrix.needsUpdate = true;
  if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
  trunks.computeBoundingSphere();
  canopies.computeBoundingSphere();
  group.add(trunks, canopies);

  // 4. Pair of understated solid brass tee markers flanking the circular tee box
  const markerMat = new THREE.MeshStandardMaterial({
    color: 0xc99a3b,
    roughness: 0.3,
    metalness: 0.78,
  });
  const markerPostGeo = new THREE.CylinderGeometry(0.035, 0.038, 0.18, 10);
  const markerHeadGeo = new THREE.SphereGeometry(0.095, 12, 10);
  for (const offset of [-2.45, 2.45]) {
    const mx = hole.tee.x + offset;
    const mz = hole.tee.z + 0.2;
    const my = groundHeightAt(hole, mx, mz);
    const marker = new THREE.Group();
    marker.position.set(mx, my, mz);
    const post = new THREE.Mesh(markerPostGeo, markerMat);
    post.position.y = 0.09;
    const head = new THREE.Mesh(markerHeadGeo, markerMat);
    head.position.y = 0.18;
    head.castShadow = true;
    marker.add(post, head);
    group.add(marker);
  }

  // 5. Subtle golden coastal morning mist wisps drifting in the hollow near the clubhouse
  const mistTex = createMistTexture();
  const mistMat = new THREE.MeshBasicMaterial({
    map: mistTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.48,
  });
  const mistGeo = new THREE.PlaneGeometry(26, 10);
  for (const mPos of [
    { x: 26, y: 2.0, z: -24, ry: -0.22 },
    { x: 10, y: 1.5, z: -34, ry: 0.1 },
  ]) {
    const mist = new THREE.Mesh(mistGeo, mistMat);
    mist.position.set(mPos.x, mPos.y, mPos.z);
    mist.rotation.y = mPos.ry;
    group.add(mist);
  }

  return group;
}

/**
 * Builds the recessed cup and slender yellow-flagged coastal links pin (matching reference image).
 */
export function buildHoleCupAndFlag(hole: GolfHoleConfig): FlagRig {
  const group = new THREE.Group();
  const cy = groundHeightAt(hole, hole.cup.x, hole.cup.z);
  group.position.set(hole.cup.x, cy, hole.cup.z);

  // Dark recessed cup interior disc + crisp white liner ring
  const holeDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(CUP_RADIUS * 0.62, CUP_RADIUS * 0.62, 0.08, 20),
    new THREE.MeshStandardMaterial({ color: 0x09110d, roughness: 0.95 })
  );
  holeDisc.position.y = -0.015;
  group.add(holeDisc);

  const cupRim = new THREE.Mesh(
    new THREE.RingGeometry(CUP_RADIUS * 0.58, CUP_RADIUS * 0.72, 24),
    new THREE.MeshStandardMaterial({
      color: 0xf4f1e8,
      roughness: 0.45,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  cupRim.rotation.x = -Math.PI / 2;
  cupRim.position.y = 0.025;
  group.add(cupRim);

  // Liftable flagstick group
  const poleGroup = new THREE.Group();
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.032, 2.85, 8),
    new THREE.MeshStandardMaterial({ color: 0xeee8d8, roughness: 0.35, metalness: 0.35 })
  );
  pole.position.y = 1.425;
  pole.castShadow = true;
  poleGroup.add(pole);

  // Crisp golden-yellow links pennant flag (subdivided for smooth breeze wave)
  const flagGeo = new THREE.PlaneGeometry(0.95, 0.52, 8, 2);
  flagGeo.translate(0.48, 0, 0);
  const flagMat = new THREE.MeshStandardMaterial({
    color: 0xeec442,
    roughness: 0.68,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(0.02, 2.55, 0);
  flagMesh.castShadow = true;
  poleGroup.add(flagMesh);

  const flagBasePositions = new Float32Array(
    (flagGeo.attributes.position as THREE.BufferAttribute).array
  );

  group.add(poleGroup);
  return { group, poleGroup, flagMesh, flagBasePositions };
}

/**
 * Builds the composite articulated 3D Golfer Character (~1.78m tall, 14+ distinct sculpted parts)
 * with grounded shoes, khaki trousers, deep-pine links sweater/polo, flat golf cap, animated arms,
 * and swappable 3D 7-Iron, Sand Wedge, and Blade Putter clubs!
 */
export function buildArticulatedGolfer(shadowTex: THREE.Texture): GolferRig {
  const root = new THREE.Group();

  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1d, roughness: 0.52, metalness: 0.08 });
  const soleMat = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.68 });
  const trouserMat = new THREE.MeshStandardMaterial({ color: 0xd4cbb7, roughness: 0.86, metalness: 0.02 });
  const poloMat = new THREE.MeshStandardMaterial({ color: 0x163d2c, roughness: 0.82, metalness: 0.02 });
  const collarMat = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.72 });
  const beltMat = new THREE.MeshStandardMaterial({ color: 0x3b2819, roughness: 0.48 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc99a3b, roughness: 0.25, metalness: 0.85 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd8a57e, roughness: 0.72 });
  const capMat = new THREE.MeshStandardMaterial({ color: 0x1c2e24, roughness: 0.82 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0xf5f2ea, roughness: 0.65 });
  const shaftMat = new THREE.MeshStandardMaterial({ color: 0xd8dedb, roughness: 0.2, metalness: 0.9 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x18211d, roughness: 0.82 });
  const ironHeadMat = new THREE.MeshStandardMaterial({ color: 0xc4ccc8, roughness: 0.22, metalness: 0.9 });
  const wedgeHeadMat = new THREE.MeshStandardMaterial({ color: 0xc99a3b, roughness: 0.28, metalness: 0.84 });
  const putterHeadMat = new THREE.MeshStandardMaterial({ color: 0x1a2b24, roughness: 0.3, metalness: 0.78 });

  // Ground contact shadow beneath golfer stance
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.72, 24),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.74,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.025;
  root.add(shadowDisc);

  // Athletic slightly flexed golf stance legs (thighs + shins + leather brogue shoes)
  const thighGeo = new THREE.CylinderGeometry(0.092, 0.078, 0.44, 10);
  const shinGeo = new THREE.CylinderGeometry(0.074, 0.058, 0.44, 10);
  const shoeGeo = new THREE.BoxGeometry(0.27, 0.08, 0.125);
  const soleGeo = new THREE.BoxGeometry(0.28, 0.026, 0.135);

  for (const zSide of [-0.19, 0.19]) {
    const thigh = new THREE.Mesh(thighGeo, trouserMat);
    thigh.position.set(0.035, 0.66, zSide);
    thigh.rotation.z = 0.14;
    thigh.rotation.x = zSide < 0 ? 0.06 : -0.06;
    thigh.castShadow = true;
    root.add(thigh);

    const shin = new THREE.Mesh(shinGeo, trouserMat);
    shin.position.set(0.04, 0.27, zSide * 1.08);
    shin.rotation.z = -0.1;
    shin.castShadow = true;
    root.add(shin);

    const shoe = new THREE.Mesh(shoeGeo, shoeMat);
    shoe.position.set(0.07, 0.058, zSide * 1.12);
    shoe.castShadow = true;
    root.add(shoe);

    const sole = new THREE.Mesh(soleGeo, soleMat);
    sole.position.set(0.07, 0.016, zSide * 1.12);
    root.add(sole);
  }

  // Articulated Hips Group
  const hips = new THREE.Group();
  hips.position.set(0.01, 0.87, 0);
  root.add(hips);

  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.18, 12), trouserMat);
  pelvis.scale.set(0.84, 1, 1.28);
  pelvis.castShadow = true;
  hips.add(pelvis);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.055, 12), beltMat);
  belt.scale.set(0.86, 1, 1.3);
  belt.position.y = 0.075;
  hips.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.055, 0.075), brassMat);
  buckle.position.set(0.145, 0.075, 0);
  hips.add(buckle);

  // Articulated Torso Group leaning smoothly over the ball (+X) in classic links posture
  const torso = new THREE.Group();
  torso.position.set(0, 0.1, 0);
  hips.add(torso);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.15, 0.52, 14), poloMat);
  chest.scale.set(0.82, 1, 1.24);
  chest.position.set(0.08, 0.26, 0);
  chest.rotation.z = -0.32;
  chest.castShadow = true;
  torso.add(chest);

  // Rounded shoulders so arms never disconnect visually
  const shoulderCapGeo = new THREE.SphereGeometry(0.085, 10, 8);
  for (const sz of [-0.22, 0.22]) {
    const sh = new THREE.Mesh(shoulderCapGeo, poloMat);
    sh.position.set(0.15, 0.47, sz);
    sh.castShadow = true;
    torso.add(sh);
  }

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.075, 12), collarMat);
  collar.position.set(0.17, 0.52, 0);
  collar.rotation.z = -0.28;
  torso.add(collar);

  // Articulated Head + Flat Links Cap
  const head = new THREE.Group();
  head.position.set(0.21, 0.6, 0);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.068, 0.09, 10), skinMat);
  neck.position.y = -0.02;
  head.add(neck);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.122, 14, 12), skinMat);
  cranium.scale.set(1.04, 1.08, 0.95);
  cranium.position.y = 0.09;
  cranium.castShadow = true;
  head.add(cranium);

  const capDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.128, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
    capMat
  );
  capDome.scale.set(1.05, 0.96, 0.98);
  capDome.position.y = 0.11;
  capDome.rotation.z = -0.12;
  capDome.castShadow = true;
  head.add(capDome);

  const capBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.13, 0.014, 12, 1, false, -0.75, 1.5), capMat);
  capBrim.position.set(0.095, 0.125, 0);
  capBrim.rotation.z = -0.16;
  capBrim.rotation.y = Math.PI * 0.5;
  head.add(capBrim);

  // Unified Swing Pendulum Pivot at chest-shoulder center (keeps both hands & club locked together!)
  const swingPivot = new THREE.Group();
  swingPivot.position.set(0.16, 0.46, 0);
  torso.add(swingPivot);

  // Build clean V-shaped arms converging directly onto the unified two-handed club grip at (0.14, -0.52, 0)
  const buildArmToHands = (zShoulder: number, isGloved: boolean): THREE.Group => {
    const arm = new THREE.Group();
    const start = new THREE.Vector3(0, 0, zShoulder);
    const elbow = new THREE.Vector3(0.07, -0.27, zShoulder * 0.58);
    const hand = new THREE.Vector3(0.14, -0.52, zShoulder * 0.12);

    const makeSegment = (a: THREE.Vector3, b: THREE.Vector3, rTop: number, rBot: number, mat: THREE.Material) => {
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 8), mat);
      seg.position.copy(a).add(b).multiplyScalar(0.5);
      seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.normalize());
      seg.castShadow = true;
      return seg;
    };

    arm.add(makeSegment(start, elbow, 0.058, 0.048, poloMat));
    arm.add(makeSegment(elbow, hand, 0.045, 0.036, skinMat));

    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), isGloved ? gloveMat : skinMat);
    fist.position.copy(hand);
    arm.add(fist);
    return arm;
  };

  const leftArm = buildArmToHands(-0.22, true);
  const rightArm = buildArmToHands(0.22, false);
  swingPivot.add(leftArm, rightArm);

  // Club Holder anchored directly inside the two clenched hands at (0.14, -0.52, 0)
  // Angled forward (+Z rotation = +0.46 rad) so clubhead rests directly behind the ball at +X!
  const clubHolder = new THREE.Group();
  clubHolder.position.set(0.14, -0.52, 0);
  clubHolder.rotation.z = 0.46;
  swingPivot.add(clubHolder);

  const buildClubMesh = (id: GolfClubId): THREE.Group => {
    const cg = new THREE.Group();
    const len = id === 'putter' ? 0.84 : id === 'wedge' ? 0.92 : 1.02;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.017, 0.24, 8), gripMat);
    grip.position.y = -0.04;
    cg.add(grip);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.0085, len, 8), shaftMat);
    shaft.position.y = -0.16 - len * 0.5;
    shaft.castShadow = true;
    cg.add(shaft);

    const headY = -0.16 - len;
    if (id === 'putter') {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.042, 0.044), putterHeadMat);
      blade.position.set(0.06, headY, 0);
      const topBrass = new THREE.Mesh(new THREE.BoxGeometry(0.162, 0.011, 0.045), brassMat);
      topBrass.position.set(0.06, headY + 0.021, 0);
      cg.add(blade, topBrass);
    } else if (id === 'wedge') {
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.068, 0.03), wedgeHeadMat);
      head.position.set(0.055, headY, 0);
      head.rotation.x = 0.45;
      cg.add(head);
    } else {
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.06, 0.028), ironHeadMat);
      head.position.set(0.065, headY, 0);
      head.rotation.x = 0.24;
      cg.add(head);
    }
    return cg;
  };

  const clubs: Record<GolfClubId, THREE.Group> = {
    iron: buildClubMesh('iron'),
    wedge: buildClubMesh('wedge'),
    putter: buildClubMesh('putter'),
  };
  clubHolder.add(clubs.iron, clubs.wedge, clubs.putter);

  return {
    root,
    hips,
    torso,
    head,
    swingPivot,
    leftArm,
    rightArm,
    clubHolder,
    clubs,
    shadowDisc,
  };
}

/**
 * Updates the 3D Golfer's world position, facing, active club, and authentic tour golf swing!
 * Note: Golfer stands on the left side of the ball facing +X toward the ball, with target down -Z.
 * Rotating swingPivot.rotation.x NEGATIVE swings arms back toward +Z (trail shoulder backswing);
 * rotating POSITIVE whips arms down through the ball toward -Z (target follow-through)!
 */
export function poseGolfer(
  rig: GolferRig,
  state: GolfSimState,
  hole: GolfHoleConfig,
  elapsed: number,
  reducedMotion: boolean
): void {
  rig.clubs.iron.visible = state.club === 'iron';
  rig.clubs.wedge.visible = state.club === 'wedge';
  rig.clubs.putter.visible = state.club === 'putter';

  const anchorX =
    state.phase === 'flight' || state.phase === 'rolling' || state.phase === 'water_drop'
      ? state.lastSafeLie.x
      : state.ball.x;
  const anchorZ =
    state.phase === 'flight' || state.phase === 'rolling' || state.phase === 'water_drop'
      ? state.lastSafeLie.z
      : state.ball.z;

  const leftX = -Math.cos(state.aimYaw);
  const leftZ = -Math.sin(state.aimYaw);
  const offset = state.club === 'putter' ? 0.68 : 0.84;
  const gx = anchorX + leftX * offset;
  const gz = anchorZ + leftZ * offset;
  const gy = groundHeightAt(hole, gx, gz);

  rig.root.position.set(gx, gy, gz);
  rig.root.rotation.y = -state.aimYaw;

  const isPutt = state.club === 'putter';
  const breath = reducedMotion ? 0 : Math.sin(elapsed * 2.4) * 0.012;

  let hipYaw = 0;
  let torsoYaw = 0;
  let armSwingX = 0;
  let armPlaneZ = 0;
  let clubWristX = 0;
  let headLookYaw = 0;
  let headPitch = 0.34;

  if (state.phase === 'aiming') {
    const waggle = reducedMotion ? 0 : Math.sin(elapsed * 3.0) * 0.03;
    armSwingX = waggle;
    torsoYaw = breath * 0.5;
  } else if (state.phase === 'charging') {
    // Immediate athletic takeaway coil (minimum 0.35 visual backswing so golfer looks engaged right away!)
    const p = Math.min(1, 0.35 + state.meterPower * 0.65);
    if (isPutt) {
      hipYaw = -p * 0.05;
      torsoYaw = -p * 0.12;
      armSwingX = -p * 0.44;
      clubWristX = -p * 0.08;
    } else {
      hipYaw = -p * 0.38;
      torsoYaw = -p * 0.78;
      armSwingX = -p * 1.55;
      armPlaneZ = -p * 0.28; // natural inclined golf swing plane up over right shoulder
      clubWristX = -p * 0.68;
    }
  } else if (state.phase === 'swinging') {
    const t = Math.min(1, state.swingAnim);
    const eased = t * t * t;
    const p = Math.min(1, 0.35 + state.meterPower * 0.65);
    if (isPutt) {
      hipYaw = -p * 0.05 * (1 - eased);
      torsoYaw = -p * 0.12 * (1 - eased) + p * 0.1 * eased;
      armSwingX = -p * 0.44 * (1 - eased) + p * 0.34 * eased;
      clubWristX = -p * 0.08 * (1 - eased);
    } else {
      hipYaw = -p * 0.38 * (1 - eased) + 0.35 * eased;
      torsoYaw = -p * 0.78 * (1 - eased) + 0.58 * eased;
      armSwingX = -p * 1.55 * (1 - eased) + 0.55 * eased;
      armPlaneZ = -p * 0.28 * (1 - eased) - 0.15 * eased;
      clubWristX = -p * 0.68 * (1 - eased);
    }
  } else if (state.phase === 'flight' || state.phase === 'rolling') {
    const followT = Math.min(1, 1 - state.followThroughTimer / 0.72);
    const settle = 0.6 + 0.4 * followT;
    if (isPutt) {
      hipYaw = 0.08 * settle;
      torsoYaw = 0.15 * settle;
      armSwingX = 0.42 * settle;
      headLookYaw = 0.75;
      headPitch = 0.12;
    } else {
      // Balanced high tour follow-through finishing cleanly over the left shoulder
      hipYaw = 0.55 * settle;
      torsoYaw = 0.88 * settle;
      armSwingX = 1.62 * settle;
      armPlaneZ = -0.35 * settle;
      clubWristX = 0.78 * settle;
      headLookYaw = 0.82;
      headPitch = -0.14;
    }
  } else if (state.phase === 'sunk') {
    const pump = reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(elapsed * 7.2);
    hipYaw = 0.42;
    torsoYaw = 0.7;
    armSwingX = 1.35 + pump * 0.35;
    armPlaneZ = -0.25;
    headLookYaw = 0.7;
    headPitch = -0.14;
  }

  rig.hips.rotation.y = hipYaw;
  rig.torso.rotation.y = torsoYaw;
  rig.torso.position.y = 0.1 + breath;
  rig.swingPivot.rotation.set(armSwingX, 0, armPlaneZ);
  rig.clubHolder.rotation.set(clubWristX, 0, 0.46);
  rig.head.rotation.y = headLookYaw;
  rig.head.rotation.z = -headPitch;
}

/**
 * Builds the dotted 3D trajectory preview arc & landing target ring.
 */
export function buildAimArcRig(dotCount = 22): AimArcRig {
  const group = new THREE.Group();
  const dots: THREE.Mesh[] = [];
  const dotGeo = new THREE.SphereGeometry(0.12, 8, 8);
  const dotMat = new THREE.MeshBasicMaterial({
    color: 0xf4e3b2,
    transparent: true,
    opacity: 0.88,
  });

  for (let i = 0; i < dotCount; i += 1) {
    const m = new THREE.Mesh(dotGeo, dotMat);
    m.visible = false;
    group.add(m);
    dots.push(m);
  }

  const ringGeo = new THREE.RingGeometry(0.55, 0.82, 28);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xeec442,
    transparent: true,
    opacity: 0.8,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const landingRing = new THREE.Mesh(ringGeo, ringMat);
  landingRing.visible = false;
  group.add(landingRing);

  return { group, dots, landingRing };
}

/**
 * Builds a pre-allocated zero-GC glowing flight tracer ribbon behind the soaring golf ball.
 */
export function buildFlightTracerRig(maxPoints = 64): TracerRig {
  const positions = new Float32Array(maxPoints * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setDrawRange(0, 0);

  const mat = new THREE.LineBasicMaterial({
    color: 0xfff3cf,
    transparent: true,
    opacity: 0.82,
  });
  const line = new THREE.Line(geo, mat);
  line.frustumCulled = false;

  const rig: TracerRig = {
    line,
    positions,
    count: 0,
    maxPoints,
    reset() {
      rig.count = 0;
      geo.setDrawRange(0, 0);
    },
    push(x: number, y: number, z: number) {
      if (rig.count < maxPoints) {
        const i = rig.count * 3;
        positions[i] = x;
        positions[i + 1] = y;
        positions[i + 2] = z;
        rig.count += 1;
      } else {
        positions.copyWithin(0, 3);
        const i = (maxPoints - 1) * 3;
        positions[i] = x;
        positions[i + 1] = y;
        positions[i + 2] = z;
      }
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      geo.setDrawRange(0, rig.count);
    },
  };

  return rig;
}

/**
 * Creates a zero-GC pooled 3D particle burst system for turf divots, sand spray,
 * bay water splash droplets, and brass cup-drop celebration sparks.
 */
export function createParticleSystem3D(capacity = 56): ParticleSystem3D {
  const geo = new THREE.DodecahedronGeometry(0.08, 0);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.72,
    metalness: 0.1,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, capacity);
  mesh.frustumCulled = false;

  const pool: ParticleState[] = Array.from({ length: capacity }, () => ({
    active: false,
    x: 0,
    y: -100,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    life: 0,
    maxLife: 1,
    scale: 1,
  }));

  // Hide all instances initially
  _dummy.scale.set(0, 0, 0);
  _dummy.updateMatrix();
  for (let i = 0; i < capacity; i += 1) {
    mesh.setMatrixAt(i, _dummy.matrix);
    mesh.setColorAt(i, _color.setHex(0xffffff));
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

  const sys: ParticleSystem3D = {
    mesh,
    pool,
    cursor: 0,
    spawn(x, y, z, count, colorHex, spread, upSpeed, size = 1) {
      _color.setHex(colorHex);
      for (let i = 0; i < count; i += 1) {
        const idx = sys.cursor % capacity;
        sys.cursor += 1;
        const p = pool[idx];
        const a = Math.random() * Math.PI * 2;
        const spd = (0.35 + Math.random() * 0.85) * spread;
        p.active = true;
        p.x = x + (Math.random() - 0.5) * 0.18;
        p.y = y + 0.05;
        p.z = z + (Math.random() - 0.5) * 0.18;
        p.vx = Math.cos(a) * spd;
        p.vz = Math.sin(a) * spd;
        p.vy = upSpeed * (0.65 + Math.random() * 0.65);
        p.life = 0;
        p.maxLife = 0.42 + Math.random() * 0.36;
        p.scale = size * (0.7 + Math.random() * 0.65);
        mesh.setColorAt(idx, _color);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    },
    update(dt) {
      let dirty = false;
      for (let i = 0; i < capacity; i += 1) {
        const p = pool[i];
        if (!p.active) continue;
        dirty = true;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          _dummy.scale.set(0, 0, 0);
          _dummy.position.set(0, -100, 0);
          _dummy.updateMatrix();
          mesh.setMatrixAt(i, _dummy.matrix);
          continue;
        }
        p.vy -= 14.5 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        const fade = Math.max(0.01, 1 - p.life / p.maxLife) * p.scale;
        _dummy.position.set(p.x, p.y, p.z);
        _dummy.rotation.set(p.life * 6, p.life * 4, 0);
        _dummy.scale.set(fade, fade, fade);
        _dummy.updateMatrix();
        mesh.setMatrixAt(i, _dummy.matrix);
      }
      if (dirty) mesh.instanceMatrix.needsUpdate = true;
    },
  };

  return sys;
}

/**
 * Recursively disposes Three.js geometries, materials, and owned textures on unmount or hole swap.
 */
export function disposeObject3D(
  obj: THREE.Object3D,
  sharedTextures?: Set<THREE.Texture>
): void {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh || child instanceof THREE.Line) {
      child.geometry?.dispose();
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const m of mats) {
        if (!m) continue;
        const std = m as THREE.MeshStandardMaterial;
        if (std.map && !sharedTextures?.has(std.map)) std.map.dispose();
        if (std.bumpMap && !sharedTextures?.has(std.bumpMap)) std.bumpMap.dispose();
        if (std.roughnessMap && !sharedTextures?.has(std.roughnessMap)) std.roughnessMap.dispose();
        m.dispose();
      }
    }
  });
}

export function createGolfBallMesh(shadowTex: THREE.Texture): {
  ballMesh: THREE.Mesh;
  ballShadow: THREE.Mesh;
} {
  const ballGeo = new THREE.SphereGeometry(BALL_RADIUS * 0.85, 16, 14);
  const ballMat = new THREE.MeshStandardMaterial({
    color: 0xfbf9f2,
    roughness: 0.26,
    metalness: 0.04,
  });
  const ballMesh = new THREE.Mesh(ballGeo, ballMat);
  ballMesh.castShadow = true;

  const ballShadow = new THREE.Mesh(
    new THREE.CircleGeometry(BALL_RADIUS * 2.1, 16),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    })
  );
  ballShadow.rotation.x = -Math.PI / 2;

  return { ballMesh, ballShadow };
}
