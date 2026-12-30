import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { fits, HOMES, KINDS, NEEDS, PLOT } from "./homes";
import { glideTo, startScroll } from "./motion/scroll";
import { BED, centre, Cloth, lay, PATCHES, relief } from "./quilt/cloth";
import { fabric } from "./quilt/fabrics";
import { blockAt, BLOCKS } from "./quilt/top";
import { shotAt } from "./stage/camera";
import { Stage } from "./stage/Stage";
import { LENGTH, momentAt } from "./stage/timeline";
import { BACK, FRONT, settle, showsBack } from "./stage/turn";
import { Header } from "./ui/Header";
import { Vector3 } from "three";

const lenisState = vi.hoisted(() => ({
  instances: [] as Array<{
    targetScroll: number;
    animating: boolean;
    stopped: boolean;
    calls: string[];
    scrollTo: ReturnType<typeof vi.fn>;
    stop: ReturnType<typeof vi.fn>;
    start: ReturnType<typeof vi.fn>;
    destroy: ReturnType<typeof vi.fn>;
  }>,
}));

vi.mock("lenis", () => ({
  default: class MockLenis {
    targetScroll = 0;
    animating = false;
    stopped = false;
    calls: string[] = [];
    scrollTo = vi.fn((target: number, opts?: { immediate?: boolean; onComplete?: () => void }) => {
      this.calls.push(`scrollTo:${target}:${Boolean(opts?.immediate)}`);
      // Mirror Lenis's equal-target early return before handling `immediate`.
      if (target === this.targetScroll) {
        opts?.onComplete?.();
        return;
      }
      this.animating = !opts?.immediate;
    });
    stop = vi.fn(() => {
      this.calls.push("stop");
      this.animating = false;
      this.stopped = true;
    });
    start = vi.fn(() => {
      this.calls.push("start");
      this.stopped = false;
    });
    destroy = vi.fn(() => {
      this.calls.push("destroy");
      this.animating = false;
    });
    constructor() {
      lenisState.instances.push(this);
    }
  },
}));

const area = (p: [number, number][]) => Math.abs(p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0)) / 2;
const inside = ([px, py]: [number, number], p: [number, number][]) => {
  const signs = p.map(([x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return Math.sign((a - x) * (py - y) - (b - y) * (px - x)); });
  return signs.every((s) => s >= 0) || signs.every((s) => s <= 0);
};

describe("Kivver's homes", () => {
  it("each has its own patch, licence and invented phone number", () => {
    expect(new Set([...HOMES.map((h) => h.at), PLOT].map(String)).size).toBe(HOMES.length + 1);
    expect(new Set(HOMES.map((h) => h.licence)).size).toBe(HOMES.length);
    for (const h of HOMES) {
      expect(h.licence).toMatch(/^DEMO-\d{4}$/);
      expect(h.phone).toMatch(/^\(\d{3}\) 555-01\d\d$/);
      expect(h.free).toBeLessThanOrEqual(h.beds);
      expect(KINDS[h.kind]).toBeTruthy();
      if (h.kind === "family") expect(h.beds).toBeLessThanOrEqual(3);
    }
  });
  it("stand on top of the bed, not over its edge", () => {
    for (const at of [...HOMES.map((h) => h.at), PLOT]) {
      const [x, z] = centre(at);
      expect(Math.abs(x) + 0.5).toBeLessThanOrEqual(BED.half + 0.05);
      expect(z + 0.5).toBeLessThanOrEqual(BED.foot);
    }
  });
  it("can be found by every single need, and all are found without one", () => {
    expect(HOMES.filter((h) => fits(h, [], false))).toHaveLength(HOMES.length);
    for (const n of NEEDS) {
      const found = HOMES.filter((h) => fits(h, [n.id], false));
      expect(found.length).toBeGreaterThan(2);
      expect(found.length).toBeLessThan(HOMES.length);
    }
    expect(HOMES.filter((h) => fits(h, [], true)).every((h) => h.free > 0)).toBe(true);
  });
});

describe("Kivver's quilt", () => {
  it("every block covers its square exactly once, in cloth that exists", () => {
    for (const [name, block] of Object.entries(BLOCKS)) {
      const pieces = block(["leaf", "pink", "butter"]);
      expect(pieces.reduce((s, p) => s + area(p.points), 0), name).toBeCloseTo(1, 2);
      for (let i = 0; i < 400; i++) {
        const at: [number, number] = [(i * 0.6180339) % 1, (i * 0.7548776) % 1];
        expect(pieces.filter((p) => inside(at, p.points)).length, `${name} at ${at}`).toBeGreaterThanOrEqual(1);
      }
      for (const p of pieces) expect(() => fabric(p.cloth)).not.toThrow();
    }
  });
  it("no patch lies next to its twin", () => {
    for (let row = 0; row < PATCHES; row++)
      for (let col = 1; col < PATCHES; col++) {
        const [a, b] = [blockAt(col - 1, row), blockAt(col, row)];
        if (a[0] !== "yard") expect(String(a) === String(b), `${col},${row}`).toBe(false);
      }
  });
  it("hangs down past the mattress and lies flat on it", () => {
    const p = new Float32Array(3);
    lay(6.5, 0, 1, p, 0);
    expect(p[1]).toBeLessThan(-1);
    expect(p[0]).toBeLessThan(BED.half + 1.2);
    lay(0, 0, 1, p, 0);
    expect(p[1]).toBeCloseTo(relief(0, 0));
  });
  it("answers a pull, waves when it is let go, and comes to rest", () => {
    const cloth = new Cloth();
    const at = new Vector3();
    const calm = cloth.at(1, 1, at).y;
    cloth.update(0.016, 1, { x: 1, z: 1, dx: 0, dy: 0.8, dz: 0 }, null);
    expect(cloth.at(1, 1, at).y).toBeGreaterThan(calm + 0.5);
    cloth.thump(1, 1, 2);
    expect(cloth.moving).toBe(true);
    for (let i = 0; i < 400; i++) cloth.update(0.016, 1, null, null);
    expect(cloth.moving).toBe(false);
    expect(cloth.at(1, 1, at).y).toBeCloseTo(calm, 2);
    cloth.dispose();
  });
  it("can be hit from every supported camera position, including a phone at u=2.4", () => {
    const cloth = new Cloth();
    const target = new Vector3();
    const from = new Vector3();
    const way = new Vector3();
    const phoneShot = shotAt(2.4, 0.46, centre(HOMES[0].at));
    from.set(...phoneShot.eye);
    cloth.at(2.6, -2.8, target);
    way.copy(target).sub(from).normalize();
    const phoneHit = cloth.hit(from, way);
    expect(phoneHit).not.toBeNull();
    expect(phoneHit!.x).toBeCloseTo(2.6, 1);
    expect(phoneHit!.z).toBeCloseTo(-2.8, 1);

    for (const aspect of [0.46, 0.7, 1.6]) {
      for (const u of [1.9, 2.4, 3.45, 10.7]) {
        const shot = shotAt(u, aspect, centre(HOMES[0].at));
        from.set(...shot.eye);
        for (const home of HOMES) {
          const [hx, hz] = centre(home.at);
          cloth.at(hx, hz, target);
          way.copy(target).sub(from).normalize();
          expect(cloth.hit(from, way), `u=${u} aspect=${aspect} home=${home.name}`).not.toBeNull();
        }
      }
    }
    cloth.dispose();
  });
});

describe("Kivver's story", () => {
  it("the camera stays above the cloth on every screen shape", () => {
    for (const aspect of [0.46, 0.7, 1, 1.6, 2.2])
      for (let u = 0; u <= LENGTH; u += 0.05) {
        const { eye } = shotAt(u, aspect, centre(HOMES[0].at));
        const over = Math.abs(eye[0]) < BED.half && eye[2] < BED.foot;
        if (over) expect(eye[1], `at ${u}`).toBeGreaterThan(relief(eye[0], eye[2]) + 0.35);
      }
  });
  it("nothing jumps between two points of the scroll", () => {
    let before = momentAt(0);
    for (let u = 0.02; u <= LENGTH; u += 0.02) {
      const now = momentAt(u);
      for (const k of Object.keys(now) as (keyof typeof now)[]) expect(Math.abs(now[k] - before[k]), `${k} at ${u}`).toBeLessThan(0.12);
      before = now;
    }
  });
  it("one panel at a time", () => {
    for (let u = 0; u <= LENGTH; u += 0.05) {
      const m = momentAt(u);
      expect([m.title, m.find, m.card, m.provider, m.ready].filter((k) => k > 0.5).length).toBeLessThanOrEqual(1);
    }
  });
  it("a patch settles on the nearest side, or on the one asked for", () => {
    expect(settle(FRONT + 0.3)).toBeCloseTo(FRONT);
    expect(Math.abs(settle(2.6))).toBeCloseTo(BACK);
    expect(Math.abs(settle(FRONT + 0.1, true))).toBeCloseTo(BACK);
    expect(settle(BACK + 6.4, false) - (BACK + 6.4)).toBeLessThan(Math.PI);
    for (let a = -20; a < 20; a += 0.37) {
      expect(showsBack(settle(a, true))).toBe(true);
      expect(showsBack(settle(a, false))).toBe(false);
    }
  });
});

describe("Kivver's navigation and fallback markup", () => {
  it("interrupts an active glide on keyboard or pointer input before the first animation tick", () => {
    const listeners = new Map<string, Set<() => void>>();
    const frames: Array<() => void> = [];
    lenisState.instances.length = 0;

    vi.stubGlobal("window", {
      scrollY: 0,
      scrollTo: vi.fn(),
      addEventListener: (name: string, fn: () => void) => {
        if (!listeners.has(name)) listeners.set(name, new Set());
        listeners.get(name)!.add(fn);
      },
      removeEventListener: (name: string, fn: () => void) => {
        listeners.get(name)?.delete(fn);
      },
    });
    vi.stubGlobal("requestAnimationFrame", (cb: () => void) => {
      frames.push(cb);
      return frames.length;
    });

    try {
      const cleanup = startScroll();
      const instance = lenisState.instances[0];
      expect(instance).toBeDefined();

      for (const input of ["keydown", "pointerdown"] as const) {
        glideTo(1200, 1.6);
        frames.splice(0).forEach((cb) => cb());
        expect(instance.animating).toBe(true);

        listeners.get(input)?.forEach((fn) => fn());
        expect(instance.animating).toBe(false);
        expect(instance.stopped).toBe(false);
        expect(instance.calls.slice(-2)).toEqual(["stop", "start"]);
      }

      cleanup();
      expect(instance.destroy).toHaveBeenCalledTimes(1);
      for (const set of listeners.values()) expect(set.size).toBe(0);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("renders native top and #homes anchor links for still and no-JavaScript visitors", () => {
    const headerHtml = renderToStaticMarkup(createElement(Header));
    expect(headerHtml).toContain('href="#top"');
    expect(headerHtml).not.toContain('id="top"');

    const stageHtml = renderToStaticMarkup(createElement(Stage));
    const heroMatch = /<div class="kv-layer kv-hero"[\s\S]*?<\/div><p class="kv-tug"/.exec(stageHtml);
    expect(heroMatch).not.toBeNull();
    expect(heroMatch![0]).toMatch(/<a\b[^>]*href="#homes"[^>]*>[\s\S]*Find a home[\s\S]*<\/a>/);
    expect(heroMatch![0]).not.toMatch(/<button\b[^>]*>[\s\S]*Find a home[\s\S]*<\/button>/);
  });
});
