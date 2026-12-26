export interface ClimbStatus {
  activeIndex: number;
  heightMeters: number;
  sent: boolean;
  pastHero: boolean;
}

const INITIAL: ClimbStatus = {
  activeIndex: 0,
  heightMeters: 0.9,
  sent: false,
  pastHero: false,
};

let current: ClimbStatus = INITIAL;
const listeners = new Set<() => void>();

export function getClimbStatus(): ClimbStatus {
  return current;
}

export function getServerClimbStatus(): ClimbStatus {
  return INITIAL;
}

export function subscribeClimbStatus(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function publishClimbStatus(next: ClimbStatus): void {
  if (
    current.activeIndex === next.activeIndex &&
    current.heightMeters === next.heightMeters &&
    current.sent === next.sent &&
    current.pastHero === next.pastHero
  ) {
    return;
  }
  current = next;
  for (const listener of listeners) listener();
}
