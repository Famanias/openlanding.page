"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { fits, HOMES, type Home, type Need } from "../homes";
import { glideTo, startScroll } from "../motion/scroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import type { Frame, QuiltScene } from "../quilt/scene";
import { SILENT, STILL } from "../still";
import { Button } from "../ui/Button";
import { Cards, Rows } from "../ui/List";
import { Needs } from "../ui/Needs";
import { Back, Front, tel } from "../ui/Sides";
import { shotAt } from "./camera";
import { AT, clamp, LENGTH, mix, momentAt, ramp } from "./timeline";
import { BACK, FRONT, settle, showsBack } from "./turn";

const BASE = "/templates/kivver";
/** This many frames in a row slower than 45 per second, and the picture gets simpler. */
const PATIENCE = 10;
/** Milliseconds for one frame, above which the page shows pictures instead. */
const TOO_SLOW = 420;
const TITLE = "See both sides";
const NEW = HOMES.length;
/** Where each home's name goes when the quilt is laid out. */
const place = (h: Home): [number, number] => [h.at[0] - 6, h.at[1] - 5];

type Spring = { v: number; s: number };
const spring = (p: Spring, goal: number, dt: number, stiff: number, damp: number) => {
  p.s += ((goal - p.v) * stiff - p.s * damp) * dt;
  p.v += p.s * dt;
};

export function Stage() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const spots = useRef<(HTMLButtonElement | null)[]>([]);
  const scene = useRef<QuiltScene | null>(null);
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<"poster" | "live" | "still">("poster");
  const effectiveMode = reduced ? "still" : mode;
  const [needs, setNeeds] = useState<Need[]>(["steps"]);
  const [free, setFree] = useState(false);
  const [chosen, setChosen] = useState(0);
  const [back, setBack] = useState(false);
  const [list, setList] = useState(false);
  const [pulled, setPulled] = useState(false);
  const wish = useRef({ needs, free, chosen });
  const hand = useRef({ turn: 0, goal: 0, held: false, story: 0, pull: null as null | { x: number; z: number; px: number; py: number; id: number }, tug: [0, 0] as [number, number], mouse: null as null | { x: number; y: number }, moved: 0, thumps: [] as { x: number; z: number; k: number }[], last: 0, u: 0 });

  const found = useMemo(() => HOMES.filter((h) => fits(h, needs, free)), [needs, free]);
  useEffect(() => {
    wish.current = { needs, free, chosen };
    hand.current.last = performance.now();
  }, [needs, free, chosen]);
  const toggle = useCallback((n: Need) => setNeeds((now) => (now.includes(n) ? now.filter((x) => x !== n) : [...now, n])), []);

  const goTo = useCallback((u: number, seconds?: number) => {
    const box = track.current!;
    if (effectiveMode === "still" || box.dataset.mode === "still") return document.getElementById(u === AT.sew ? "your-home" : "homes")?.scrollIntoView();
    const from = hand.current.u;
    glideTo(box.offsetTop + u * stage.current!.offsetHeight, seconds ?? clamp(Math.abs(u - from) * 0.55, 1.1, 3.2));
  }, [effectiveMode]);
  const choose = useCallback((i: number) => {
    setChosen(i);
    setList(false);
    hand.current.goal = hand.current.u > 4.2 && hand.current.u < 6.8 ? settle(hand.current.story + hand.current.goal, false) - hand.current.story : 0;
    if (hand.current.u < 4.5 || hand.current.u > 5.1) goTo(AT.hold);
  }, [goTo]);
  const flip = useCallback((toBack?: boolean) => {
    const h = hand.current;
    const now = h.story + h.goal;
    h.goal = settle(now, toBack ?? !showsBack(now)) - h.story;
    h.last = performance.now();
  }, []);

  useEffect(() => {
    if (reduced) return;
    setMode("poster");
    delete track.current?.dataset.why;
    const box = stage.current!;
    let cancelled = false, raf = 0, visible = true, vw = 1, vh = 1, u = -1, last = 0, slow = 0, drawn = "", quiet = 0;
    let train = 0, facing = false, live = false, above = 0.47, room = 0.47, looked = 0;
    const puff = Array.from({ length: NEW + 1 }, () => ({ v: 1, s: 0 }) as Spring);
    const pins = HOMES.map(() => ({ v: 0, s: 0 }) as Spring);
    const puffs = new Float32Array(24).fill(1);
    const pinned = new Float32Array(HOMES.length);
    const tug = [{ v: 0, s: 0 }, { v: 0, s: 0 }] as Spring[];
    const grip = { x: 0, z: 0 };
    const press = { x: 0, z: 0, k: 0 };
    const sway: [number, number] = [0, 0];
    const at: [number, number] = place(HOMES[0]);
    let inHand = { home: 0, k: 1, turn: 0 };
    let leaving: { home: number; k: number; turn: number } | null = null;
    const stopScroll = startScroll();
    const layers = Object.fromEntries([...box.querySelectorAll<HTMLElement>("[data-layer]")].map((el) => [el.dataset.layer!, el]));
    const card = layers.card.querySelector<HTMLElement>(".kv-card")!;
    // Styles are written only when they change, each on the smallest element that needs it.
    const written = new Map<HTMLElement, Record<string, string>>();
    const put = (el: HTMLElement, name: string, value: string) => {
      let known = written.get(el);
      if (!known) written.set(el, (known = {}));
      if (known[name] === value) return;
      known[name] = value;
      el.style.setProperty(name, value);
    };
    const fade = (name: string, k: number, slide: number) => {
      const el = layers[name];
      put(el, "visibility", k > 0.01 ? "visible" : "hidden");
      put(el, "opacity", k > 0.01 ? k.toFixed(3) : "0");
      put(el, "transform", k > 0.01 ? `translate3d(0,${((1 - k) * slide).toFixed(1)}px,0)` : "none");
    };
    const measure = () => {
      vw = box.clientWidth;
      vh = box.clientHeight;
      scene.current?.resize(vw, vh);
      drawn = "";
    };

    const step = (dt: number): Frame => {
      const s = scene.current!;
      const h = hand.current;
      const m = momentAt(u);
      const aspect = vw / vh;
      const now = performance.now();

      /* which homes stand up */
      const w = wish.current;
      const sorted = u > 1.35 && m.room < 0.2;
      HOMES.forEach((home, i) => {
        const up = !sorted || fits(home, w.needs, w.free) || (i === w.chosen && m.held > 0.01);
        const p = puff[i];
        const before = p.v;
        // They rise one after the other, from the middle outwards.
        const [x, z] = place(home);
        const wait = p.v > 0.5 === up ? 1 : clamp(1.15 - Math.hypot(x, z) * 0.09);
        spring(p, up ? 1 : 0, dt * wait, up ? 95 : 60, up ? 9.5 : 13);
        if (p.v < 0) { p.v = 0; p.s = 0; }
        if (up && before < 0.8 && p.v >= 0.8) s.cloth.thump(x, z, -0.55, 0.4);
        spring(pins[i], m.find > 0.4 && fits(home, w.needs, w.free) ? 1 : 0, dt * wait, 130, 13);
        puffs[i] = p.v;
        pinned[i] = Math.max(0, pins[i].v);
      });
      const sewn = ramp(m.sew, 0.35, 0.98);
      spring(puff[NEW], sewn, dt, 160, 15);
      puffs[NEW] = Math.max(0, puff[NEW].v);

      /* the visitor pulls the quilt */
      const reach = 1.25;
      const length = Math.hypot(h.tug[0], h.tug[1]);
      const soft = length ? (reach * Math.tanh(length / reach)) / length : 0;
      const goal = h.pull ? [h.tug[0] * soft, h.tug[1] * soft] : [0, 0];
      tug.forEach((t, i) => spring(t, goal[i] * m.free, dt, h.pull ? 210 : 260, h.pull ? 21 : 11));
      if (h.pull) { grip.x = h.pull.x; grip.z = h.pull.z; }
      for (const t of h.thumps.splice(0)) s.cloth.thump(t.x, t.z, t.k, t.k > 0 ? 0.9 : 0.4);
      const strong = Math.hypot(tug[0].v, tug[1].v);
      const pulling = strong > 0.004 || Math.abs(tug[0].s) + Math.abs(tug[1].s) > 0.02;
      const under = h.mouse && !h.pull && m.free > 0.5 && u < 3.4 ? s.under(h.mouse.x, h.mouse.y) : null;
      if (under) { press.x += (under.x - press.x) * (press.k < 0.05 ? 1 : 1 - Math.exp(-dt * 14)); press.z += (under.z - press.z) * (press.k < 0.05 ? 1 : 1 - Math.exp(-dt * 14)); }
      press.k += ((under ? 1 : 0) - press.k) * (1 - Math.exp(-dt * 6));
      if (press.k < 0.01) press.k = 0;
      put(layers.title, "--tug", (tug[0].v * 0.8).toFixed(3));

      /* the patch in the hand */
      h.story = mix(FRONT, BACK, m.turn);
      if (!h.held && now - quiet > 260 && m.held > 0.9) h.goal = settle(h.story + h.goal) - h.story;
      if (m.held < 0.02) h.goal = h.turn = 0;
      h.turn += (h.goal - h.turn) * (1 - Math.exp(-dt * (h.held ? 20 : 6.5)));
      if (Math.abs(h.goal - h.turn) < 0.0008) h.turn = h.goal;
      if (w.chosen !== inHand.home) {
        leaving = m.held > 0.05 ? { ...inHand } : null;
        inHand = { home: w.chosen, k: m.held > 0.05 ? 0 : 1, turn: 0 };
      }
      inHand.k = Math.min(1, inHand.k + dt / 1.05);
      inHand.turn = h.story + h.turn;
      if (leaving && (leaving.k -= dt / 0.85) <= 0) { s.cloth.thump(...place(HOMES[leaving.home]), -0.8, 0.5); leaving = null; }
      const [cx, cz] = place(HOMES[w.chosen]);
      const follow = m.held > 0.05 ? 1 - Math.exp(-dt * 3.6) : 1;
      at[0] += (cx - at[0]) * follow;
      at[1] += (cz - at[1]) * follow;
      const aimed = h.mouse && m.held > 0.5 && !h.held ? [(h.mouse.x / vw) * 2 - 1, (h.mouse.y / vh) * 2 - 1] : [0, 0];
      const idle = m.held > 0.05 && now - h.last < 14000 ? Math.sin(now * 0.0009) * 0.28 : 0;
      sway[0] += (aimed[0] + idle - sway[0]) * (1 - Math.exp(-dt * 4));
      sway[1] += (aimed[1] + idle * 0.5 - sway[1]) * (1 - Math.exp(-dt * 4));

      if (m.card > 0.01 && now - looked > 400) {
        // The card can grow, and the bar under it can be closed.
        looked = now;
        above = card.offsetTop / vh;
      }
      room += (above - room) * (1 - Math.exp(-dt * 6));
      const shot = shotAt(u, aspect, at, room);
      return {
        ...shot, eye: v3.set(...shot.eye), look: v3b.set(...shot.look), dt, train,
        hills: m.hills, puff: puffs, pins: pinned,
        out: m.held > 0 ? [{ ...inHand, k: m.held * inHand.k }, leaving && { ...leaving, k: leaving.k * m.held }] : [null, null],
        sew: m.sew, room: m.room, haze: m.haze, wash: m.wash, focus: m.focus, blur: m.blur, lamp: 0.12 + ramp(u, 9, 10.5) * 0.25,
        pull: pulling ? { x: grip.x, z: grip.z, dx: tug[0].v, dy: Math.max(-0.25, tug[1].v), dz: -tug[1].v * 0.18 } : null,
        press: press.k ? press : null, sway,
      };
    };

    const page = () => {
      const s = scene.current!;
      const m = momentAt(u);
      fade("title", m.title, -vh * 0.12);
      fade("find", m.find, 60);
      fade("card", m.card, 40);
      fade("provider", m.provider, 40);
      fade("ready", m.ready, 40);
      put(box, "--held", m.held.toFixed(2));
      box.dataset.scene = m.title > 0.5 ? "top" : m.find > 0.5 ? "find" : m.card > 0.5 ? "hold" : m.provider > 0.5 ? "sew" : m.ready > 0.5 ? "ready" : "";
      const showing = showsBack(hand.current.story + hand.current.turn);
      if (showing !== facing) setBack((facing = showing));
      HOMES.forEach((_, i) => {
        const el = spots.current[i];
        if (!el) return;
        const on = m.find > 0.5 && puffs[i] > 0.4;
        put(el, "visibility", on ? "visible" : "hidden");
        if (!on) return;
        const p = s.spot(i, 0.45);
        const size = clamp(330 / p.away, 26, 66);
        put(el, "transform", `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0)`);
        put(el, "--size", `${size.toFixed(0)}px`);
      });
    };

    const tick = (time: number) => {
      raf = visible ? requestAnimationFrame(tick) : 0;
      const s = scene.current;
      if (!s) return;
      const took = Math.max(0, time - last);
      const dt = Math.min(took / 1000, 0.04);
      last = time;
      const goal = clamp(-track.current!.getBoundingClientRect().top / vh, 0, LENGTH);
      const before = u;
      u = u < 0 || Math.abs(goal - u) > 3 ? goal : u + (goal - u) * (1 - Math.exp(-dt * 12));
      if (Math.abs(goal - u) < 0.0003) u = goal;
      const h = hand.current;
      const moved = before < 0 ? 0 : Math.abs(u - before);
      if (moved > 0.0004) {
        quiet = h.last = time;
        // Scrolling on takes the story up again where it was.
        if (!h.held) h.goal *= Math.exp(-moved * 3.2);
      }
      h.u = u;
      // The train runs while somebody is here, and rests when nothing has happened for a while.
      if (time - h.last < 14000) train += dt;
      const f = step(dt);
      const state = [u, train, f.sway[0].toFixed(3), f.sway[1].toFixed(3), h.turn.toFixed(4), s.cloth.moving ? time : 0, f.pull ? time : 0, press.k ? press.x + press.z + press.k : 0, ...puff.map((p) => p.v.toFixed(3)), ...pins.map((p) => p.v.toFixed(3)), at[0].toFixed(3), at[1].toFixed(3), room.toFixed(3), inHand.k, leaving?.k ?? 0].join();
      if (state === drawn) { slow = 0; return; }
      drawn = state;
      slow = took > 22 && took < 400 ? slow + 1 : Math.max(0, slow - 2);
      if (slow >= PATIENCE && s.level < 3) { s.setLevel(s.level + 1); slow = -30; box.dataset.level = String(s.level); }
      s.render(f);
      page();
    };

    let v3: import("three").Vector3, v3b: import("three").Vector3;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && live && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    const ro = new ResizeObserver(measure);
    let failed = false;
    const clearGesture = () => {
      hand.current.pull = null;
      hand.current.held = false;
      hand.current.tug = [0, 0];
      hand.current.mouse = null;
      delete box.dataset.grab;
    };
    const fail = (why: string) => {
      if (cancelled || failed) return;
      failed = true;
      cancelAnimationFrame(raf);
      raf = 0;
      live = false;
      clearGesture();
      scene.current?.dispose();
      scene.current = null;
      stopScroll();
      written.forEach((names, el) => Object.keys(names).forEach((n) => el.style.removeProperty(n)));
      track.current!.dataset.why = why;
      setMode("still");
    };
    const lost = (e: Event) => { e.preventDefault(); fail("lost"); };
    const surface = canvas.current!;
    surface.addEventListener("webglcontextlost", lost);

    void (async () => {
      if (!document.createElement("canvas").getContext("webgl2")) return fail("unsupported");
      try {
        const style = getComputedStyle(box);
        const fonts = { display: style.getPropertyValue("--font-kv-display").trim() || "serif", text: style.getPropertyValue("--font-kv-text").trim() || "sans-serif" };
        const [{ createScene }, { Vector3 }] = await Promise.all([import("../quilt/scene"), import("three"), document.fonts.load(`40px ${fonts.display}`).catch(() => []), document.fonts.load(`600 40px ${fonts.text}`).catch(() => [])]);
        if (cancelled || failed) return;
        v3 = new Vector3();
        v3b = new Vector3();
        const small = Math.min(window.innerWidth, window.innerHeight) < 600;
        const made = await createScene(surface, { small, fonts });
        if (cancelled || failed) return made.dispose();
        scene.current = made;
        measure();
        await made.compile();
        if (cancelled || failed) return;
        // One look at the quilt from above and one at the start: the speed of this machine is known then.
        const goal = clamp(-track.current!.getBoundingClientRect().top / vh, 0, LENGTH);
        u = 2.4;
        const first = made.time(step(0));
        u = 0;
        made.time(step(0));
        if (first > 2500) throw new Error("slow");
        const speed = Math.min(...[0, 0.02, 0].map((v) => { u = v; return made.time(step(0.001)); }));
        if (speed > TOO_SLOW) throw new Error("slow");
        if (cancelled || failed) return;
        made.setLevel(speed > 60 ? 3 : speed > 34 ? 2 : speed > 20 || small ? 1 : 0);
        box.dataset.level = String(made.level);
        u = goal;
        ro.observe(box);
        io.observe(track.current!);
        hand.current.last = last = performance.now();
        live = true;
        raf ||= requestAnimationFrame(tick);
        setMode("live");
      } catch (error) {
        if (cancelled || failed) return;
        const why = error instanceof Error && error.message === "slow" ? "slow" : "error";
        if (why === "error" && process.env.NODE_ENV !== "production") console.error(error);
        fail(why);
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearGesture();
      stopScroll();
      surface.removeEventListener("webglcontextlost", lost);
      io.disconnect();
      ro.disconnect();
      written.forEach((names, el) => Object.keys(names).forEach((n) => el.style.removeProperty(n)));
      scene.current?.dispose();
      scene.current = null;
    };
  }, [reduced]);

  /* ---- hands on the cloth ---- */
  const local = (e: PointerEvent) => { const r = stage.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const down = (e: PointerEvent) => {
    if (e.button || !scene.current || (e.target as HTMLElement).closest("a,button,input,label,.kv-panel")) return;
    const h = hand.current, p = local(e);
    h.moved = 0;
    h.last = performance.now();
    if (h.u > 4.2 && h.u < 6.9) {
      h.held = true;
      h.pull = null;
      h.mouse = p;
    } else if (h.u < 3.6) {
      const g = scene.current.under(p.x, p.y);
      if (!g) return;
      h.pull = { ...g, px: p.x, py: p.y, id: e.pointerId };
      h.tug = [0, 0];
    } else return;
    if (e.pointerType === "mouse") e.currentTarget.setPointerCapture(e.pointerId);
    stage.current!.dataset.grab = "true";
  };
  const move = (e: PointerEvent) => {
    const h = hand.current, p = local(e);
    h.last = performance.now();
    if (h.held && h.mouse) {
      h.goal += ((p.x - h.mouse.x) / Math.min(520, window.innerWidth)) * Math.PI * 1.15;
      h.moved += Math.abs(p.x - h.mouse.x);
      h.mouse = p;
    } else if (h.pull && h.pull.id === e.pointerId) {
      const shot = scene.current?.camera;
      const metre = shot ? (Math.tan((shot.fov * Math.PI) / 360) * 2 * Math.hypot(shot.position.x - h.pull.x, shot.position.y, shot.position.z - h.pull.z)) / stage.current!.offsetHeight : 0.005;
      h.tug = [(p.x - h.pull.px) * metre * 1.25, (h.pull.py - p.y) * metre * 1.25];
      h.moved = Math.max(h.moved, Math.hypot(p.x - h.pull.px, p.y - h.pull.py));
      if (h.moved > 30 && !pulled) setPulled(true);
    } else if (e.pointerType === "mouse") h.mouse = p;
  };
  const up = (e: PointerEvent) => {
    const h = hand.current;
    if (h.pull) {
      const s = scene.current;
      const strength = Math.min(1.2, Math.hypot(...h.tug));
      if (s) {
        if (h.moved < 6 && e.type === "pointerup") {
          // A tap: on a house it is picked up, on the cloth it leaves a ripple.
          const p = local(e);
          let best = -1, near = 1e9;
          HOMES.forEach((_, i) => { const pt = s.spot(i, 0.5); const d = Math.hypot(pt.x - p.x, pt.y - p.y) * pt.away; if (d < near) { near = d; best = i; } });
          if (near < 260) choose(best);
          else h.thumps.push({ x: h.pull.x, z: h.pull.z, k: -1.6 });
        } else h.thumps.push({ x: h.pull.x, z: h.pull.z, k: strength * 2.6 });
      }
      h.pull = null;
    }
    h.held = false;
    if (e.pointerType !== "mouse") h.mouse = null;
    delete stage.current!.dataset.grab;
  };

  const home = HOMES[chosen];
  const next = (way: number) => {
    const from = found.length ? found : HOMES;
    const i = from.indexOf(home);
    choose(HOMES.indexOf(from[(i + way + from.length) % from.length]));
  };
  const count = `${found.length} ${found.length === 1 ? "home fits" : "homes fit"}`;

  return (
    <>
      <section ref={track} className="kv-track" data-mode={effectiveMode} style={{ "--length": LENGTH + 1 } as CSSProperties} aria-label="The quilt">
        {effectiveMode === "still" && <style>{STILL}</style>}
        <noscript><style>{STILL + SILENT}</style></noscript>
        <div ref={stage} className="kv-stage" data-scene="top" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={() => { if (!hand.current.held && !hand.current.pull) hand.current.mouse = null; }}>
          <picture className="kv-poster">
            <source media="(max-aspect-ratio: 4/5)" srcSet={`${BASE}/still-tall.webp`} />
            <img src={`${BASE}/still.webp`} alt="Stuffed cloth houses on hills made of a patchwork quilt" width={1600} height={1000} fetchPriority="high" />
          </picture>
          <canvas ref={canvas} aria-hidden="true" />

          <div className="kv-layer kv-hero" data-layer="title">
            <h1 className="kv-title" aria-label={TITLE}>
              {TITLE.split(" ").map((word, w) => (
                <span key={word} className="kv-word" aria-hidden="true">
                  {[...word].map((c, i) => <span key={i} style={{ "--i": w * 4 + i } as CSSProperties}>{c}</span>)}
                </span>
              ))}
            </h1>
            <p className="kv-lead">Kentucky’s licensed care homes. Their words on the front, the record on the back.</p>
            <div className="kv-actions">
              <Button
                href="#homes"
                onClick={(e) => {
                  if (effectiveMode !== "live") return;
                  e.preventDefault();
                  goTo(AT.find);
                }}
              >
                Find a home
              </Button>
            </div>
          </div>
          <p className="kv-tug" data-done={pulled} aria-hidden="true">
            <svg viewBox="0 0 34 34" width="34" height="34"><path d="M11.5 19.5V9.200a2.2 2.2 0 0 1 4.4 0v6.3-1.800a2.2 2.2 0 0 1 4.4 0v2-1a2.2 2.2 0 0 1 4.4 0v1.700a2 2 0 0 1 4 0v5.100c0 5-3.2 8.5-8.2 8.5-3.8 0-5.7-1.6-7.5-4.700L8.2 21.200c-1.3-2.3 1.5-4 3.3-1.700Z" fill="#FFF8EC" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
            Pull the quilt
          </p>

          <div className="kv-layer kv-find" data-layer="find">
            <div className="kv-panel kv-dock">
              <h2>What must it have?</h2>
              <Needs id="live" needs={needs} free={free} toggle={toggle} setFree={setFree} />
              <p className="kv-count">
                <span aria-live="polite">{found.length ? count : "None has all of that. Take one off."}</span>
                <button type="button" aria-expanded={list} onClick={() => setList(!list)} disabled={!found.length}>{list ? "Close list" : "Show list"}</button>
              </p>
            </div>
            <div className="kv-panel kv-listing" data-open={list && found.length > 0}>
              <Rows homes={found} pick={(h) => choose(HOMES.indexOf(h))} />
            </div>
            {HOMES.map((h, i) => (
              <button key={h.name} ref={(el) => { spots.current[i] = el; }} type="button" className="kv-spot" onClick={() => choose(i)}>
                <span><b>{h.name}</b> {h.town}</span>
              </button>
            ))}
          </div>

          <div className="kv-layer kv-hold" data-layer="card">
            <article className="kv-panel kv-card" data-back={back}>
              <header>
                <h2>{home.name}</h2>
                <p className="kv-town">{home.town}</p>
              </header>
              <div className="kv-switch" role="group" aria-label="Side of the patch">
                <button type="button" aria-pressed={!back} onClick={() => flip(false)}>Their words</button>
                <button type="button" aria-pressed={back} onClick={() => flip(true)}>The record</button>
              </div>
              <div className="kv-side" key={`${home.name}${back}`} aria-live="polite">{back ? <><p className="kv-from">Straight from the inspectors’ file. The home can’t change a word of it.</p><Back home={home} /></> : <Front home={home} />}</div>
              <div className="kv-call">
                <button type="button" onClick={() => next(-1)} aria-label="Previous home"><Arrow back /></button>
                <Button href={tel(home)}>{`Call ${home.phone}`}</Button>
                <button type="button" onClick={() => next(1)} aria-label="Next home"><Arrow /></button>
              </div>
              <p className="kv-small">You call them yourself. Nobody takes a fee.</p>
            </article>
            <div className="kv-next">
              <button type="button" onClick={() => next(-1)} aria-label="Previous home"><Arrow back /></button>
              <button type="button" onClick={() => flip()} className="kv-flip">Turn it over</button>
              <button type="button" onClick={() => next(1)} aria-label="Next home"><Arrow /></button>
            </div>
          </div>

          <div className="kv-layer kv-provider" data-layer="provider">
            <div className="kv-panel kv-note">
              <h2>Run a care home?</h2>
              <p>The front is yours to write. The record stays as it is.</p>
              <div className="kv-actions"><Button href="mailto:hello@kivver.example?subject=Add%20our%20home">Add your home</Button></div>
            </div>
          </div>

          <div className="kv-layer kv-ready" data-layer="ready">
            <h2>There’s a room ready</h2>
            <div className="kv-actions"><Button onClick={() => goTo(AT.find, 3.4)}>Find a home</Button></div>
          </div>
        </div>
        <span id="find" className="kv-anchor" style={{ "--at": AT.find } as CSSProperties} />
      </section>

      <section className="kv-stills" id="homes">
        <h2>Find a home</h2>
        <Needs id="still" needs={needs} free={free} toggle={toggle} setFree={setFree} />
        <p className="kv-count" role="status">{found.length ? count : "None has all of that. Take one off."}</p>
        <Picture name="find" alt="The whole quilt from above, with a pin at every home that fits" />
        <Cards homes={HOMES} found={found} />
        <div className="kv-pair">
          <figure><Picture name="front" height={1280} alt="One patch held up, with the house standing on it" /><figcaption>The front: what the home says.</figcaption></figure>
          <figure><Picture name="back" height={1280} alt="The same patch from behind, with the record sewn on as a label" /><figcaption>The back: what is on the record.</figcaption></figure>
        </div>
        <div className="kv-still-note" id="your-home">
          <Picture name="sew" alt="A new house being sewn onto an empty patch" />
          <div>
            <h2>Run a care home?</h2>
            <p>The front is yours to write. The record stays as it is.</p>
            <div className="kv-actions"><Button href="mailto:hello@kivver.example?subject=Add%20our%20home">Add your home</Button></div>
          </div>
        </div>
        <Picture name="room" alt="The quilt lies on a made bed in a sunny room" />
        <h2>There’s a room ready</h2>
        <div className="kv-actions"><Button href="#homes">Find a home</Button></div>
      </section>
    </>
  );
}

const Picture = ({ name, alt, height = 1000 }: { name: string; alt: string; height?: number }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className="kv-picture" src={`${BASE}/still-${name}.webp`} alt={alt} width={1600} height={height} loading="lazy" />
);
const Arrow = ({ back = false }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}><path d="M4 12h15M13 5.5 19.5 12 13 18.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
