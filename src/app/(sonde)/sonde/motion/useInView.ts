"use client";

import { useEffect, useRef, useState } from "react";

type ObserverEntryCallback = (isIntersecting: boolean) => void;

const observerPool = new Map<
  string,
  { observer: IntersectionObserver; listeners: Map<Element, ObserverEntryCallback> }
>();

function getSharedObserver(rootMargin: string, threshold: number) {
  const key = `${rootMargin}|${threshold}`;
  let bucket = observerPool.get(key);
  if (!bucket) {
    const listeners = new Map<Element, ObserverEntryCallback>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = listeners.get(entry.target);
          if (cb) cb(entry.isIntersecting);
        }
      },
      { rootMargin, threshold },
    );
    bucket = { observer, listeners };
    observerPool.set(key, bucket);
  }
  return bucket;
}

type UseInViewOptions = {
  once?: boolean;
  rootMargin?: string;
  threshold?: number;
};

export function useInView<T extends HTMLElement = HTMLElement>({
  once = true,
  rootMargin = "0px 0px -4% 0px",
  threshold = 0,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
      setInView(true);
      if (once) return;
    }

    const bucket = getSharedObserver(rootMargin, threshold);
    const handle = (intersecting: boolean) => {
      if (intersecting) {
        setInView(true);
        if (once) {
          bucket.observer.unobserve(el);
          bucket.listeners.delete(el);
        }
      } else if (!once) {
        setInView(false);
      }
    };

    bucket.listeners.set(el, handle);
    bucket.observer.observe(el);

    return () => {
      bucket.observer.unobserve(el);
      bucket.listeners.delete(el);
    };
  }, [once, rootMargin, threshold]);

  return { ref, inView };
}
