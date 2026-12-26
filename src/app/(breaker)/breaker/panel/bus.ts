import type { PanelPhase } from "./stage";

export interface PanelStatusSnapshot {
  phase: PanelPhase;
  billingTripped: boolean;
  clock: string;
  pastHero: boolean;
}

const INITIAL: PanelStatusSnapshot = {
  phase: "closed",
  billingTripped: true,
  clock: "03:14:08 UTC",
  pastHero: false,
};

let current: PanelStatusSnapshot = INITIAL;
const listeners = new Set<() => void>();

export function getPanelStatus(): PanelStatusSnapshot {
  return current;
}

export function getServerPanelStatus(): PanelStatusSnapshot {
  return INITIAL;
}

export function subscribePanelStatus(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function publishPanelStatus(next: PanelStatusSnapshot): void {
  if (
    current.phase === next.phase &&
    current.billingTripped === next.billingTripped &&
    current.clock === next.clock &&
    current.pastHero === next.pastHero
  ) {
    return;
  }
  current = next;
  for (const listener of listeners) {
    listener();
  }
}
