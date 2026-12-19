'use client';

import { useSyncExternalStore } from 'react';

/**
 * SSR-safe matchMedia hook using React 19 useSyncExternalStore (no setState inside useEffect).
 */
export function useMediaQuery(query: string, serverFallback = false): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === 'undefined') return () => {};
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onStoreChange);
      return () => mq.removeEventListener('change', onStoreChange);
    },
    () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : serverFallback),
    () => serverFallback
  );
}
