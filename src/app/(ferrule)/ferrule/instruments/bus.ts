import type { StageBeat } from "./choreography";

export interface StageHudSnapshot {
  chapterIndex: number;
  beat: StageBeat;
  inStage: boolean;
}

type Listener = (snapshot: StageHudSnapshot) => void;

let current: StageHudSnapshot = {
  chapterIndex: 0,
  beat: "sealed",
  inStage: true,
};

const listeners = new Set<Listener>();

export function getStageHudSnapshot(): StageHudSnapshot {
  return current;
}

export function publishStageHud(next: StageHudSnapshot): void {
  if (
    current.chapterIndex === next.chapterIndex &&
    current.beat === next.beat &&
    current.inStage === next.inStage
  ) {
    return;
  }
  current = next;
  for (const listener of listeners) {
    listener(current);
  }
}

export function subscribeStageHud(listener: Listener): () => void {
  listeners.add(listener);
  listener(current);
  return () => {
    listeners.delete(listener);
  };
}
