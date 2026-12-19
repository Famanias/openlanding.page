export const LOGICAL_WIDTH = 1600;
export const LOGICAL_HEIGHT = 900;

export type DepthLayer = 'background' | 'midground' | 'foreground';

export type CyanotypeTone = 'ivory' | 'paleCyan' | 'dustyBlue' | 'ghostBlue';

export interface MotionProfile {
  /** Peak elastic bending angle (radians) near stem tip */
  swayAmplitude: number;
  /** Primary integer oscillation cycles per 16-second loop */
  cycles: number;
  /** Secondary harmonic integer cycles per 16-second loop */
  secondaryCycles: number;
  /** Secondary harmonic blend amplitude ratio */
  secondaryRatio: number;
  /** Base phase offset in radians */
  phase: number;
  /** Cantilever stiffness exponent along stem (higher = stiffer base) */
  flexibility: number;
  /** Phase propagation lag from root (s=0) to tip (s=1) */
  waveLag: number;
  /** Independent secondary flutter angle (radians) for leaves/pinnae */
  leafFlutterAmp: number;
  /** Integer cycles per 16s loop for leaf flutter */
  leafFlutterCycles: number;
  /** Subtle foreshortening twist factor (0..0.18) */
  leafTwistAmp: number;
}

export interface SpineConfig {
  rootX: number;
  rootY: number;
  cp1X: number;
  cp1Y: number;
  cp2X: number;
  cp2Y: number;
  tipX: number;
  tipY: number;
  baseWidth: number;
  tipWidth: number;
}

export interface SpineSample {
  x: number;
  y: number;
  angle: number;
  s: number;
}

export interface BaseSpecimen {
  id: string;
  depth: DepthLayer;
  tone: CyanotypeTone;
  opacity: number;
  haloStrength: number;
  seed: number;
  spine: SpineConfig;
  motion: MotionProfile;
}

export interface FernSpecimen extends BaseSpecimen {
  family: 'fern';
  pinnaePairs: number;
  maxHalfWidth: number;
  startS: number;
  endS: number;
  /** Controls frond silhouette fullness (lower = broader belly) */
  taperPower: number;
  /** Angle offset of pinnae relative to rachis tangent */
  pinnaSweepAngle: number;
  /** Whether pinnae have deeply cut sub-lobes (pinnules) */
  lobeDepth: number;
  /** Optional asymmetry scale on left vs right side of frond */
  leftScale?: number;
  rightScale?: number;
}

export interface EucalyptusLeafOverride {
  s: number;
  side: -1 | 1;
  sizeX: number;
  sizeY: number;
  angleOffset: number;
  petioleLen: number;
  opacityScale?: number;
  shape?: 'round' | 'oval' | 'teardrop' | 'lanceolate';
}

export interface EucalyptusSpecimen extends BaseSpecimen {
  family: 'eucalyptus';
  leafShape: 'round' | 'oval' | 'teardrop' | 'lanceolate';
  leafCount: number;
  startS: number;
  endS: number;
  leafSizeMin: number;
  leafSizeMax: number;
  paired: boolean;
  /** Interior translucency (0 = solid ivory, 1 = very translucent core) */
  translucency: number;
  veinStrength: number;
  terminalLeaf?: boolean;
  leavesOverride?: EucalyptusLeafOverride[];
  subBranches?: Array<{
    attachS: number;
    angleOffset: number;
    length: number;
    curve: number;
    leafCount: number;
    leafScale: number;
  }>;
}

export interface UmbelSpecimen extends BaseSpecimen {
  family: 'umbel';
  radiusX: number;
  radiusY: number;
  rayCount: number;
  umbelletCount: number;
  floretScale: number;
  /** Fine feathery carrot-like lace foliage on lower stem */
  basalFoliage: Array<{
    s: number;
    side: -1 | 1;
    length: number;
    angleOffset: number;
  }>;
}

export type WildflowerHeadStyle = 'daisy' | 'sideDaisy' | 'thistle' | 'starCluster' | 'bud';

export interface WildflowerSpecimen extends BaseSpecimen {
  family: 'wildflower';
  headStyle: WildflowerHeadStyle;
  headRadius: number;
  petalCount: number;
  petalAspect: number;
  headTilt: number;
  secondaryHeads?: Array<{
    attachS: number;
    branchLen: number;
    branchAngle: number;
    headStyle: WildflowerHeadStyle;
    headRadius: number;
    petalCount: number;
  }>;
  stemLeaves?: Array<{
    s: number;
    side: -1 | 1;
    length: number;
    width: number;
  }>;
}

export type GrassStyle = 'oat' | 'wheat' | 'wisp' | 'plume';

export interface GrassSpecimen extends BaseSpecimen {
  family: 'grass';
  style: GrassStyle;
  panicleStartS: number;
  spikeletCount: number;
  spikeletLength: number;
  bladeCount: number;
  bladeLength: number;
}

export type SprigStyle = 'babysBreath' | 'elderflower' | 'foregroundOak' | 'spikeletArc';

export interface SprigSpecimen extends BaseSpecimen {
  family: 'sprig';
  style: SprigStyle;
  branchCount: number;
  blossomScale: number;
  spreadAngle: number;
}

export type BotanicalSpecimen =
  | FernSpecimen
  | EucalyptusSpecimen
  | UmbelSpecimen
  | WildflowerSpecimen
  | GrassSpecimen
  | SprigSpecimen;

export interface ViewportTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
  viewportWidth: number;
  viewportHeight: number;
}
