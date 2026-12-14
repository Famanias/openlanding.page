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
});
