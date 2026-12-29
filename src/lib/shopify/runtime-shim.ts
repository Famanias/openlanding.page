export interface ShopifyMountCleanup {
  dispose: () => void;
}

export interface ShopifyReactMountOptions {
  slug: string;
  canvasClasses?: string;
  assetBase?: string;
  React?: typeof import("react");
  createRoot?: (container: Element) => { render: (node: unknown) => void; unmount: () => void };
}

interface ActiveHostContext {
  window: Window;
  document: Document;
  cleanupFns: Array<() => void>;
}

const activeContexts = new Map<string, ActiveHostContext>();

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

export function getOrCreatePortalRoot(slug: string): HTMLElement {
  const id = `ol-${slug}-portal`;
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("div");
    el.id = id;
    el.className = `ol-${slug} ol-${slug}-portal`;
    document.body.appendChild(el);
  }
  return el;
}

export function createHostWindow(
  _rootEl: HTMLElement,
  cleanupFns: Array<() => void>
): Window {
  const realWin = window;
  return new Proxy(realWin, {
    get(target, prop, _receiver) {
      if (prop === "scrollY" || prop === "pageYOffset") {
        return getHostScrollY();
      }
      if (prop === "scrollTo") {
        return (...args: unknown[]) => {
          const scroller = getHostScroller();
          if (typeof (scroller as HTMLElement).scrollTo === "function") {
            (scroller as HTMLElement).scrollTo(...(args as [ScrollToOptions]));
          } else {
            target.scrollTo(...(args as [ScrollToOptions]));
          }
        };
      }
      if (prop === "addEventListener") {
        return (
          type: string,
          listener: EventListenerOrEventListenerObject,
          options?: boolean | AddEventListenerOptions
        ) => {
          if (type === "scroll") {
            const opts =
              typeof options === "object" && options !== null
                ? { passive: true, ...options }
                : { passive: true };
            target.addEventListener("scroll", listener, opts);
            cleanupFns.push(() => target.removeEventListener("scroll", listener, opts));
            const wrapper = document.querySelector<HTMLElement>(".page-wrapper");
            if (wrapper) {
              wrapper.addEventListener("scroll", listener, opts);
              cleanupFns.push(() => wrapper.removeEventListener("scroll", listener, opts));
            }
            return;
          }
          target.addEventListener(type, listener, options);
          cleanupFns.push(() => target.removeEventListener(type, listener, options));
        };
      }
      if (prop === "requestAnimationFrame") {
        return (cb: FrameRequestCallback) =>
          target.requestAnimationFrame((ts) => {
            try {
              cb(ts);
            } catch {
              // Guard against non-fatal missing optional chrome elements in vanilla templates
            }
          });
      }
      if (prop === "removeEventListener") {
        return (
          type: string,
          listener: EventListenerOrEventListenerObject,
          options?: boolean | EventListenerOptions
        ) => {
          target.removeEventListener(type, listener, options);
          if (type === "scroll") {
            const wrapper = document.querySelector<HTMLElement>(".page-wrapper");
            wrapper?.removeEventListener("scroll", listener, options);
          }
        };
      }
      const value = Reflect.get(target, prop, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
}

export function createHostDocument(
  rootEl: HTMLElement,
  slug: string,
  cleanupFns: Array<() => void>
): Document {
  const realDoc = document;
  const bodyProxy = new Proxy(realDoc.body, {
    get(target, prop) {
      if (prop === "classList") return rootEl.classList;
      if (prop === "style") return rootEl.style;
      if (prop === "appendChild") {
        return <T extends Node>(node: T): T => getOrCreatePortalRoot(slug).appendChild(node);
      }
      if (prop === "removeChild") {
        return <T extends Node>(node: T): T => {
          const portal = document.getElementById(`ol-${slug}-portal`);
          if (portal && node.parentNode === portal) return portal.removeChild(node);
          if (node.parentNode === target) return target.removeChild(node);
          return node;
        };
      }
      const value = Reflect.get(target, prop, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
    set(target, prop, value) {
      if (prop === "className") {
        rootEl.className = `ol-${slug} ol-${slug}-section ${String(value)}`;
        return true;
      }
      return Reflect.set(target, prop, value, target);
    },
  });

  const docElProxy = new Proxy(realDoc.documentElement, {
    get(target, prop) {
      if (prop === "classList") return rootEl.classList;
      if (prop === "style") return rootEl.style;
      if (prop === "scrollTop") return getHostScrollY();
      const value = Reflect.get(target, prop, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });

  return new Proxy(realDoc, {
    get(target, prop) {
      if (prop === "body") return bodyProxy;
      if (prop === "documentElement") return docElProxy;
      if (prop === "addEventListener") {
        return (
          type: string,
          listener: EventListenerOrEventListenerObject,
          options?: boolean | AddEventListenerOptions
        ) => {
          target.addEventListener(type, listener, options);
          cleanupFns.push(() => target.removeEventListener(type, listener, options));
        };
      }
      const value = Reflect.get(target, prop, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
}

export function getActiveHostGlobals(slug: string): { window: Window; document: Document } {
  const ctx = activeContexts.get(slug);
  if (ctx) return { window: ctx.window, document: ctx.document };
  return { window, document };
}

export function registerScrollTriggerHostSync(ScrollTrigger: {
  defaults: (cfg: Record<string, unknown>) => void;
  refresh: () => void;
  getAll: () => Array<{ kill: () => void }>;
}): () => void {
  const sync = () => {
    const scroller = getHostScroller();
    ScrollTrigger.defaults({ scroller: scroller === window ? undefined : scroller });
    ScrollTrigger.refresh();
  };
  sync();
  let lastWasWrapper = getHostScroller() !== window;
  const onResize = () => {
    const isWrapper = getHostScroller() !== window;
    if (isWrapper !== lastWasWrapper) {
      lastWasWrapper = isWrapper;
      sync();
    }
  };
  window.addEventListener("resize", onResize, { passive: true });
  return () => {
    window.removeEventListener("resize", onResize);
    for (const st of ScrollTrigger.getAll()) {
      try {
        st.kill();
      } catch {
        // ignore
      }
    }
  };
}

function createErrorBoundary(ReactLib: typeof import("react")) {
  return class ShopifyErrorBoundary extends ReactLib.Component<
    { onError: () => void; children?: import("react").ReactNode },
    { hasError: boolean }
  > {
    constructor(props: { onError: () => void; children?: import("react").ReactNode }) {
      super(props);
      this.state = { hasError: false };
    }
    static getDerivedStateFromError(): { hasError: boolean } {
      return { hasError: true };
    }
    componentDidCatch(): void {
      this.props.onError();
    }
    render(): import("react").ReactNode {
      return this.state.hasError ? null : this.props.children;
    }
  };
}

function loseWebglContexts(container: HTMLElement): void {
  for (const canvas of container.querySelectorAll("canvas")) {
    try {
      const gl =
        (canvas.getContext("webgl2") as WebGL2RenderingContext | null) ||
        (canvas.getContext("webgl") as WebGLRenderingContext | null);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      // ignore
    }
  }
}

export function mountShopifyReactExperience(
  PageComponent: unknown,
  options: ShopifyReactMountOptions
): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const { slug, canvasClasses = "" } = options;

  const winAny = window as unknown as Record<string, Record<string, unknown>>;
  winAny.__olRuntime = winAny.__olRuntime || {};

  const mount = () => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(`[data-ol-template="${slug}"]`)
    );
    if (sections.length === 0) return;

    const first = sections[0];
    if (first.dataset.olLiveRuntime === "false") return;
    if (sections.length === 1 && first.dataset.olPageTemplate === "false" && first.dataset.olStandaloneMount !== "true") {
      return;
    }

    // Tear down any previous live mount cleanly before remounting (e.g. Theme Editor reload)
    const prev = winAny.__olRuntime[slug] as ShopifyMountCleanup | undefined;
    if (prev && typeof prev.dispose === "function") {
      prev.dispose();
    }

    const cleanupFns: Array<() => void> = [];
    const hostWin = createHostWindow(first, cleanupFns);
    const hostDoc = createHostDocument(first, slug, cleanupFns);
    activeContexts.set(slug, { window: hostWin, document: hostDoc, cleanupFns });

    const hideChrome = first.dataset.olHideChrome !== "false";
    const ssrCanvases: HTMLElement[] = [];
    for (const sec of sections) {
      const canvas = sec.querySelector<HTMLElement>(`.ol-${slug}-canvas`);
      if (canvas) {
        canvas.setAttribute("data-ol-ssr-superseded", "true");
        ssrCanvases.push(canvas);
      }
    }

    const liveRoot = document.createElement("div");
    liveRoot.className = `ol-${slug}-live-root`;
    liveRoot.setAttribute("data-ol-hide-chrome", hideChrome ? "true" : "false");
    const inheritedCanvasClasses =
      canvasClasses ||
      (ssrCanvases[0]?.className ?? "")
        .split(/\s+/)
        .filter((cls) => cls && cls !== `ol-${slug}-canvas`)
        .join(" ");
    const innerCanvas = document.createElement("div");
    innerCanvas.className = `ol-${slug}-canvas${inheritedCanvasClasses ? ` ${inheritedCanvasClasses}` : ""}`;
    liveRoot.appendChild(innerCanvas);
    first.insertBefore(liveRoot, first.firstChild);

    const restoreSsr = () => {
      first.removeAttribute("data-ol-live-ready");
      first.removeAttribute("data-ol-runtime-mounted");
      for (const c of ssrCanvases) c.removeAttribute("data-ol-ssr-superseded");
      liveRoot.remove();
    };

    const ReactLib = options.React;
    const createRootFn = options.createRoot;
    if (!ReactLib || !createRootFn) {
      restoreSsr();
      return;
    }
    const ErrorBoundary = createErrorBoundary(ReactLib);
    const root = createRootFn(innerCanvas);
    const Comp = PageComponent as import("react").ComponentType;
    root.render(
      ReactLib.createElement(ErrorBoundary, {
        onError: restoreSsr,
        children: ReactLib.createElement(Comp),
      })
    );

    first.setAttribute("data-ol-runtime-mounted", "true");
    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      first.setAttribute("data-ol-live-ready", "true");
    }

    const dispose = () => {
      try {
        loseWebglContexts(liveRoot);
        root.unmount();
      } catch {
        // ignore
      }
      for (const fn of cleanupFns.splice(0)) {
        try {
          fn();
        } catch {
          // ignore
        }
      }
      activeContexts.delete(slug);
      document.getElementById(`ol-${slug}-portal`)?.remove();
      restoreSsr();
    };

    winAny.__olRuntime[slug] = { dispose } satisfies ShopifyMountCleanup;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }

  document.addEventListener("shopify:section:unload", (e: Event) => {
    const target = e.target as HTMLElement | null;
    if (!target || target.querySelector(`[data-ol-template="${slug}"]`) || target.dataset?.olTemplate === slug) {
      const active = winAny.__olRuntime[slug] as ShopifyMountCleanup | undefined;
      active?.dispose();
    }
  });

  document.addEventListener("shopify:section:load", (e: Event) => {
    const target = e.target as HTMLElement | null;
    if (!target || target.querySelector(`[data-ol-template="${slug}"]`) || target.dataset?.olTemplate === slug) {
      mount();
    }
  });
}

export function runShopifyVanillaExperience(
  slug: string,
  runner: (win: Window, doc: Document) => void | (() => void)
): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const winAny = window as unknown as Record<string, Record<string, unknown>>;
  winAny.__olRuntime = winAny.__olRuntime || {};

  const start = () => {
    const first = document.querySelector<HTMLElement>(`[data-ol-template="${slug}"]`);
    if (!first || first.dataset.olLiveRuntime === "false") return;

    const prev = winAny.__olRuntime[slug] as ShopifyMountCleanup | undefined;
    prev?.dispose();

    const cleanupFns: Array<() => void> = [];
    const hostWin = createHostWindow(first, cleanupFns);
    const hostDoc = createHostDocument(first, slug, cleanupFns);
    activeContexts.set(slug, { window: hostWin, document: hostDoc, cleanupFns });

    first.setAttribute("data-ol-runtime-mounted", "true");
    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      first.setAttribute("data-ol-live-ready", "true");
    }

    try {
      const teardown = runner(hostWin, hostDoc);
      if (typeof teardown === "function") cleanupFns.push(teardown);
    } catch {
      // Non-fatal missing optional chrome element (e.g. #back-top in excluded footer)
    }

    const dispose = () => {
      for (const fn of cleanupFns.splice(0)) {
        try {
          fn();
        } catch {
          // ignore
        }
      }
      activeContexts.delete(slug);
      first.removeAttribute("data-ol-live-ready");
      first.removeAttribute("data-ol-runtime-mounted");
    };
    winAny.__olRuntime[slug] = { dispose } satisfies ShopifyMountCleanup;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
  document.addEventListener("shopify:section:load", start);
  document.addEventListener("shopify:section:unload", () => {
    const active = winAny.__olRuntime[slug] as ShopifyMountCleanup | undefined;
    active?.dispose();
  });
}
