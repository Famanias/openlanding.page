// Shared 3D world-space camera projection, Catmull-Rom elevated railway spline,
// and articulated multi-carriage train traffic simulation.

import { clamp, lerp } from './palette';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
  depth: number;
  scale: number;
  visible: boolean;
}

export interface CameraConfig {
  x: number;
  y: number;
  z: number;
  focal: number;
  cx: number;
  cy: number;
}

export const BASE_CAMERA: CameraConfig = {
  x: 0,
  y: 17.4,
  z: -36,
  focal: 1050,
  cx: 960,
  cy: 468,
};

export function createParallaxCamera(pointerX: number, pointerY: number): CameraConfig {
  const px = clamp(pointerX, -1, 1);
  const py = clamp(pointerY, -1, 1);
  return {
    x: BASE_CAMERA.x + px * 1.35,
    y: BASE_CAMERA.y - py * 0.55,
    z: BASE_CAMERA.z,
    focal: BASE_CAMERA.focal,
    cx: BASE_CAMERA.cx - px * 6,
    cy: BASE_CAMERA.cy - py * 4,
  };
}

/** Projects a 3D world-space point into canonical 1920x1080 screen space. */
export function projectPoint(p: Vec3, cam: CameraConfig = BASE_CAMERA): ProjectedPoint {
  const dz = p.z - cam.z;
  if (dz <= 1.0) {
    return { x: cam.cx, y: cam.cy, depth: dz, scale: 0, visible: false };
  }
  const scale = cam.focal / dz;
  return {
    x: cam.cx + (p.x - cam.x) * scale,
    y: cam.cy + (cam.y - p.y) * scale,
    depth: dz,
    scale,
    visible: true,
  };
}

export function v3Add(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function v3Sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

export function v3Scale(a: Vec3, s: number): Vec3 {
  return { x: a.x * s, y: a.y * s, z: a.z * s };
}

export function v3Len(a: Vec3): number {
  return Math.hypot(a.x, a.y, a.z);
}

export function v3Norm(a: Vec3): Vec3 {
  const len = v3Len(a);
  if (len < 1e-8) return { x: 0, y: 0, z: 1 };
  return { x: a.x / len, y: a.y / len, z: a.z / len };
}

export function v3Cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

export function v3Dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export interface SplineFrame {
  /** World-space position along the centerline */
  pos: Vec3;
  /** Unit forward tangent (pointing from foreground toward distant city) */
  tangent: Vec3;
  /** Unit right lateral vector (horizontal perpendicular to tangent) */
  right: Vec3;
  /** Unit vertical up vector */
  up: Vec3;
  /** Arc-length distance from spline start */
  distance: number;
  /** Normalized progress 0..1 */
  t: number;
}

/**
 * 3D Catmull-Rom spline with high-resolution uniform arc-length parameterization.
 * Shared by railway girders, parallel rails, sleepers, piers, signals, and every articulated train carriage.
 */
export class TrackSpline {
  readonly controlPoints: Vec3[];
  readonly totalLength: number;
  private readonly samples: Vec3[];
  private readonly cumLengths: number[];
  private readonly sampleCount: number;

  constructor(controlPoints: Vec3[], sampleCount = 720) {
    this.controlPoints = controlPoints;
    this.sampleCount = sampleCount;
    this.samples = [];
    this.cumLengths = [];

    let acc = 0;
    for (let i = 0; i <= sampleCount; i++) {
      const u = i / sampleCount;
      const pt = this.evalRaw(u);
      if (i > 0) {
        acc += v3Len(v3Sub(pt, this.samples[i - 1]));
      }
      this.samples.push(pt);
      this.cumLengths.push(acc);
    }
    this.totalLength = acc;
  }

  /** Centripetal/uniform Catmull-Rom evaluation on raw parameter u in [0, 1] */
  evalRaw(u: number): Vec3 {
    const pts = this.controlPoints;
    const n = pts.length - 1;
    const scaled = clamp(u, 0, 1) * n;
    const seg = Math.min(Math.floor(scaled), n - 1);
    const t = scaled - seg;

    const p0 = pts[Math.max(0, seg - 1)];
    const p1 = pts[seg];
    const p2 = pts[Math.min(n, seg + 1)];
    const p3 = pts[Math.min(n, seg + 2)];

    const t2 = t * t;
    const t3 = t2 * t;

    const catmull = (a: number, b: number, c: number, d: number) =>
      0.5 *
      (2 * b +
        (-a + c) * t +
        (2 * a - 5 * b + 4 * c - d) * t2 +
        (-a + 3 * b - 3 * c + d) * t3);

    return {
      x: catmull(p0.x, p1.x, p2.x, p3.x),
      y: catmull(p0.y, p1.y, p2.y, p3.y),
      z: catmull(p0.z, p1.z, p2.z, p3.z),
    };
  }

  /** Position at exact world-space arc length s in [0, totalLength] */
  getPointAtDistance(distance: number): Vec3 {
    const s = clamp(distance, 0, this.totalLength);
    // Binary search cumulative lengths
    let lo = 0;
    let hi = this.sampleCount;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (this.cumLengths[mid] <= s) lo = mid;
      else hi = mid;
    }
    const l0 = this.cumLengths[lo];
    const l1 = this.cumLengths[hi];
    const frac = l1 > l0 ? (s - l0) / (l1 - l0) : 0;
    const a = this.samples[lo];
    const b = this.samples[hi];
    return {
      x: lerp(a.x, b.x, frac),
      y: lerp(a.y, b.y, frac),
      z: lerp(a.z, b.z, frac),
    };
  }

  /** Local orthonormal frame (pos, tangent, right, up) at arc-length distance */
  getFrameAtDistance(distance: number): SplineFrame {
    const s = clamp(distance, 0, this.totalLength);
    const eps = Math.min(0.45, this.totalLength * 0.002);
    const pA = this.getPointAtDistance(Math.max(0, s - eps));
    const pB = this.getPointAtDistance(Math.min(this.totalLength, s + eps));
    const pos = this.getPointAtDistance(s);
    const tangent = v3Norm(v3Sub(pB, pA));
    const worldUp: Vec3 = { x: 0, y: 1, z: 0 };
    // Right = worldUp x tangent gives +X when tangent is +Z
    const right = v3Norm(v3Cross(worldUp, tangent));
    const up = v3Norm(v3Cross(tangent, right));
    return {
      pos,
      tangent,
      right,
      up,
      distance: s,
      t: this.totalLength > 0 ? s / this.totalLength : 0,
    };
  }

  /** Offset point for a specific lateral lane and vertical height above viaduct deck */
  getOffsetFrame(distance: number, lateralOffset: number, heightOffset = 0): SplineFrame {
    const f = this.getFrameAtDistance(distance);
    const pos = v3Add(
      v3Add(f.pos, v3Scale(f.right, lateralOffset)),
      v3Scale(f.up, heightOffset)
    );
    return { ...f, pos };
  }
}

/**
 * Calibrated 3D control points for the iconic sweeping S-curve elevated viaduct:
 * - Enters below lower-left foreground (x ~ -11, z ~ -16)
 * - Rises diagonally across the foreground toward center-right
 * - Curves smoothly around the foreground-right apex (x ~ +22.8, z ~ +38)
 * - Sweeps back across the midground to the center-left apex (x ~ -3.2, z ~ +176)
 * - Curves gracefully right across the misty canyon viaduct piers behind the right-side tower (x ~ +310, z ~ +375)
 */
export const RAILWAY_CONTROL_POINTS: Vec3[] = [
  { x: -11.5, y: 0, z: -20 },
  { x: -7.2, y: 0, z: -11 },
  { x: -2.2, y: 0, z: -2 },
  { x: 5.8, y: 0, z: 11 },
  { x: 16.5, y: 0, z: 25 },
  { x: 23.2, y: 0, z: 42 },
  { x: 21.8, y: 0, z: 66 },
  { x: 12.2, y: 0, z: 102 },
  { x: 0.4, y: 0, z: 142 },
  { x: -3.2, y: 0, z: 178 },
  { x: 8.5, y: 0, z: 218 },
  { x: 42.0, y: 0, z: 256 },
  { x: 102.0, y: 0, z: 294 },
  { x: 185.0, y: 0, z: 326 },
  { x: 295.0, y: 0, z: 356 },
];

export const RAILWAY_SPEC = {
  /** Total viaduct deck width in world units */
  deckWidth: 7.4,
  /** Deck box-girder thickness */
  deckHeight: 1.55,
  /** Centerline lateral offsets for Track 0 (left/inner) and Track 1 (right/outer) */
  trackOffsets: [-1.72, 1.72] as const,
  /** Rail gauge per track */
  railGauge: 1.12,
  /** Guardrail height */
  parapetHeight: 0.62,
  /** Pier bottom elevation */
  groundY: -62,
} as const;

export function createMainRailwaySpline(): TrackSpline {
  return new TrackSpline(RAILWAY_CONTROL_POINTS, 760);
}

// ---------- Train Formations & Articulated Traffic Simulation ----------

export type TrainVariant = 'shinkansen-express' | 'industrial-commuter' | 'heavy-freight-liner';

export interface TrainDefinition {
  id: string;
  variant: TrainVariant;
  /** Track index: 0 = left/inner track, 1 = right/outer track */
  trackIndex: 0 | 1;
  /** Direction: +1 = receding from foreground into city; -1 = approaching from city toward foreground */
  direction: 1 | -1;
  /** Number of articulated carriages */
  carriageCount: number;
  /** Length of each carriage in world units */
  carriageLength: number;
  /** Flexible bellows gap between carriages */
  couplerGap: number;
  /** Width of carriage */
  width: number;
  /** Height of carriage */
  height: number;
  /** Target cruise speed in world units / second */
  cruiseSpeed: number;
  /** Initial head arc-length position along spline */
  initialDistance: number;
  /** Primary livery accent */
  accentColor: string;
}

export interface CarriageState {
  index: number;
  isLead: boolean;
  isTail: boolean;
  /** Center arc-length along spline */
  centerDist: number;
  /** Front bogie arc-length */
  frontDist: number;
  /** Rear bogie arc-length */
  rearDist: number;
  /** Front bogie 3D frame on the assigned track */
  frontFrame: SplineFrame;
  /** Rear bogie 3D frame on the assigned track */
  rearFrame: SplineFrame;
  /** Center 3D frame on the assigned track */
  centerFrame: SplineFrame;
  /** True carriage body orientation vector (from rear bogie to front bogie) */
  bodyForward: Vec3;
  /** True lateral right vector perpendicular to bodyForward */
  bodyRight: Vec3;
  /** Width & height */
  width: number;
  height: number;
  length: number;
  /** True if within visible spline domain */
  visible: boolean;
}

export interface TrainInstance {
  def: TrainDefinition;
  /** Current lead-nose arc-length distance (can extend past [0, totalLength] for smooth entry/exit) */
  headDistance: number;
  /** Current actual speed (modulated smoothly for safe headway) */
  currentSpeed: number;
  /** Total physical length of formation */
  totalTrainLength: number;
}

export const DEFAULT_TRAIN_DEFINITIONS: TrainDefinition[] = [
  // Track 1 (Outer/Right lane): approaching toward the foreground (matches reference foreground-right train)
  {
    id: 'express-alpha',
    variant: 'shinkansen-express',
    trackIndex: 1,
    direction: -1,
    carriageCount: 5,
    carriageLength: 10.8,
    couplerGap: 1.15,
    width: 2.38,
    height: 2.45,
    cruiseSpeed: 29,
    initialDistance: 56,
    accentColor: '#DF7A3E',
  },
  // Track 1 (Outer/Right lane): second train well behind alpha on same track
  {
    id: 'commuter-gamma',
    variant: 'industrial-commuter',
    trackIndex: 1,
    direction: -1,
    carriageCount: 4,
    carriageLength: 11.4,
    couplerGap: 1.2,
    width: 2.34,
    height: 2.52,
    cruiseSpeed: 27,
    initialDistance: 365,
    accentColor: '#CB592B',
  },
  // Track 0 (Inner/Left lane): receding from foreground into the distant city (matches reference passing train)
  {
    id: 'express-beta',
    variant: 'shinkansen-express',
    trackIndex: 0,
    direction: 1,
    carriageCount: 5,
    carriageLength: 10.6,
    couplerGap: 1.15,
    width: 2.36,
    height: 2.42,
    cruiseSpeed: 31,
    initialDistance: 108,
    accentColor: '#E38748',
  },
  // Track 0 (Inner/Left lane): heavy armored freight-passenger liner cruising the upper curve
  {
    id: 'liner-delta',
    variant: 'heavy-freight-liner',
    trackIndex: 0,
    direction: 1,
    carriageCount: 4,
    carriageLength: 12.2,
    couplerGap: 1.35,
    width: 2.46,
    height: 2.68,
    cruiseSpeed: 25,
    initialDistance: 278,
    accentColor: '#B84B24',
  },
];

const ENTRY_MARGIN = 75;
const SAFE_HEADWAY = 95;

export class TrainTrafficEngine {
  readonly spline: TrackSpline;
  readonly trains: TrainInstance[];
  readonly loopSpan: number;

  constructor(spline: TrackSpline, definitions: TrainDefinition[] = DEFAULT_TRAIN_DEFINITIONS) {
    this.spline = spline;
    this.loopSpan = spline.totalLength + ENTRY_MARGIN * 2;
    this.trains = definitions.map((def) => {
      const totalTrainLength =
        def.carriageCount * def.carriageLength + (def.carriageCount - 1) * def.couplerGap;
      return {
        def,
        headDistance: def.initialDistance,
        currentSpeed: def.cruiseSpeed,
        totalTrainLength,
      };
    });
  }

  /** Advance simulation by delta-time dt (seconds) with safe headway spacing */
  step(dt: number, speedMultiplier = 1): void {
    const safeDt = clamp(dt, 0, 0.1) * speedMultiplier;
    if (safeDt <= 0) return;

    const minPos = -ENTRY_MARGIN;
    const maxPos = this.spline.totalLength + ENTRY_MARGIN;

    // 1. Compute target speed with collision-avoidance headway on shared tracks
    for (const train of this.trains) {
      let targetSpeed = train.def.cruiseSpeed;

      for (const other of this.trains) {
        if (other === train || other.def.trackIndex !== train.def.trackIndex) continue;
        // Compute forward gap in the direction of travel (circular along loopSpan)
        let rawGap: number;
        if (train.def.direction === 1) {
          rawGap = other.headDistance - other.totalTrainLength - train.headDistance;
        } else {
          rawGap = train.headDistance - (other.headDistance + other.totalTrainLength);
        }
        // Wrap gap into [0, loopSpan)
        const wrappedGap = ((rawGap % this.loopSpan) + this.loopSpan) % this.loopSpan;
        if (wrappedGap < SAFE_HEADWAY) {
          const factor = clamp((wrappedGap - 28) / (SAFE_HEADWAY - 28), 0.15, 1);
          targetSpeed = Math.min(targetSpeed, other.def.cruiseSpeed * factor);
        }
      }

      // Smooth acceleration/deceleration
      const accel = 1 - Math.exp(-3.5 * safeDt);
      train.currentSpeed = lerp(train.currentSpeed, targetSpeed, accel);
    }

    // 2. Integrate head positions and wrap cleanly outside visible bounds
    for (const train of this.trains) {
      train.headDistance += train.def.direction * train.currentSpeed * safeDt;

      if (train.def.direction === 1 && train.headDistance - train.totalTrainLength > maxPos) {
        train.headDistance = minPos;
      } else if (train.def.direction === -1 && train.headDistance + train.totalTrainLength < minPos) {
        train.headDistance = maxPos;
      }
    }
  }

  /**
   * Computes individual articulated carriage poses along the spline.
   * Each carriage independently samples its front bogie, rear bogie, and center on the 3D spline
   * so the formation bends smoothly and accurately around every curve.
   */
  getCarriages(train: TrainInstance): CarriageState[] {
    const { def } = train;
    const lateral = RAILWAY_SPEC.trackOffsets[def.trackIndex];
    const dir = def.direction;
    const result: CarriageState[] = [];

    for (let i = 0; i < def.carriageCount; i++) {
      // Distance from lead nose to the front of carriage i
      const offsetFromLead = i * (def.carriageLength + def.couplerGap);
      const frontEdge = train.headDistance - dir * offsetFromLead;
      const rearEdge = frontEdge - dir * def.carriageLength;
      const centerDist = (frontEdge + rearEdge) * 0.5;

      // Bogie placement inset 18% from each carriage end for realistic articulation
      const bogieInset = def.carriageLength * 0.18;
      const frontDist = frontEdge - dir * bogieInset;
      const rearDist = rearEdge + dir * bogieInset;

      const visible =
        Math.max(frontEdge, rearEdge) > 0.5 &&
        Math.min(frontEdge, rearEdge) < this.spline.totalLength - 0.5;

      const frontFrame = this.spline.getOffsetFrame(
        clamp(frontDist, 0, this.spline.totalLength),
        lateral,
        0.22
      );
      const rearFrame = this.spline.getOffsetFrame(
        clamp(rearDist, 0, this.spline.totalLength),
        lateral,
        0.22
      );
      const centerFrame = this.spline.getOffsetFrame(
        clamp(centerDist, 0, this.spline.totalLength),
        lateral,
        0.22
      );

      // True body vector points from rear bogie toward front bogie
      const bodyForward = v3Norm(v3Sub(frontFrame.pos, rearFrame.pos));
      const worldUp: Vec3 = { x: 0, y: 1, z: 0 };
      const bodyRight = v3Norm(v3Cross(worldUp, bodyForward));

      result.push({
        index: i,
        isLead: i === 0,
        isTail: i === def.carriageCount - 1,
        centerDist,
        frontDist,
        rearDist,
        frontFrame,
        rearFrame,
        centerFrame,
        bodyForward,
        bodyRight,
        width: def.width,
        height: def.height,
        length: def.carriageLength,
        visible,
      });
    }

    return result;
  }

  /**
   * Returns proximity factor (0..1) of the nearest train to a given track & arc-length signal post,
   * used to pulse railway signals realistically as trains approach.
   */
  getSignalProximity(trackIndex: 0 | 1, signalDistance: number, range = 55): number {
    let maxProx = 0;
    for (const train of this.trains) {
      if (train.def.trackIndex !== trackIndex) continue;
      const d = Math.abs(train.headDistance - signalDistance);
      if (d < range) {
        maxProx = Math.max(maxProx, 1 - d / range);
      }
    }
    return maxProx;
  }
}

export interface PierPlacement {
  distance: number;
  style: 'truss-tower' | 'concrete-portal';
  pos: Vec3;
  right: Vec3;
  tangent: Vec3;
}

/** Deterministic viaduct pier placements matching the reference architecture */
export function generatePierPlacements(spline: TrackSpline): PierPlacement[] {
  const distances = [26, 62, 102, 146, 188, 224, 256, 286, 316, 348, 382, 418, 456, 496, 538];
  const piers: PierPlacement[] = [];
  for (const d of distances) {
    if (d >= spline.totalLength - 8) continue;
    const f = spline.getFrameAtDistance(d);
    // Closer foreground/midground curves use heavy steel X-braced lattice truss towers;
    // the far-right canyon straightaway uses rhythmic tall concrete/steel portal piers.
    const style: PierPlacement['style'] = d < 245 ? 'truss-tower' : 'concrete-portal';
    piers.push({
      distance: d,
      style,
      pos: f.pos,
      right: f.right,
      tangent: f.tangent,
    });
  }
  return piers;
}
