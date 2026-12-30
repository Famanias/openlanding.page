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

export function getElementScrollTop(el: HTMLElement): number {
  const scroller = getHostScroller();
  const scrollerTop = scroller === window ? 0 : (scroller as HTMLElement).getBoundingClientRect().top;
  return el.getBoundingClientRect().top - scrollerTop + getHostScrollY();
}

export function scrollToHostY(top: number, behavior: ScrollBehavior = "smooth"): void {
  const scroller = getHostScroller();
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
  window.addEventListener("scroll", listener, options);
  if (scroller !== window) {
    scroller.addEventListener("scroll", listener, options);
  } else if (wrapper) {
    wrapper.addEventListener("scroll", listener, options);
  }
  return () => {
    window.removeEventListener("scroll", listener, options);
    if (scroller !== window) {
      scroller.removeEventListener("scroll", listener, options);
    } else if (wrapper) {
      wrapper.removeEventListener("scroll", listener, options);
    }
  };
}
