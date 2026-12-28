import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (tell: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", tell);
  return () => m.removeEventListener("change", tell);
};
export const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
