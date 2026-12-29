"use client";

import { useEffect, useRef } from "react";
import { getElementScrollTop, getHostScrollY } from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { GOALS, STEP_PITCH } from "../savings/plan";
import { cover, pinned, sceneAt, SCENES, type Rect } from "./director";
import { ANGLES, basePitch, nearestCell } from "./lattice";
import { clamp, lerp, lerpLog, smooth, span } from "./math";
import { canUseWorker, openInWorker, openOnPage, type PressHandle } from "./openPress";
import type { Sheet, Slot } from "./press";
import { change, purchaseAt } from "./purchases";
import { stage } from "./stage";
import { storyFrame } from "./story";

const BASE = "/templates/fleck";
const WORD_RATIO = 2.75;

/** The two plates that are drawn here rather than photographed: a plain gradient, and the wordmark. */
function drawnPlate(width: number, height: number, draw: (ctx: CanvasRenderingContext2D, plane: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height * 3;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, width, height * 3);
  for (let plane = 0; plane < 3; plane++) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, plane * height, width, height);
    ctx.clip();
    ctx.translate(0, plane * height);
    draw(ctx, plane);
    ctx.restore();
  }
  return canvas;
}

function ramp(ctx: CanvasRenderingContext2D, x: number, y: number, stops: [number, number][]) {
  const g = ctx.createLinearGradient(0, 0, x, y);
  stops.forEach(([at, v]) => g.addColorStop(at, `rgb(${v * 255} ${v * 255} ${v * 255})`));
  return g;
}

const gradientPlate = () =>
  drawnPlate(8, 256, (ctx, plane) => {
    if (plane) return;
    ctx.fillStyle = ramp(ctx, 0, 256, [[0, 0], [0.42, 1], [1, 1]]);
    ctx.fillRect(0, 0, 8, 256);
  });

function wordPlate(family: string) {
  const w = 1100;
  const h = Math.round(w / WORD_RATIO);
  return drawnPlate(w, h, (ctx, plane) => {
    if (plane === 2) {
      ctx.fillStyle = ramp(ctx, w, 0, [[0, 0], [1, 1]]);
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.font = `900 expanded 100px ${family}`;
    ctx.letterSpacing = "-2.5px";
    const box = ctx.measureText("Fleck");
    const size = (w * 0.97) / (box.actualBoundingBoxLeft + box.actualBoundingBoxRight);
    // Gradients are measured in the scaled text's own units.
    const across = w / size;
    ctx.fillStyle = plane ? ramp(ctx, across, 0, [[0, 0], [0.3, 0.05], [0.75, 0.8], [1, 1]]) : ramp(ctx, across, 0, [[0, 1], [0.55, 0.95], [1, 0.04]]);
    ctx.setTransform(size, 0, 0, size, w * 0.015 + box.actualBoundingBoxLeft * size, plane * h + h * 0.96);
    ctx.fillText("Fleck", 0, 0);
    // Thin the ink towards the top, so the letters dissolve into dots.
    ctx.setTransform(1, 0, 0, 1, 0, plane * h);
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = ramp(ctx, 0, h, [[0, 0.05], [0.3, 0.3], [0.8, 1], [1, 1]]);
    ctx.fillRect(0, 0, w, h);
  });
}

/** Resolves when the browser has nothing better to do, or after `timeout` milliseconds. */
const idle = (timeout: number) =>
  new Promise<void>((done) => ("requestIdleCallback" in window ? window.requestIdleCallback(() => done(), { timeout }) : setTimeout(done, 60)));

export function Print() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const holder = ref.current;
    if (!holder) return;
    const scope =
      holder.closest<HTMLElement>('[data-ol-template="fleck"], .ol-fleck') ??
      document.documentElement;
    let gone = false;
    let stop: (() => void) | undefined;
    const showStill = () => {
      stop?.();
      stop = undefined;
      scope.dataset.print = "still";
    };
    const start = (press: PressHandle) => {
      scope.dataset.print = "live"; // First, so the canvas has a size to measure.
      stop = run(press);
    };
    const startOnPage = async () => {
      stop?.();
      stop = undefined;
      try {
        const press = await openOnPage(holder, showStill);
        if (gone) press.destroy();
        else start(press);
      } catch {
        if (!gone) showStill();
      }
    };
    if (reduced) showStill();
    else if (process.env.NEXT_PUBLIC_SHOPIFY_RUNTIME !== "1" && canUseWorker()) {
      start(openInWorker(holder, () => void startOnPage(), showStill));
    } else {
      void startOnPage();
    }
    return () => {
      gone = true;
      stop?.();
      if (scope !== document.documentElement) {
        delete scope.dataset.print;
      }
    };
  }, [reduced]);

  return <div ref={ref} className="fk-print" aria-hidden="true" />;
}

/** Prints the whole page until the returned function is called. */
function run(press: PressHandle) {
  const { canvas } = press;
  const root = document.documentElement;
  let alive = true;
  let raf = 0;
  let W = 1;
  let H = 1;
  let S = 1; // The part of the screen that is always visible, whatever a phone's address bar does.
  let portrait = false;
  let pitch0 = 9;
  let tops: number[] = [];
  let heights: number[] = [];
  let pins: (HTMLElement | null)[] = [];
  let words: HTMLElement[] = [];
  let brand: HTMLElement[] = [];
  let word: HTMLElement | null = null;
  let introAt = 0;
  let sharpness = 1;
  let livePitch = stage.pitch;
  let shopInk: { data: Uint8ClampedArray; w: number; h: number } | null = null;
  const started = performance.now();
  const mouse = { x: -999, y: -999, on: 0, target: 0, moved: 0 };
  const pick = { x: 0, y: 0, r: 0, i: 0, j: 0, seen: stage.pickAnother, ready: false };

  const asked = new Set<string>();
  const loaded = new Set<string>();

  const drawn = async (name: string, plate: HTMLCanvasElement) => {
    const bitmap = await createImageBitmap(plate);
    if (!alive) return;
    press.addPlate(name, bitmap);
    loaded.add(name);
  };

  const load = async (name: string) => {
    if (name === "word") {
      const family = getComputedStyle(document.body).fontFamily;
      await document.fonts.load(`900 100px ${family}`, "Fleck");
      return drawn("word", wordPlate(family));
    }
    const wasPortrait = portrait;
    const file = name === "sea" || name === "shop" ? `${name}-${portrait ? "tall" : "wide"}` : `goal-${name}`;
    const res = await fetch(`${BASE}/${file}.webp`);
    if (!res.ok) throw new Error(`Fleck: ${file} did not load`);
    const bitmap = await createImageBitmap(await res.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
    if (!alive || wasPortrait !== portrait) return bitmap.close();
    if (name === "shop") {
      // A small readable copy, so the page knows which dots carry ink.
      const small = document.createElement("canvas");
      small.width = 160;
      small.height = Math.round((160 * bitmap.height) / bitmap.width);
      const ctx = small.getContext("2d", { willReadFrequently: true })!;
      ctx.drawImage(bitmap, 0, 0, small.width, small.height);
      shopInk = { data: ctx.getImageData(0, 0, small.width, small.height).data, w: small.width, h: small.height };
    }
    press.addPlate(name, bitmap);
    loaded.add(name);
  };

  /** Loads a plate once. Whatever is on screen asks for its own, so it never waits in line. */
  const want = async (name: string) => {
    if (asked.has(name) || name === "gradient") return;
    asked.add(name);
    await load(name).catch(() => {
      // Try again in a moment, not on every frame.
      setTimeout(() => asked.delete(name), 3000);
    });
  };

  /** Fetches the rest quietly, one at a time, once the first picture has printed. */
  const stockUp = async () => {
    await new Promise((done) => setTimeout(done, 2600));
    for (const name of [...GOALS.map((g) => g.id), "shop", "word"]) {
      await idle(400);
      if (alive) await want(name);
    }
  };

  const fit = () => press.resize(W, H, Math.max(0.75, sharpness * Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(4.6e6 / (W * H)))), pitch0 * STEP_PITCH[0]);

  const measure = () => {
    const w = canvas.clientWidth || root.clientWidth;
    const h = canvas.clientHeight || root.clientHeight;
    const wasPortrait = portrait;
    if (w !== W || h !== H) {
      W = w;
      H = h;
      portrait = W / H < 0.8;
      pitch0 = basePitch(W);
      fit();
      pick.ready = false;
    }
    S = document.querySelector<HTMLElement>(".fk-stage")?.clientHeight ?? H;
    const sections = SCENES.map((id) => document.querySelector<HTMLElement>(`[data-scene="${id}"]`)!);
    tops = sections.map((el) => getElementScrollTop(el));
    heights = sections.map((el) => el.offsetHeight);
    pins = sections.map((el) => el.querySelector<HTMLElement>(".fk-stage, .fk-pin"));
    words = [...document.querySelectorAll<HTMLElement>("[data-clear='words']")];
    brand = [...document.querySelectorAll<HTMLElement>("[data-clear='brand']")];
    word = document.querySelector<HTMLElement>(".fk-word");
    if (wasPortrait !== portrait) {
      // These two have a crop for each shape of screen.
      for (const name of ["sea", "shop"]) asked.delete(name);
      shopInk = null;
    }
  };

  const rectOf = (scene: number, y: number): Rect => {
    switch (SCENES[scene]) {
      case "story":
        return portrait ? cover(600 / 1067, W, H, 0.5, 0.7) : cover(16 / 9, W, H, 0.96, 1);
      case "dots":
        return portrait ? cover(600 / 1067, W, H, 0.5, 1) : cover(16 / 9, W, H, 0.9, 1);
      case "goals": {
        const size = portrait ? Math.min(W * 1.08, S * 0.48) : Math.min(W * 0.62, S * 1.16);
        return portrait ? { x: (W - size) / 2, y: 28, w: size, h: size } : { x: W * 1.03 - size, y: (S - size) / 2, w: size, h: size };
      }
      case "terms": {
        const q = span(y, tops[3] - S, tops[3] + heights[3] - S);
        // Solid behind the words by the time they are pinned, with the fade left along the top.
        return { x: 0, y: lerp(S * 1.05, -S * 0.72, smooth(Math.min(1, q * 1.9))), w: W, h: S * 2.8 };
      }
      default: {
        const r = word?.getBoundingClientRect();
        return r ? { x: r.x, y: r.y, w: r.width, h: r.width / WORD_RATIO } : { x: 0, y: S, w: W, h: W / WORD_RATIO };
      }
    }
  };

  const inkAt = (rect: Rect, x: number, y: number) => {
    if (!shopInk) return 0;
    const u = Math.floor(clamp((x - rect.x) / rect.w, 0, 0.999) * shopInk.w);
    const v = Math.floor((clamp((y - rect.y) / rect.h, 0, 0.999) / 3) * shopInk.h);
    return shopInk.data[(v * shopInk.w + u) * 4] / 255;
  };

  const scenePitch = (scene: number) => pitch0 * [1, livePitch, 1.8, 2.3, 1.05][scene];

  const draw = (now: number) => {
    raf = requestAnimationFrame(draw);
    if (document.hidden) return;
    const y = getHostScrollY();
    const { from, to, mix } = sceneAt(y, tops, S);
    const here = mix > 0.5 ? to : from;
    const time = (now - started) / 1000;

    livePitch += (stage.pitch - livePitch) * 0.11;
    mouse.on += (mouse.target - mouse.on) * 0.12;

    // The opening story.
    const centre = { x: W / 2, y: S / 2 };
    // One real dot of the picture, out where the sun's glow thins.
    const sea = rectOf(0, y);
    const dot = nearestCell(sea.x + sea.w * (portrait ? 0.25 : 0.552), sea.y + sea.h * (portrait ? 0.5 : 0.47), pitch0, ANGLES.orange, W, H);
    const small = pitch0 * 0.95;
    const big = Math.min(W, S) * (portrait ? 0.29 : 0.25);
    const f = storyFrame(pinned(y, tops[0], heights[0], S), small, big);
    const eased = { x: lerp(dot.x, centre.x, f.close), y: lerp(dot.y, centre.y, f.close) };
    if (from === 0) stage.onStory?.({ frame: f, dot, centre, radius: big, portrait });

    const slot = (scene: number): Slot => {
      const id = SCENES[scene];
      const plate = id === "story" ? "sea" : id === "goals" ? GOALS[stage.goal].id : id === "dots" ? "shop" : id === "terms" ? "gradient" : "word";
      const reveal = id === "story" ? f.reveal : 1;
      return { plate, rect: rectOf(scene, y), reveal };
    };
    let a = slot(from);
    let b = slot(to);
    let blend = mix;
    void want(a.plate);
    void want(b.plate);
    // The first picture starts printing on the first frame that can show it. After a reload that may be any section's.
    if (!introAt && press.ready() && loaded.has((here === to ? b : a).plate)) introAt = now;
    if (here > 0 || f.count > 0) void want(slot(Math.min(here + 1, SCENES.length - 1)).plate);

    // Swapping goals happens on its own clock.
    const swap = span(now - stage.goalAt, 0, 1100);
    if (from === to && SCENES[from] === "goals" && swap < 1) {
      a = { ...a, plate: GOALS[stage.lastGoal].id };
      blend = smooth(swap);
    }

    // The visitor's own first dot: it falls, lands, and the wordmark is printed again around it.
    const since = stage.droppedAt ? (now - stage.droppedAt) / 1000 : Infinity;
    if (SCENES[to] === "close" && since < 3.2) {
      const reveal = span(since, 0.75, 3);
      if (from === to) a = { ...a, reveal };
      b = { ...b, reveal };
    }

    let solo: Sheet["solo"] = null;
    let spot: Sheet["spot"] = null;
    if (from === 0 && mix < 0.25) solo = { ...eased, r: f.radius * smooth(span(now - introAt, 500, 1300)) * (1 - mix * 4) };
    else if (since < 1.2) {
      const t = Math.min(1, since / 0.75);
      const land = rectOf(4, y);
      solo = { x: W / 2, y: lerp(-40, land.y + land.h * 0.5, t * t), r: pitch0 * 2.4 * (1 - span(since, 0.8, 1.2)) };
    }

    // Pick out the dot under the pointer, or a new one when asked.
    const pitch = lerpLog(scenePitch(from), scenePitch(to), mix);
    const picking = SCENES[here] === "dots" && y > tops[2] - 2 && y < tops[2] + Math.max(2, heights[2] - S);
    if (picking && shopInk) {
      const rect = rectOf(2, y);
      const choose = (x: number, yy: number) => {
        const cell = nearestCell(x, yy, pitch, ANGLES.orange, W, H);
        if (inkAt(rect, cell.x, cell.y) < 0.12) return false;
        if (cell.i !== pick.i || cell.j !== pick.j) pick.r *= 0.5;
        Object.assign(pick, { i: cell.i, j: cell.j, x: cell.x, y: cell.y, ready: true });
        return true;
      };
      if (pick.seen !== stage.pickAnother || !pick.ready) {
        pick.seen = stage.pickAnother;
        for (let n = 0; n < 60; n++) if (choose(W * (portrait ? 0.15 + Math.random() * 0.6 : 0.42 + Math.random() * 0.42), S * (0.52 + Math.random() * 0.32))) break;
        if (pick.ready) stage.ripple(pick.x, pick.y);
      } else if (now - mouse.moved < 120) choose(mouse.x, mouse.y);
      const cell = nearestCell(pick.x, pick.y, pitch, ANGLES.orange, W, H);
      pick.x = cell.x;
      pick.y = cell.y;
      pick.r += (pitch * 1.05 - pick.r) * 0.16;
      if (pick.ready) {
        solo = { x: pick.x, y: pick.y, r: pick.r };
        spot = { x: pick.x, y: pick.y, r: pick.r * 2.5 };
      }
    }
    if (from >= 1 && to <= 3) {
      const { what, price } = purchaseAt(pick.i, pick.j);
      stage.onPicked?.({ x: pick.x, y: pick.y, what, cents: change(price), shown: picking && pick.ready });
    }

    // Words leave before the next picture arrives, and dots keep clear of the ones that stay.
    pins.forEach((pin, i) => {
      if (!pin || i > to || i < from - 1) return;
      const leave = span(y + S - tops[i + 1], S * 0.03, S * 0.2).toFixed(3);
      if (pin.dataset.leave === leave) return;
      pin.dataset.leave = leave;
      pin.style.setProperty("--leave", leave);
    });
    const raining = from === 0 && f.count > 0;
    const under = raining || (from === 0 && f.zoom > 1.02);
    const clear = SCENES[here] === "terms" || (from === 0 && !under && mix === 0) ? [] : [...words, ...(under ? brand : [])].flatMap((el) => {
      const r = el.getBoundingClientRect();
      return r.width && r.bottom > 0 && r.top < H ? [{ x: r.x, y: r.y, w: r.width, h: r.height }] : [];
    });

    press.print({
      clear,
      spot,
      a,
      b,
      mix: blend,
      pitch,
      zoom: from === 0 ? f.zoom : 1,
      focus: dot,
      focusTo: from === 0 && f.zoom > 1 ? eased : dot,
      others: from === 0 ? f.others : 1,
      solo,
      pointer: { x: mouse.x, y: mouse.y, on: from === 0 && f.close > 0 ? mouse.on * (1 - f.close) : mouse.on },
      ripples: stage.ripples.map((r) => {
        const age = (now - r.at) / 1000;
        return { x: r.x, y: r.y, age, strength: Math.max(0, 1 - age / 1.3) };
      }),
      time,
      intro: introAt ? span(now - introAt, 0, 1700) : 0,
      wave: from === 0 ? 1 : lerp([1, 0.5, 0, 0.8, 0.8][from], [1, 0.5, 0, 0.8, 0.8][to], mix),
    });
  };

  const move = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.target = 1;
    mouse.moved = performance.now();
  };
  const leave = () => (mouse.target = 0);
  const down = (e: PointerEvent) => {
    stage.ripple(e.clientX, e.clientY);
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.moved = performance.now();
  };

  // A screen that can't keep up gets a slightly softer print instead of a jerky one.
  press.onSlow = () => {
    if (sharpness < 0.5) return;
    sharpness *= 0.75;
    fit();
  };
  measure();
  void drawn("gradient", gradientPlate());
  void stockUp();
  raf = requestAnimationFrame(draw);
  const watch = new ResizeObserver(measure);
  watch.observe(document.body);
  window.addEventListener("resize", measure);
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down, { passive: true });
  document.addEventListener("pointerleave", leave);
  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    watch.disconnect();
    window.removeEventListener("resize", measure);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", down);
    document.removeEventListener("pointerleave", leave);
    press.destroy();
  };
}
