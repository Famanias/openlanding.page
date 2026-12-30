import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { buildShopifyVendorChunks, VENDOR_CHUNKS } from "../../../scripts/shopify-runtime/build-vendors";

describe("shopify runtime-shim & vendor chunks", () => {
  it("builds all 7 shared vendor ESM chunks with relative sibling imports and no duplicate React/Three in R3F", async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ol-vendors-"));
    try {
      const built = await buildShopifyVendorChunks(tmpDir);
      for (const [key, fileName] of Object.entries(VENDOR_CHUNKS)) {
        const meta = built[key as keyof typeof VENDOR_CHUNKS];
        expect(meta.fileName).toBe(fileName);
        expect(meta.bytes).toBeGreaterThan(200);
        expect(fs.existsSync(path.join(tmpDir, fileName))).toBe(true);
      }

      const r3fCode = fs.readFileSync(path.join(tmpDir, VENDOR_CHUNKS.r3f), "utf8");
      expect(r3fCode).toContain(`./${VENDOR_CHUNKS.react}`);
      expect(r3fCode).toContain(`./${VENDOR_CHUNKS.three}`);

      const gsapCode = fs.readFileSync(path.join(tmpDir, VENDOR_CHUNKS.gsap), "utf8");
      expect(gsapCode).toContain(`./${VENDOR_CHUNKS.host}`);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }, 30_000);

  it("createHostWindow and createHostDocument proxy scrollTop and protect host body", async () => {
    // Lightweight DOM mock for node Vitest environment
    const listeners: Array<{ target: string; type: string; fn: unknown }> = [];
    const wrapper = {
      scrollTop: 420,
      scrollHeight: 2000,
      clientHeight: 900,
      addEventListener: vi.fn((type: string, fn: unknown) => listeners.push({ target: "wrapper", type, fn })),
      removeEventListener: vi.fn(),
      scrollTo: vi.fn(),
    };
    const rootEl = {
      classList: { add: vi.fn(), remove: vi.fn() },
      style: { overflow: "" },
    } as unknown as HTMLElement;
    const portalEl = {
      id: "ol-synapxe-portal",
      className: "",
      appendChild: vi.fn((n: unknown) => n),
      removeChild: vi.fn((n: unknown) => n),
    };
    const bodyEl = {
      classList: { add: vi.fn(), remove: vi.fn() },
      style: { overflow: "" },
      appendChild: vi.fn((n: unknown) => n),
      removeChild: vi.fn((n: unknown) => n),
    };

    vi.stubGlobal("window", {
      scrollY: 0,
      pageYOffset: 0,
      getComputedStyle: () => ({ overflowY: "auto" }),
      addEventListener: vi.fn((type: string, fn: unknown) => listeners.push({ target: "window", type, fn })),
      removeEventListener: vi.fn(),
      scrollTo: vi.fn(),
    });
    vi.stubGlobal("document", {
      body: bodyEl,
      documentElement: { classList: { add: vi.fn() }, style: {} },
      querySelector: (sel: string) => (sel === ".page-wrapper" ? wrapper : null),
      getElementById: (id: string) => (id === "ol-synapxe-portal" ? portalEl : null),
      createElement: () => portalEl,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });

    try {
      const { createHostDocument, createHostWindow } = await import("./runtime-shim");
      const cleanups: Array<() => void> = [];
      const hostWin = createHostWindow(rootEl, cleanups);
      const hostDoc = createHostDocument(rootEl, "synapxe", cleanups);

      expect(hostWin.scrollY).toBe(420);
      hostWin.addEventListener("scroll", () => {});
      expect(wrapper.addEventListener).toHaveBeenCalled();
      expect(cleanups.length).toBeGreaterThanOrEqual(2);
      cleanups.forEach((fn) => fn());
      expect(wrapper.removeEventListener).toHaveBeenCalled();

      hostDoc.body.classList.add("is-locked");
      hostDoc.body.style.overflow = "hidden";
      expect(rootEl.classList.add).toHaveBeenCalledWith("is-locked");
      expect(rootEl.style.overflow).toBe("hidden");
      expect(bodyEl.classList.add).not.toHaveBeenCalled();
      expect(bodyEl.style.overflow).toBe("");

      const modalNode = {} as Node;
      hostDoc.body.appendChild(modalNode);
      expect(portalEl.appendChild).toHaveBeenCalledWith(modalNode);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("mountShopifyReactExperience inherits extra body classes like vv-body onto the live innerCanvas", async () => {
    const createdNodes: Array<{ className: string; attrs: Record<string, string>; children: unknown[] }> = [];
    const makeEl = () => {
      const node = {
        className: "",
        attrs: {} as Record<string, string>,
        children: [] as unknown[],
        setAttribute(k: string, v: string) {
          this.attrs[k] = v;
        },
        removeAttribute(k: string) {
          delete this.attrs[k];
        },
        appendChild(child: unknown) {
          this.children.push(child);
          return child;
        },
        remove() {},
        querySelectorAll: () => [],
      };
      createdNodes.push(node);
      return node;
    };

    const ssrCanvas = {
      className: "ol-voxvault-canvas vv-body",
      attrs: {} as Record<string, string>,
      setAttribute(k: string, v: string) {
        this.attrs[k] = v;
      },
      removeAttribute(k: string) {
        delete this.attrs[k];
      },
    };
    const section = {
      dataset: { olTemplate: "voxvault", olLive: "true", olHideChrome: "true" },
      firstChild: ssrCanvas,
      attrs: {} as Record<string, string>,
      classList: { add: vi.fn(), remove: vi.fn() },
      style: { overflow: "" },
      querySelector: (sel: string) => (sel === ".ol-voxvault-canvas" ? ssrCanvas : null),
      insertBefore: vi.fn(),
      setAttribute(k: string, v: string) {
        this.attrs[k] = v;
      },
      removeAttribute(k: string) {
        delete this.attrs[k];
      },
    };

    vi.stubGlobal("window", {
      __olRuntime: {},
      matchMedia: () => ({ matches: false }),
      getComputedStyle: () => ({ overflowY: "visible" }),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    vi.stubGlobal("document", {
      readyState: "complete",
      body: { classList: { add: vi.fn(), remove: vi.fn() }, style: {}, appendChild: vi.fn(), removeChild: vi.fn() },
      documentElement: { classList: { add: vi.fn() }, style: {} },
      querySelector: () => null,
      querySelectorAll: (sel: string) => (sel === '[data-ol-template="voxvault"]' ? [section] : []),
      getElementById: () => null,
      createElement: () => makeEl(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });

    try {
      const { mountShopifyReactExperience } = await import("./runtime-shim");
      const React = await import("react");
      let renderedContainer: unknown = null;
      mountShopifyReactExperience(() => null, {
        slug: "voxvault",
        React,
        createRoot: (container) => {
          renderedContainer = container;
          return { render: vi.fn(), unmount: vi.fn() };
        },
      });
      expect((renderedContainer as { className: string } | null)?.className).toBe(
        "ol-voxvault-canvas vv-body",
      );
      expect(section.attrs["data-ol-runtime-mounted"]).toBe("true");
      expect(section.attrs["data-ol-live-ready"]).toBe("true");
      expect(ssrCanvas.attrs["data-ol-ssr-superseded"]).toBe("true");

      // Reduced-motion mounts still mark data-ol-runtime-mounted so no-script control rules disable.
      (window as unknown as { matchMedia: () => { matches: boolean } }).matchMedia = () => ({ matches: true });
      section.attrs = {};
      mountShopifyReactExperience(() => null, {
        slug: "voxvault",
        React,
        createRoot: () => ({ render: vi.fn(), unmount: vi.fn() }),
      });
      expect(section.attrs["data-ol-runtime-mounted"]).toBe("true");
      expect(section.attrs["data-ol-live-ready"]).toBeUndefined();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
