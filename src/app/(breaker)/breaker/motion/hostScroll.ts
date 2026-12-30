export function getHostScroller(): Window | HTMLElement {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return {} as Window;
  }
  const wrapper = document.querySelector<HTMLElement>(".page-wrapper");
  if (wrapper) {
    const oy = window.getComputedStyle(wrapper).overflowY;
    if ((oy === "auto" || oy === "scroll") && wrapper.scrollHeight > wrapper.clientHeight + 2) {
      return wrapper;
    }
  }
  return window;
}

export function getHostScrollerElement(): HTMLElement | null {
  const scroller = getHostScroller();
  return scroller === window ? null : (scroller as HTMLElement);
}

export function getHostScrollY(): number {
  const scroller = getHostScroller();
  if (scroller === window) return window.scrollY || window.pageYOffset || 0;
  return (scroller as HTMLElement).scrollTop || 0;
}

export function getHostViewportHeight(): number {
  const scroller = getHostScroller();
  if (scroller === window) return window.innerHeight;
  return (scroller as HTMLElement).clientHeight || window.innerHeight;
}

export function getHostScrollRange(): number {
  const scroller = getHostScroller();
  if (scroller === window) {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }
  const el = scroller as HTMLElement;
  return Math.max(0, el.scrollHeight - el.clientHeight);
}

export function getElementScrollTop(el: HTMLElement): number {
  const scroller = getHostScroller();
  const scrollerTop = scroller === window ? 0 : (scroller as HTMLElement).getBoundingClientRect().top;
  return el.getBoundingClientRect().top - scrollerTop + getHostScrollY();
}

export function scrollToHostY(top: number, behavior: ScrollBehavior = "smooth"): void {
  const scroller = getHostScroller();
  if (behavior === "instant") {
    if (scroller === window) window.scrollTo(0, top);
    else (scroller as HTMLElement).scrollTop = top;
    return;
  }
  if (scroller === window) {
    window.scrollTo({ top, behavior });
  } else {
    (scroller as HTMLElement).scrollTo({ top, behavior });
  }
}

export function addHostScrollListener(
  listener: EventListener,
  options: AddEventListenerOptions = { passive: true }
): () => void {
  const scroller = getHostScroller();
  const wrapper = document.querySelector<HTMLElement>(".page-wrapper");
  const targets: EventTarget[] = [window];
  if (scroller !== window) targets.push(scroller);
  else if (wrapper) targets.push(wrapper);
  for (const t of targets) t.addEventListener("scroll", listener, options);
  return () => {
    for (const t of targets) t.removeEventListener("scroll", listener, options);
  };
}
