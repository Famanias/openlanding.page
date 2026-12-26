import type { BathBeatId } from "./choreography";

export type BathBusSnapshot = {
  beatIndex: 0 | 1 | 2 | 3;
  beatId: BathBeatId;
  beatLabel: string;
  frameStamp: string;
  isLightHeader: boolean;
  inStage: boolean;
};

type Listener = (snapshot: BathBusSnapshot) => void;

const listeners = new Set<Listener>();
let current: BathBusSnapshot = {
  beatIndex: 0,
  beatId: "load",
  beatLabel: "LOAD",
  frameStamp: "00A",
  isLightHeader: false,
  inStage: true,
};

export function publishBathState(next: BathBusSnapshot): void {
  if (
    current.beatIndex === next.beatIndex &&
    current.frameStamp === next.frameStamp &&
    current.isLightHeader === next.isLightHeader &&
    current.inStage === next.inStage
  ) {
    return;
  }
  current = next;
  for (const listener of listeners) listener(current);
}

export function subscribeBathState(listener: Listener): () => void {
  listeners.add(listener);
  listener(current);
  return () => {
    listeners.delete(listener);
  };
}
