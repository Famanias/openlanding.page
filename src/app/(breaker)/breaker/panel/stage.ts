export type PanelPhase = "closed" | "opening" | "tracing" | "patching" | "restored";

export interface PanelFrame {
  /** 0..1 overall track progress */
  progress: number;
  /** 0..112 degrees, left-hinged 3D door swing */
  doorAngle: number;
  /** 0..1 door reveal opacity/shadow relief */
  doorOpen: number;
  /** 0..1 orange diagnostic fault pulse travelling down CKT-03 busbar */
  faultTrace: number;
  /** 0..1 copper patch cartridge sliding into bay + diff locking in */
  patchSeat: number;
  /** 0..42 verified test count */
  testsPassed: number;
  /** 0..1 mechanical toggle flip back to UP (0 = tripped down, 1 = restored up) */
  breakerRestored: number;
  /** Whether CKT-03 BILLING is currently in tripped fault state */
  billingTripped: boolean;
  /** 0..1 subtle door closing calm / restored banner reveal */
  resolvedBanner: number;
  /** Current narrative phase */
  phase: PanelPhase;
  /** Timestamp readout shown on the cabinet bezel */
  clock: string;
}

export const CIRCUIT_LABELS = [
  { id: "CKT-01", name: "API", load: "14.2 A" },
  { id: "CKT-02", name: "AUTH", load: "8.4 A" },
  { id: "CKT-03", name: "BILLING", load: "19.8 A" },
  { id: "CKT-04", name: "QUEUE", load: "11.1 A" },
  { id: "CKT-05", name: "EDGE", load: "6.7 A" },
] as const;

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function rangeProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/**
 * Pure mapping from scroll progress [0, 1] into every physical coordinate of the
 * Breaker Panel Reset sequence:
 *   0.00 - 0.28 : Steel enclosure door swings wide open on its left hinge
 *   0.28 - 0.56 : Orange fault pulse traces CKT-03 copper busbar to commit 8f3a91c
 *   0.56 - 0.80 : Copper diagnostic fuse cartridge seats; 42/42 sandbox tests pass
 *   0.80 - 1.00 : Heavy BILLING breaker physically snaps UP; all 5 LEDs turn green
 */
export function frameAt(rawProgress: number): PanelFrame {
  const progress = clamp01(rawProgress);

  const doorOpen = easeInOutCubic(rangeProgress(progress, 0.03, 0.28));
  const doorAngle = Number((doorOpen * 108).toFixed(2));
  const faultTrace = easeOutCubic(rangeProgress(progress, 0.26, 0.54));
  const patchSeat = easeInOutCubic(rangeProgress(progress, 0.54, 0.78));
  const testsPassed = Math.round(rangeProgress(progress, 0.62, 0.79) * 42);
  const breakerRestored = easeOutCubic(rangeProgress(progress, 0.81, 0.88));
  const billingTripped = breakerRestored < 0.5;
  const resolvedBanner = easeOutCubic(rangeProgress(progress, 0.85, 0.96));

  let phase: PanelPhase = "closed";
  if (progress >= 0.84) phase = "restored";
  else if (progress >= 0.54) phase = "patching";
  else if (progress >= 0.26) phase = "tracing";
  else if (progress >= 0.03) phase = "opening";

  // Incident clock ticks cleanly across 68 seconds from 03:14:08 to 03:15:16 UTC
  const elapsedSec = Math.round(progress * 68);
  const totalSec = 14 * 60 + 8 + elapsedSec;
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const clock = `03:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")} UTC`;

  return {
    progress,
    doorAngle,
    doorOpen,
    faultTrace,
    patchSeat,
    testsPassed,
    breakerRestored,
    billingTripped,
    resolvedBanner,
    phase,
    clock,
  };
}

/**
 * Computes normalized scroll progress inside a pinned track from viewport measurements.
 */
export function trackProgress(scrollY: number, trackTop: number, trackHeight: number, viewportHeight: number): number {
  const span = Math.max(1, trackHeight - viewportHeight);
  return clamp01((scrollY - trackTop) / span);
}
