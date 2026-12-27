"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (changed: () => void) => {
  const q = window.matchMedia(QUERY);
  q.addEventListener("change", changed);
  return () => q.removeEventListener("change", changed);
};

export const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
