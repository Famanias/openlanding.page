export type GolfPhase =
  | 'aiming'
  | 'charging'
  | 'swinging'
  | 'flight'
  | 'rolling'
  | 'water_drop'
  | 'sunk';

export type CourseSurface = 'tee' | 'fairway' | 'green' | 'rough' | 'bunker' | 'water';
export type GolfClubId = 'iron' | 'wedge' | 'putter';

export type GolfSimEvent =
  | 'none'
  | 'iron'
  | 'wedge'
  | 'putt'
  | 'bounce'
  | 'rough'
  | 'sand'
  | 'water'
  | 'lipout'
  | 'sunk';

export interface Vec2 {
  x: number;
  z: number;
}

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface BunkerDef {
  x: number;
  z: number;
  rx: number;
  rz: number;
  rot: number;
  depth: number;
}

export interface FairwayNode {
  x: number;
  z: number;
  rx: number;
  rz: number;
}

export interface GolfClubConfig {
  id: GolfClubId;
  name: string;
  shortLabel: string;
  keyHint: string;
  /** Launch loft angle in degrees (0 for putter) */
  loftDeg: number;
  /** Minimum launch speed (m/s) */
  minSpeed: number;
  /** Maximum launch speed (m/s) */
  maxSpeed: number;
  /** Typical full carry + roll reach in yards for UI guidance */
  maxYards: number;
  /** Spin-check landing bounce damping (lower = sticks softer) */
  bounceRestitution: number;
}

export interface GolfHoleConfig {
  id: string;
  indexLabel: string;
  name: string;
  par: number;
  yardage: number;
  /** Right-handed 3D world coords in meters: tee near +z, green/bay toward -z */
  tee: Vec2;
  teeRadius: number;
  cup: Vec2;
  greenCenter: Vec2;
  greenRadiusX: number;
  greenRadiusZ: number;
  greenElevation: number;
  /** Gentle green slope acceleration in m/s^2 */
  greenSlope: Vec2;
  breakLabel: string;
  /** Coastal wind vector (m/s^2 lateral/longitudinal drift in flight) */
  wind: Vec2;
  windLabel: string;
  holeNote: string;
  /** Fairway landing zones between tee and green */
  fairwayZones: FairwayNode[];
  /** Recessed sculpted coastal links pot bunkers */
  bunkers: BunkerDef[];
  /** Z coordinate behind the green where the coastal dune drops into the wide bay */
  bayShoreZ: number;
  /** Clubhouse pavilion position overlooking the bay */
  clubhousePos: Vec2;
}

export interface GolfSimState {
  phase: GolfPhase;
  holeIndex: number;
  ball: Vec3;
  vel: Vec3;
  lastSafeLie: Vec2;
  surface: CourseSurface;
  club: GolfClubId;
  strokes: number;
  /** Heading yaw in radians: 0 points straight along -Z (toward green & bay), + rotates right (+X) */
  aimYaw: number;
  baseAimYaw: number;
  /** Current oscillating swing power meter (0..1) */
  meterPower: number;
  meterDir: 1 | -1;
  /** 0..1 progress of golfer downswing during 'swinging' phase */
  swingAnim: number;
  /** Remaining post-impact golfer follow-through pose timer (s) */
  followThroughTimer: number;
  /** Water drop transition timer (s) */
  waterDropTimer: number;
  /** 0..1 cup drop animation progress when sunk */
  cupDropProgress: number;
  lipOutTimer: number;
  rollDistance: number;
  bounceCount: number;
  lastEvent: GolfSimEvent;
}

export interface GolfBestScores {
  overallBest: number | null;
  byHole: Record<string, number>;
}

export const METERS_TO_YARDS = 1.09361;
export const GRAVITY = 15.8; // tuned slightly lively for crisp par-3 camera tracking
export const BALL_RADIUS = 0.085; // visual scale-friendly golf ball radius in meters
export const CUP_RADIUS = 0.42; // fair, readable coastal putting cup radius in meters
export const WATER_LEVEL = -1.75;

export const MAX_AIM_OFFSET_RAD = (44 * Math.PI) / 180;
export const METER_MIN_POWER = 0.1;
export const METER_SWEEP_SPEED = 0.84;
export const SWING_DURATION = 0.2;
export const STOP_SPEED = 0.28;
export const MAX_CAPTURE_SPEED = 6.2;

export const GOLF_CLUBS: Record<GolfClubId, GolfClubConfig> = {
  iron: {
    id: 'iron',
    name: '7-Iron',
    shortLabel: '7-IRON',
    keyHint: '1',
    loftDeg: 29,
    minSpeed: 12.5,
    maxSpeed: 37.5,
    maxYards: 168,
    bounceRestitution: 0.34,
  },
  wedge: {
    id: 'wedge',
    name: 'Sand Wedge',
    shortLabel: 'WEDGE',
    keyHint: '2',
    loftDeg: 47,
    minSpeed: 7.2,
    maxSpeed: 24.5,
    maxYards: 78,
    bounceRestitution: 0.2,
  },
  putter: {
    id: 'putter',
    name: 'Blade Putter',
    shortLabel: 'PUTTER',
    keyHint: '3',
    loftDeg: 0,
    minSpeed: 2.2,
    maxSpeed: 16.5,
    maxYards: 32,
    bounceRestitution: 0.1,
  },
};

export const CLUB_ORDER: GolfClubId[] = ['iron', 'wedge', 'putter'];

export const SURFACE_CONFIG: Record<
  CourseSurface,
  {
    label: string;
    expDrag: number;
    linearDecel: number;
    slopeScale: number;
    launchEfficiency: number;
    bounceDamp: number;
  }
> = {
  tee: {
    label: 'TEE BOX',
    expDrag: 0.72,
    linearDecel: 2.2,
    slopeScale: 0.2,
    launchEfficiency: 1.0,
    bounceDamp: 0.92,
  },
  fairway: {
    label: 'FAIRWAY',
    expDrag: 0.88,
    linearDecel: 2.8,
    slopeScale: 0.45,
    launchEfficiency: 0.96,
    bounceDamp: 0.88,
  },
  green: {
    label: 'GREEN',
    expDrag: 0.56,
    linearDecel: 1.75,
    slopeScale: 1.0,
    launchEfficiency: 1.0,
    bounceDamp: 0.84,
  },
  rough: {
    label: 'FESCUE ROUGH',
    expDrag: 2.45,
    linearDecel: 7.4,
    slopeScale: 0.2,
    launchEfficiency: 0.78,
    bounceDamp: 0.45,
  },
  bunker: {
    label: 'SAND BUNKER',
    expDrag: 4.8,
    linearDecel: 14.5,
    slopeScale: 0.05,
    launchEfficiency: 0.68,
    bounceDamp: 0.18,
  },
  water: {
    label: 'COASTAL BAY',
    expDrag: 8.0,
    linearDecel: 25.0,
    slopeScale: 0,
    launchEfficiency: 0.5,
    bounceDamp: 0,
  },
};

export const GOLF_STORAGE_KEY = 'larkmoor:golf3d-best-v1';

/**
 * Three curated coastal links par-3 holes inspired by golden-hour Gorse Bluff links:
 * Elevated circular tee pads -> rolling fairway mounds -> recessed sod-wall pot bunkers
 * -> raised green with yellow flagstick -> clubhouse overlooking the calm coastal bay.
 */
export const GOLF_HOLES: GolfHoleConfig[] = [
  {
    id: 'gorse-bluff',
    indexLabel: '01',
    name: 'Gorse Bluff',
    par: 3,
    yardage: 142,
    tee: { x: -4.5, z: 36 },
    teeRadius: 5.5,
    cup: { x: -3.2, z: -26.5 },
    greenCenter: { x: -2.0, z: -25.5 },
    greenRadiusX: 11.8,
    greenRadiusZ: 10.6,
    greenElevation: 1.45,
    greenSlope: { x: 0.65, z: 0.18 },
    breakLabel: '1.5° Right',
    wind: { x: 0.52, z: -0.15 },
    windLabel: '6 MPH →',
    holeNote: 'Elevated coastal tee over twin dunes toward the clubhouse bay.',
    fairwayZones: [
      { x: 1.5, z: 12, rx: 14.5, rz: 15.5 },
      { x: 3.5, z: -6, rx: 14.0, rz: 14.5 },
    ],
    bunkers: [
      { x: -1.8, z: 10.5, rx: 4.8, rz: 3.6, rot: 0.25, depth: 0.95 },
      { x: -8.6, z: -17.5, rx: 4.2, rz: 3.2, rot: -0.22, depth: 0.9 },
      { x: 11.2, z: -18.0, rx: 4.5, rz: 3.4, rot: 0.35, depth: 0.85 },
    ],
    bayShoreZ: -49,
    clubhousePos: { x: 17.5, z: -42.5 },
  },
  {
    id: 'sea-stack-carry',
    indexLabel: '02',
    name: 'Sea Stack Carry',
    par: 3,
    yardage: 156,
    tee: { x: 6.0, z: 39 },
    teeRadius: 5.5,
    cup: { x: -5.5, z: -28.0 },
    greenCenter: { x: -4.5, z: -26.5 },
    greenRadiusX: 11.2,
    greenRadiusZ: 10.0,
    greenElevation: 1.75,
    greenSlope: { x: -0.78, z: 0.22 },
    breakLabel: '2.0° Left',
    wind: { x: -0.68, z: 0.22 },
    windLabel: '8 MPH ←',
    holeNote: 'Cross-breeze iron over a deep front bunker to a shelf green.',
    fairwayZones: [
      { x: 2.0, z: 14, rx: 13.5, rz: 15.0 },
      { x: -2.0, z: -5, rx: 13.5, rz: 14.0 },
    ],
    bunkers: [
      { x: -3.2, z: -13.5, rx: 5.2, rz: 3.8, rot: -0.18, depth: 1.05 },
      { x: 9.8, z: 4.5, rx: 4.6, rz: 3.5, rot: 0.3, depth: 0.9 },
      { x: -15.0, z: -23.0, rx: 4.2, rz: 3.4, rot: -0.35, depth: 0.9 },
    ],
    bayShoreZ: -49,
    clubhousePos: { x: 19.0, z: -42.0 },
  },
  {
    id: 'pavilion-point',
    indexLabel: '03',
    name: 'Pavilion Point',
    par: 3,
    yardage: 128,
    tee: { x: -6.5, z: 31 },
    teeRadius: 5.4,
    cup: { x: 5.2, z: -24.5 },
    greenCenter: { x: 4.0, z: -24.0 },
    greenRadiusX: 12.2,
    greenRadiusZ: 10.4,
    greenElevation: 1.25,
    greenSlope: { x: 0.55, z: -0.32 },
    breakLabel: '1.8° Down & Right',
    wind: { x: 0.42, z: 0.28 },
    windLabel: '5 MPH ↘',
    holeNote: 'Precision wedge or soft iron straight under the pavilion terrace.',
    fairwayZones: [
      { x: -2.5, z: 10, rx: 13.5, rz: 14.5 },
      { x: 2.5, z: -6, rx: 14.0, rz: 14.0 },
    ],
    bunkers: [
      { x: 2.0, z: -11.5, rx: 4.8, rz: 3.4, rot: 0.14, depth: 0.92 },
      { x: 14.2, z: -21.0, rx: 4.3, rz: 3.5, rot: -0.25, depth: 0.88 },
      { x: -8.5, z: 6.0, rx: 4.4, rz: 3.6, rot: 0.22, depth: 0.85 },
    ],
    bayShoreZ: -48,
    clubhousePos: { x: 17.5, z: -41.5 },
  },
];

export function getHoleConfig(holeIndex: number): GolfHoleConfig {
  const safe = ((holeIndex % GOLF_HOLES.length) + GOLF_HOLES.length) % GOLF_HOLES.length;
  return GOLF_HOLES[safe];
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Continuous 3D coastal links terrain heightfield (in meters).
 * Shared 1:1 between Three.js vertex geometry, grounded props/golfer, and ballistics!
 */
export function groundHeightAt(hole: GolfHoleConfig, x: number, z: number): number {
  // Natural rolling coastal links dune undulation
  let h =
    Math.sin(x * 0.055 + 0.6) * Math.cos(z * 0.048 - 0.3) * 1.45 +
    Math.sin(x * 0.11 - z * 0.075) * 0.52 +
    Math.cos(x * 0.032 + z * 0.035) * 0.85;

  // Flanking outer coastal dune ridges on left & right (dramatic frame like reference image!)
  const sideDist = Math.abs(x);
  const sideRidge = smoothstep(14, 46, sideDist) * (2.8 + 1.15 * Math.sin(z * 0.09 + x * 0.05));
  h += sideRidge;

  // Elevated foreground tee mound overlooking the hole
  const dTee = Math.hypot(x - hole.tee.x, z - hole.tee.z);
  const teeBlend = 1 - smoothstep(hole.teeRadius * 0.85, hole.teeRadius + 8.5, dTee);
  const teeTargetY = 3.25;
  h = h * (1 - teeBlend) + teeTargetY * teeBlend;

  // Gently sculpted playable fairway valley
  for (const fw of hole.fairwayZones) {
    const fn = Math.hypot((x - fw.x) / fw.rx, (z - fw.z) / fw.rz);
    const fwBlend = 1 - smoothstep(0.75, 1.35, fn);
    const fwTargetY = 0.65 + Math.sin(x * 0.09 + z * 0.06) * 0.38;
    h = h * (1 - fwBlend * 0.68) + fwTargetY * (fwBlend * 0.68);
  }

  // Sculpted raised putting green plateau with subtle break tilt
  const gn = Math.hypot(
    (x - hole.greenCenter.x) / hole.greenRadiusX,
    (z - hole.greenCenter.z) / hole.greenRadiusZ
  );
  const greenBlend = 1 - smoothstep(0.85, 1.4, gn);
  const slopeTilt =
    (x - hole.greenCenter.x) * (-hole.greenSlope.x * 0.045) +
    (z - hole.greenCenter.z) * (-hole.greenSlope.z * 0.045);
  const greenTargetY = hole.greenElevation + slopeTilt;
  h = h * (1 - greenBlend) + greenTargetY * greenBlend;

  // Clubhouse ridge terrace overlooking the bay
  const dClub = Math.hypot((x - hole.clubhousePos.x) / 10.5, (z - hole.clubhousePos.z) / 7.2);
  const clubBlend = 1 - smoothstep(0.7, 1.5, dClub);
  h = h * (1 - clubBlend) + 2.55 * clubBlend;

  // Recessed sculpted coastal pot bunkers with slight raised dune lip around rim
  for (const b of hole.bunkers) {
    const dx = x - b.x;
    const dz = z - b.z;
    const cos = Math.cos(-b.rot);
    const sin = Math.sin(-b.rot);
    const lx = (dx * cos - dz * sin) / b.rx;
    const lz = (dx * sin + dz * cos) / b.rz;
    const r = Math.hypot(lx, lz);
    if (r < 1.55) {
      const bowl = 1 - smoothstep(0.2, 1.02, r);
      const lipRing = Math.exp(-Math.pow((r - 1.16) / 0.22, 2)) * 0.38;
      h += lipRing - bowl * b.depth;
    }
  }

  // Coastal shoreline dropoff into the wide bay behind the green
  const shoreWobble = Math.sin(x * 0.075) * 3.2 + Math.cos(x * 0.14) * 1.4;
  const shoreZ = hole.bayShoreZ + shoreWobble;
  if (z < shoreZ + 7) {
    const bayT = smoothstep(shoreZ + 7, shoreZ - 7, z);
    h = h * (1 - bayT) + (WATER_LEVEL - 1.4) * bayT;
  }

  return h;
}

/**
 * Classifies the links course surface at world (x, z).
 */
export function sampleCourseSurface(hole: GolfHoleConfig, x: number, z: number): CourseSurface {
  const shoreWobble = Math.sin(x * 0.075) * 3.2 + Math.cos(x * 0.14) * 1.4;
  if (z < hole.bayShoreZ + shoreWobble - 1.2) {
    return 'water';
  }

  // Bunkers take priority over surrounding rough/fairway
  for (const b of hole.bunkers) {
    const dx = x - b.x;
    const dz = z - b.z;
    const cos = Math.cos(-b.rot);
    const sin = Math.sin(-b.rot);
    const lx = (dx * cos - dz * sin) / b.rx;
    const lz = (dx * sin + dz * cos) / b.rz;
    if (lx * lx + lz * lz <= 1.0) {
      return 'bunker';
    }
  }

  // Organic scalloped putting green
  const gx = (x - hole.greenCenter.x) / hole.greenRadiusX;
  const gz = (z - hole.greenCenter.z) / hole.greenRadiusZ;
  const gTheta = Math.atan2(gz, gx);
  const gLimit = 1 + 0.07 * Math.sin(2 * gTheta + 0.5) + 0.04 * Math.cos(3 * gTheta);
  if (Math.hypot(gx, gz) <= gLimit) {
    return 'green';
  }

  // Circular foreground tee pad
  if (Math.hypot(x - hole.tee.x, z - hole.tee.z) <= hole.teeRadius) {
    return 'tee';
  }

  // Sweeping mowed fairway corridor
  for (const fw of hole.fairwayZones) {
    const fx = (x - fw.x) / fw.rx;
    const fz = (z - fw.z) / fw.rz;
    if (fx * fx + fz * fz <= 1.0) {
      return 'fairway';
    }
  }

  return 'rough';
}

export function getDistanceToPinMeters(ball: Vec2, hole: GolfHoleConfig): number {
  return Math.hypot(hole.cup.x - ball.x, hole.cup.z - ball.z);
}

/**
 * Recommends the most natural golf club based on current surface lie and distance to pin.
 */
export function recommendClub(surface: CourseSurface, distMeters: number): GolfClubId {
  if (surface === 'green') return 'putter';
  if (surface === 'bunker' || distMeters < 32) return 'wedge';
  return 'iron';
}

/**
 * Computes a helpful reference power percentage (0.18..0.92) for the current club and pin distance
 * so the player has a classic distance calibration marker on the swing meter.
 */
export function estimateIdealPower(
  clubId: GolfClubId,
  surface: CourseSurface,
  distMeters: number
): number {
  const club = GOLF_CLUBS[clubId];
  const surf = SURFACE_CONFIG[surface];
  if (clubId === 'putter') {
    // Approximate rolling distance d ≈ v / expDrag * 0.72
    const neededSpeed = Math.sqrt(Math.max(1, distMeters * 2.35 * surf.linearDecel));
    const norm = (neededSpeed / surf.launchEfficiency - club.minSpeed) / (club.maxSpeed - club.minSpeed);
    return Math.max(0.16, Math.min(0.92, norm));
  }
  const loftRad = (club.loftDeg * Math.PI) / 180;
  const sin2 = Math.max(0.25, Math.sin(2 * loftRad));
  // Factor in short rollout (~14% for iron, ~7% for wedge)
  const carryFraction = clubId === 'iron' ? 0.86 : 0.93;
  const targetCarry = distMeters * carryFraction;
  const neededSpeed = Math.sqrt((targetCarry * GRAVITY) / sin2) / surf.launchEfficiency;
  const norm = (neededSpeed - club.minSpeed) / (club.maxSpeed - club.minSpeed);
  return Math.max(0.18, Math.min(0.94, norm));
}

export function normalizeYawDiff(angle: number, reference: number): number {
  let diff = angle - reference;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export function clampAimYaw(yaw: number, baseYaw: number): number {
  const diff = normalizeYawDiff(yaw, baseYaw);
  return baseYaw + Math.max(-MAX_AIM_OFFSET_RAD, Math.min(MAX_AIM_OFFSET_RAD, diff));
}

/**
 * Heading yaw where 0 = straight along -Z, + = right (+X), - = left (-X).
 */
export function computeHeadingToTarget(from: Vec2, to: Vec2): number {
  return Math.atan2(to.x - from.x, -(to.z - from.z));
}

export function createInitialGolfState(holeIndex = 0): GolfSimState {
  const safeIdx = ((holeIndex % GOLF_HOLES.length) + GOLF_HOLES.length) % GOLF_HOLES.length;
  const hole = GOLF_HOLES[safeIdx];
  const teeY = groundHeightAt(hole, hole.tee.x, hole.tee.z) + BALL_RADIUS;
  const baseYaw = computeHeadingToTarget(hole.tee, hole.cup);
  const dist = getDistanceToPinMeters(hole.tee, hole);
  const club = recommendClub('tee', dist);
  const ideal = estimateIdealPower(club, 'tee', dist);

  return {
    phase: 'aiming',
    holeIndex: safeIdx,
    ball: { x: hole.tee.x, y: teeY, z: hole.tee.z },
    vel: { x: 0, y: 0, z: 0 },
    lastSafeLie: { x: hole.tee.x, z: hole.tee.z },
    surface: 'tee',
    club,
    strokes: 0,
    aimYaw: baseYaw,
    baseAimYaw: baseYaw,
    meterPower: ideal,
    meterDir: 1,
    swingAnim: 0,
    followThroughTimer: 0,
    waterDropTimer: 0,
    cupDropProgress: 0,
    lipOutTimer: 0,
    rollDistance: 0,
    bounceCount: 0,
    lastEvent: 'none',
  };
}

export function selectClub(state: GolfSimState, clubId: GolfClubId): GolfSimState {
  if (state.phase !== 'aiming') return state;
  const hole = getHoleConfig(state.holeIndex);
  const dist = getDistanceToPinMeters(state.ball, hole);
  return {
    ...state,
    club: clubId,
    meterPower: estimateIdealPower(clubId, state.surface, dist),
  };
}

export function startSwingMeter(state: GolfSimState): GolfSimState {
  if (state.phase !== 'aiming') return state;
  return {
    ...state,
    phase: 'charging',
    meterPower: METER_MIN_POWER,
    meterDir: 1,
    swingAnim: 0,
    lastEvent: 'none',
  };
}

export function cancelSwingMeter(state: GolfSimState): GolfSimState {
  if (state.phase !== 'charging') return state;
  const hole = getHoleConfig(state.holeIndex);
  const dist = getDistanceToPinMeters(state.ball, hole);
  return {
    ...state,
    phase: 'aiming',
    meterPower: estimateIdealPower(state.club, state.surface, dist),
    meterDir: 1,
    lastEvent: 'none',
  };
}

export function lockSwingStrike(state: GolfSimState): GolfSimState {
  if (state.phase !== 'charging') return state;
  return {
    ...state,
    phase: 'swinging',
    meterPower: Math.max(METER_MIN_POWER, Math.min(1, state.meterPower)),
    swingAnim: 0,
    lastEvent: 'none',
  };
}

export function launchShot(
  state: GolfSimState,
  yaw: number,
  power: number,
  clubOverride?: GolfClubId
): GolfSimState {
  const clubId = clubOverride ?? state.club;
  const club = GOLF_CLUBS[clubId];
  const surf = SURFACE_CONFIG[state.surface];
  const clampedPower = Math.max(METER_MIN_POWER, Math.min(1, power));
  const rawSpeed = club.minSpeed + clampedPower * (club.maxSpeed - club.minSpeed);
  const launchSpeed = rawSpeed * surf.launchEfficiency;
  const loftRad = (club.loftDeg * Math.PI) / 180;

  const horizSpeed = launchSpeed * Math.cos(loftRad);
  const vertSpeed = launchSpeed * Math.sin(loftRad);
  const dirX = Math.sin(yaw);
  const dirZ = -Math.cos(yaw);

  const isAirborne = clubId !== 'putter' && vertSpeed > 0.4;
  const launchEvent: GolfSimEvent =
    clubId === 'iron' ? 'iron' : clubId === 'wedge' ? 'wedge' : 'putt';

  return {
    ...state,
    phase: isAirborne ? 'flight' : 'rolling',
    club: clubId,
    lastSafeLie: { x: state.ball.x, z: state.ball.z },
    vel: {
      x: dirX * horizSpeed,
      y: vertSpeed,
      z: dirZ * horizSpeed,
    },
    strokes: state.strokes + 1,
    aimYaw: yaw,
    meterPower: clampedPower,
    swingAnim: 1,
    followThroughTimer: 0.72,
    bounceCount: 0,
    lipOutTimer: 0,
    lastEvent: launchEvent,
  };
}

/**
 * Predicts a clean 3D dotted preview trajectory arc in world coordinates for the aiming ribbon.
 */
export function predictAimTrajectory(
  state: GolfSimState,
  powerOverride?: number,
  steps = 22
): Vec3[] {
  const hole = getHoleConfig(state.holeIndex);
  const club = GOLF_CLUBS[state.club];
  const surf = SURFACE_CONFIG[state.surface];
  const power = Math.max(METER_MIN_POWER, Math.min(1, powerOverride ?? state.meterPower));
  const speed = (club.minSpeed + power * (club.maxSpeed - club.minSpeed)) * surf.launchEfficiency;
  const loftRad = (club.loftDeg * Math.PI) / 180;

  const dirX = Math.sin(state.aimYaw);
  const dirZ = -Math.cos(state.aimYaw);
  const pts: Vec3[] = [];

  if (state.club === 'putter') {
    const previewDist = Math.min(14, 2.5 + power * 11.5);
    for (let i = 1; i <= steps; i += 1) {
      const f = i / steps;
      const px = state.ball.x + dirX * previewDist * f;
      const pz = state.ball.z + dirZ * previewDist * f;
      const py = groundHeightAt(hole, px, pz) + 0.12;
      pts.push({ x: px, y: py, z: pz });
    }
    return pts;
  }

  let px = state.ball.x;
  let py = state.ball.y;
  let pz = state.ball.z;
  let vx = dirX * speed * Math.cos(loftRad);
  let vy = speed * Math.sin(loftRad);
  let vz = dirZ * speed * Math.cos(loftRad);

  const simDt = 0.085;
  for (let i = 0; i < steps * 2; i += 1) {
    vy -= GRAVITY * simDt;
    px += vx * simDt;
    py += vy * simDt;
    pz += vz * simDt;
    const gY = groundHeightAt(hole, px, pz) + 0.14;
    if (py <= gY) {
      pts.push({ x: px, y: gY, z: pz });
      break;
    }
    if (i % 2 === 0 || pts.length < steps) {
      pts.push({ x: px, y: py, z: pz });
    }
    if (pts.length >= steps) break;
  }

  return pts;
}

/**
 * Advances the 3D coastal par-3 golf simulation by rawDt seconds (clamped <= 0.05s).
 * Pure function — never mutates input state.
 */
export function stepGolfSimulation(state: GolfSimState, rawDt: number): GolfSimState {
  const dt = Math.max(0, Math.min(rawDt, 0.05));
  const hole = getHoleConfig(state.holeIndex);
  const nextLipOut = Math.max(0, state.lipOutTimer - dt);
  const nextFollow = Math.max(0, state.followThroughTimer - dt);

  if (state.phase === 'aiming') {
    return {
      ...state,
      lipOutTimer: nextLipOut,
      followThroughTimer: nextFollow,
      lastEvent: 'none',
    };
  }

  if (state.phase === 'charging') {
    let nextPower = state.meterPower + state.meterDir * METER_SWEEP_SPEED * dt;
    let nextDir = state.meterDir;
    if (nextPower >= 1) {
      nextPower = 1 - (nextPower - 1);
      nextDir = -1;
    } else if (nextPower <= METER_MIN_POWER) {
      nextPower = METER_MIN_POWER + (METER_MIN_POWER - nextPower);
      nextDir = 1;
    }
    return {
      ...state,
      meterPower: Math.max(METER_MIN_POWER, Math.min(1, nextPower)),
      meterDir: nextDir,
      lipOutTimer: nextLipOut,
      followThroughTimer: nextFollow,
      lastEvent: 'none',
    };
  }

  if (state.phase === 'swinging') {
    const nextAnim = state.swingAnim + dt / SWING_DURATION;
    if (nextAnim >= 1) {
      return launchShot(state, state.aimYaw, state.meterPower);
    }
    return {
      ...state,
      swingAnim: nextAnim,
      lipOutTimer: nextLipOut,
      followThroughTimer: nextFollow,
      lastEvent: 'none',
    };
  }

  if (state.phase === 'water_drop') {
    const nextTimer = state.waterDropTimer - dt;
    if (nextTimer <= 0) {
      const dropX = state.lastSafeLie.x;
      const dropZ = state.lastSafeLie.z;
      const dropY = groundHeightAt(hole, dropX, dropZ) + BALL_RADIUS;
      const surf = sampleCourseSurface(hole, dropX, dropZ);
      const dist = getDistanceToPinMeters({ x: dropX, z: dropZ }, hole);
      const club = recommendClub(surf, dist);
      const baseYaw = computeHeadingToTarget({ x: dropX, z: dropZ }, hole.cup);
      return {
        ...state,
        phase: 'aiming',
        ball: { x: dropX, y: dropY, z: dropZ },
        vel: { x: 0, y: 0, z: 0 },
        surface: surf,
        club,
        aimYaw: baseYaw,
        baseAimYaw: baseYaw,
        meterPower: estimateIdealPower(club, surf, dist),
        meterDir: 1,
        waterDropTimer: 0,
        lastEvent: 'none',
      };
    }
    return {
      ...state,
      waterDropTimer: nextTimer,
      followThroughTimer: nextFollow,
      lastEvent: 'none',
    };
  }

  if (state.phase === 'sunk') {
    const cupGroundY = groundHeightAt(hole, hole.cup.x, hole.cup.z);
    const nextDrop = Math.min(1, state.cupDropProgress + dt * 2.8);
    const lerp = Math.min(1, dt * 12);
    return {
      ...state,
      ball: {
        x: state.ball.x + (hole.cup.x - state.ball.x) * lerp,
        y: cupGroundY + BALL_RADIUS - nextDrop * 0.24,
        z: state.ball.z + (hole.cup.z - state.ball.z) * lerp,
      },
      vel: { x: 0, y: 0, z: 0 },
      cupDropProgress: nextDrop,
      lipOutTimer: nextLipOut,
      followThroughTimer: nextFollow,
      lastEvent: 'none',
    };
  }

  // --- FLIGHT PHASE (3D Lofted Iron / Wedge Ballistics + Coastal Wind + Bounce) ---
  if (state.phase === 'flight') {
    let vx = state.vel.x + hole.wind.x * dt;
    let vy = state.vel.y - GRAVITY * dt;
    let vz = state.vel.z + hole.wind.z * dt;

    // Gentle aerodynamic drag
    const airDrag = Math.exp(-0.08 * dt);
    vx *= airDrag;
    vz *= airDrag;

    let bx = state.ball.x + vx * dt;
    let by = state.ball.y + vy * dt;
    let bz = state.ball.z + vz * dt;

    // Soft outer course boundary clamp (never bounce like billiard walls)
    bx = Math.max(-52, Math.min(52, bx));
    bz = Math.max(-68, Math.min(56, bz));

    const groundY = groundHeightAt(hole, bx, bz);
    const surf = sampleCourseSurface(hole, bx, bz);

    // Water splash check
    if (surf === 'water' && by <= WATER_LEVEL + BALL_RADIUS) {
      return {
        ...state,
        phase: 'water_drop',
        ball: { x: bx, y: WATER_LEVEL, z: bz },
        vel: { x: 0, y: 0, z: 0 },
        surface: 'water',
        strokes: state.strokes + 1, // 1-stroke water penalty
        waterDropTimer: 1.05,
        followThroughTimer: nextFollow,
        lastEvent: 'water',
      };
    }

    // Ground impact & realistic surface-dependent bounce / sand plug
    if (by <= groundY + BALL_RADIUS && vy < 0) {
      by = groundY + BALL_RADIUS;
      const club = GOLF_CLUBS[state.club];
      const surfCfg = SURFACE_CONFIG[surf];
      const bounceY = Math.abs(vy) * club.bounceRestitution * surfCfg.bounceDamp;
      const nextBounces = state.bounceCount + 1;

      if (surf === 'bunker' || bounceY < 1.35 || nextBounces >= 3) {
        // Transition smoothly from flight into ground roll (or plug in sand bunker)
        const horizScale = surf === 'bunker' ? 0.28 : surf === 'rough' ? 0.52 : 0.72;
        return {
          ...state,
          phase: 'rolling',
          ball: { x: bx, y: by, z: bz },
          vel: { x: vx * horizScale, y: 0, z: vz * horizScale },
          surface: surf,
          bounceCount: nextBounces,
          followThroughTimer: nextFollow,
          lastEvent: surf === 'bunker' ? 'sand' : surf === 'rough' ? 'rough' : 'bounce',
        };
      }

      // Crisp upward bounce on fairway or green
      return {
        ...state,
        ball: { x: bx, y: by, z: bz },
        vel: { x: vx * 0.76, y: bounceY, z: vz * 0.76 },
        surface: surf,
        bounceCount: nextBounces,
        followThroughTimer: nextFollow,
        lastEvent: 'bounce',
      };
    }

    return {
      ...state,
      ball: { x: bx, y: by, z: bz },
      vel: { x: vx, y: vy, z: vz },
      surface: surf,
      followThroughTimer: nextFollow,
      lastEvent: 'none',
    };
  }

  // --- ROLLING PHASE (Multi-Surface Ground Friction, Slope Break, Bunkers & Cup) ---
  let vx = state.vel.x;
  let vz = state.vel.z;
  let bx = state.ball.x;
  let bz = state.ball.z;
  let event: GolfSimEvent = 'none';
  let lipOutTimer = nextLipOut;

  const currSurf = sampleCourseSurface(hole, bx, bz);
  const surfCfg = SURFACE_CONFIG[currSurf];

  // Subtle green slope + terrain gradient influence
  if (currSurf === 'green') {
    vx += hole.greenSlope.x * dt;
    vz += hole.greenSlope.z * dt;
  } else {
    // Gentle terrain slope roll on fairways/dunes
    const eps = 0.6;
    const dhdx = (groundHeightAt(hole, bx + eps, bz) - groundHeightAt(hole, bx - eps, bz)) / (2 * eps);
    const dhdz = (groundHeightAt(hole, bx, bz + eps) - groundHeightAt(hole, bx, bz - eps)) / (2 * eps);
    vx -= dhdx * 3.8 * surfCfg.slopeScale * dt;
    vz -= dhdz * 3.8 * surfCfg.slopeScale * dt;
  }

  const drag = Math.exp(-surfCfg.expDrag * dt);
  vx *= drag;
  vz *= drag;

  const spdAfterDrag = Math.hypot(vx, vz);
  if (spdAfterDrag > 0.0001) {
    const reduced = Math.max(0, spdAfterDrag - surfCfg.linearDecel * dt);
    const ratio = reduced / spdAfterDrag;
    vx *= ratio;
    vz *= ratio;
  }

  const prevX = bx;
  const prevZ = bz;
  bx += vx * dt;
  bz += vz * dt;

  // Soft outer perimeter deceleration (zero billiard wall bounce!)
  if (bx < -50 || bx > 50) {
    bx = Math.max(-50, Math.min(50, bx));
    vx = 0;
    vz *= 0.25;
  }
  if (bz > 52) {
    bz = 52;
    vz = 0;
    vx *= 0.25;
  }

  const stepDist = Math.hypot(bx - prevX, bz - prevZ);
  const nextSurf = sampleCourseSurface(hole, bx, bz);

  if (nextSurf === 'water') {
    return {
      ...state,
      phase: 'water_drop',
      ball: { x: bx, y: WATER_LEVEL, z: bz },
      vel: { x: 0, y: 0, z: 0 },
      surface: 'water',
      strokes: state.strokes + 1,
      waterDropTimer: 1.05,
      followThroughTimer: nextFollow,
      lastEvent: 'water',
    };
  }

  if (nextSurf !== state.surface) {
    if (nextSurf === 'bunker') event = 'sand';
    else if (nextSurf === 'rough') event = 'rough';
  }

  const by = groundHeightAt(hole, bx, bz) + BALL_RADIUS;

  // Cup gravity funnel, clean capture, and realistic speed-sensitive lip-out
  const dxCup = hole.cup.x - bx;
  const dzCup = hole.cup.z - bz;
  const distCup = Math.hypot(dxCup, dzCup);
  const currSpd = Math.hypot(vx, vz);

  if (distCup < CUP_RADIUS + 0.25) {
    if (distCup > 0.001) {
      const pull = 8.5 * (1 - distCup / (CUP_RADIUS + 0.25));
      vx += (dxCup / distCup) * pull * dt;
      vz += (dzCup / distCup) * pull * dt;
    }
    if (distCup < CUP_RADIUS * 0.92) {
      if (currSpd <= MAX_CAPTURE_SPEED) {
        return {
          ...state,
          phase: 'sunk',
          ball: { x: bx, y: by, z: bz },
          vel: { x: 0, y: 0, z: 0 },
          surface: 'green',
          cupDropProgress: 0.06,
          lipOutTimer: 0,
          followThroughTimer: nextFollow,
          rollDistance: state.rollDistance + stepDist,
          lastEvent: 'sunk',
        };
      } else if (lipOutTimer <= 0) {
        const tx = -dzCup / Math.max(0.05, distCup);
        const tz = dxCup / Math.max(0.05, distCup);
        vx = vx * 0.56 + tx * 2.4;
        vz = vz * 0.56 + tz * 2.4;
        lipOutTimer = 0.45;
        event = 'lipout';
      }
    }
  }

  const finalSpd = Math.hypot(vx, vz);
  if (finalSpd < STOP_SPEED && stepDist < 0.04) {
    const distToPin = getDistanceToPinMeters({ x: bx, z: bz }, hole);
    const nextClub = recommendClub(nextSurf, distToPin);
    const nextBaseYaw = computeHeadingToTarget({ x: bx, z: bz }, hole.cup);
    return {
      ...state,
      phase: 'aiming',
      ball: { x: bx, y: by, z: bz },
      vel: { x: 0, y: 0, z: 0 },
      surface: nextSurf,
      club: nextClub,
      aimYaw: nextBaseYaw,
      baseAimYaw: nextBaseYaw,
      meterPower: estimateIdealPower(nextClub, nextSurf, distToPin),
      meterDir: 1,
      lipOutTimer,
      followThroughTimer: nextFollow,
      rollDistance: state.rollDistance + stepDist,
      lastEvent: event,
    };
  }

  return {
    ...state,
    ball: { x: bx, y: by, z: bz },
    vel: { x: vx, y: 0, z: vz },
    surface: nextSurf,
    lipOutTimer,
    followThroughTimer: nextFollow,
    rollDistance: state.rollDistance + stepDist,
    lastEvent: event,
  };
}

export function getParCallout(strokes: number, par = 3): string {
  if (strokes <= 1) return 'Hole in One!';
  if (strokes === par - 1) return 'Birdie!';
  if (strokes === par) return 'Par';
  if (strokes === par + 1) return 'Bogey';
  return `Sunk in ${strokes}`;
}

export function updateBestScores(
  current: GolfBestScores,
  holeId: string,
  strokes: number
): { next: GolfBestScores; isNewHoleBest: boolean; isNewOverallBest: boolean } {
  if (!Number.isFinite(strokes) || strokes < 1) {
    return { next: current, isNewHoleBest: false, isNewOverallBest: false };
  }
  const prevHole = current.byHole[holeId];
  const isNewHoleBest = prevHole === undefined || strokes < prevHole;
  const isNewOverallBest = current.overallBest === null || strokes < current.overallBest;

  return {
    next: {
      overallBest: isNewOverallBest ? strokes : current.overallBest,
      byHole: {
        ...current.byHole,
        [holeId]: isNewHoleBest ? strokes : prevHole,
      },
    },
    isNewHoleBest,
    isNewOverallBest,
  };
}

export function loadBestScoresFromStorage(storage: Pick<Storage, 'getItem'> | null): GolfBestScores {
  if (!storage) return { overallBest: null, byHole: {} };
  try {
    const raw = storage.getItem(GOLF_STORAGE_KEY);
    if (!raw) return { overallBest: null, byHole: {} };
    const parsed = JSON.parse(raw) as Partial<GolfBestScores>;
    const overallBest =
      typeof parsed.overallBest === 'number' && parsed.overallBest >= 1
        ? parsed.overallBest
        : null;
    const byHole: Record<string, number> = {};
    if (parsed.byHole && typeof parsed.byHole === 'object') {
      for (const [k, v] of Object.entries(parsed.byHole)) {
        if (typeof v === 'number' && v >= 1) byHole[k] = v;
      }
    }
    return { overallBest, byHole };
  } catch {
    return { overallBest: null, byHole: {} };
  }
}

export function saveBestScoresToStorage(
  storage: Pick<Storage, 'setItem'> | null,
  scores: GolfBestScores
): void {
  if (!storage) return;
  try {
    storage.setItem(GOLF_STORAGE_KEY, JSON.stringify(scores));
  } catch {
    // Gracefully ignore storage quota/privacy errors
  }
}
