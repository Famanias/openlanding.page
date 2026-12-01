"use client";

import { useEffect, useRef, useState } from "react";

type ObserverBucket = {
  observer: IntersectionObserver;
  listeners: Map<Element, (intersecting: boolean) => void>;
};

const pool = new Map<string, ObserverBucket>();

function sharedObserver(rootMargin: string): ObserverBucket {
  let bucket = pool.get(rootMargin);
  if (!bucket) {
    const listeners = new Map<Element, (intersecting: boolean) => void>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          listeners.get(entry.target)?.(entry.isIntersecting);
        }
      },
      { rootMargin },
    );
    bucket = { observer, listeners };
    pool.set(rootMargin, bucket);
  }
  return bucket;
}

type UseInViewOptions = { once?: boolean; rootMargin?: string };

/** Visibility flag backed by one shared IntersectionObserver per rootMargin. */
export function useInView<T extends HTMLElement>({ once = true, rootMargin = "0px 0px -6% 0px" }: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
      setInView(true);
      if (once) return;
    }

    const bucket = sharedObserver(rootMargin);
    const onEntry = (intersecting: boolean) => {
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

    bucket.listeners.set(el, onEntry);
    bucket.observer.observe(el);
    return () => {
      bucket.observer.unobserve(el);
      bucket.listeners.delete(el);
    };
  }, [once, rootMargin]);

  return { ref, inView };
}
