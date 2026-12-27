"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { HouseScene } from "../house/scene";
import { CLADDINGS } from "../house/cladding";
import { FEET, feetInches, MAIN, ROOMS, squareFeet, WING } from "../house/plan";
import { COVERS, HIGHEST, heightOf, LOWEST, mixRoof, pitch, points, ROOFS, roofState } from "../house/roof";
import { COVERINGS } from "../house/roofing";
import { endGlide, glideTo, jumpTo, smoothWheel } from "../motion/scroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { SILENT, STILL } from "../still";
import { Dock, type Choices } from "../ui/Dock";
import { Actions, CLOSING } from "../ui/Finale";
import { BRICKS, dollars, priceOf } from "../ui/price";
import { PROMISE, Stills } from "../ui/Stills";
import { viewAt } from "./camera";
import { AT, clamp, LENGTH, momentAt, PLAN_CUT } from "./timeline";

const BASE = "/templates/hoick";
/** This many frames in a row slower than 40 per second, and the picture gets simpler. */
const PATIENCE = 8;
/** Milliseconds for one frame, above which the page shows pictures instead. */
const TOO_SLOW = 600;
const SLOW = "too slow for live 3D";
const hasWebGL = () => Boolean(document.createElement("canvas").getContext("webgl2"));
const START: Choices = { roof: "gable", height: ROOFS.gable.height, covering: "shingle", cladding: "lap" };
/** Hours the house shows when nothing scrolls. */
const MORNING = 9.4;

type Item = { id: string; at: number; name: string; count: string; unit: string };

/** The takeoff: every line is counted in the model, and the last ones follow the visitor's choices. */
function ledger(scene: HouseScene | null, c: Choices): Item[] {
  const t = scene?.takeoff;
  const n = (v: number | undefined) => Math.round(v ?? 0).toLocaleString("en-US");
  const walls = c.cladding === "brick" ? { count: n(BRICKS), unit: "bricks" } : { count: n((t?.boards[c.cladding] ?? 0) * FEET), unit: "ft of board" };
  const cover = { shingle: "shingles", metal: "metal panels", clay: "clay tiles" }[c.covering];
  return [
    { id: "string", at: 0.05, name: "String", count: n((t?.string ?? 0) * FEET), unit: "ft of string" },
    { id: "slab", at: 0.7, name: "Slab", count: n((t?.concrete ?? 0) * 1.308), unit: "yd³ of concrete" },
    { id: "studs", at: 1.35, name: "Studs", count: n(t?.studs), unit: "studs" },
    { id: "joists", at: 2.45, name: "Joists", count: n(t?.joists), unit: "joists" },
    { id: "rafters", at: 3.75, name: "Rafters", count: n(t?.rafters), unit: "rafters" },
    { id: "sheets", at: 4.6, name: "Sheets", count: n(t?.panels), unit: "wall sheets" },
    { id: "windows", at: 5.45, name: "Glass", count: n(t?.windows), unit: "windows" },
    { id: "cover", at: 6, name: "Roof", count: n(t?.tiles), unit: cover },
    { id: "walls", at: 6.9, name: "Walls", ...walls },
  ];
}

export function Stage() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const handle = useRef<HTMLButtonElement>(null);
  const overlay = useRef<SVGSVGElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);
  const price = useRef<HTMLOutputElement>(null);
  const scene = useRef<HouseScene | null>(null);
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<"poster" | "live" | "still">("poster");
  const [choices, setChoices] = useState<Choices>(START);
  const [hour, setHour] = useState<number | null>(null);
  const [shownHour, setShownHour] = useState(MORNING);
  const [counted, setCounted] = useState(0);
  // Tiles are counted by the roof while it is laid. This asks for the new count.
  const [, recount] = useState(0);
  const wish = useRef({ choices: START, hour: null as number | null });
  const hand = useRef({ turn: 0, rise: 0, goal: 0, goalRise: 0, pull: false, last: 0 });

  const choose = useCallback((c: Partial<Choices>) => {
    wish.current.choices = { ...wish.current.choices, ...c };
    hand.current.last = performance.now();
    setChoices(wish.current.choices);
  }, []);
  const setTime = useCallback((h: number | null) => {
    wish.current.hour = h;
    hand.current.last = performance.now();
    setHour(h);
  }, []);

  useEffect(() => {
    const box = stage.current!;
    let cancelled = false;
    let raf = 0;
    let visible = true;
    let vw = 1;
    let vh = 1;
    let u = -1;
    let last = 0;
    let drawn = "";
    let slow = 0;
    let roof = roofState(START.roof);
    let covering = { now: START.covering, before: START.covering, k: 1 };
    let cladding = { now: START.cladding, before: START.cladding, k: 1 };
    let time = MORNING;
    let stir = 0;
    let phase = 0;
    let paid = 0;
    let wind = 0;
    let dark: boolean | null = null;
    let told = "";
    const stopWheel = reduced ? () => {} : smoothWheel();
    const layers = Object.fromEntries([...box.querySelectorAll<HTMLElement>("[data-layer]")].map((el) => [el.dataset.layer!, el]));
    // Styles are written only when they change, each on the smallest element that needs it.
    const written = new Map<Element, Record<string, string>>();
    const put = (el: HTMLElement | SVGElement, name: string, value: string) => {
      let known = written.get(el);
      if (!known) written.set(el, (known = {}));
      if (known[name] === value) return;
      known[name] = value;
      el.style.setProperty(name, value);
    };
    const fade = (name: string, k: number, slide = 0) => {
      const el = layers[name];
      put(el, "visibility", k > 0.01 ? "visible" : "hidden");
      if (k <= 0.01 && written.get(el)?.opacity === "0.000") return;
      put(el, "opacity", k > 0.01 ? k.toFixed(3) : "0.000");
      if (slide) put(el, "transform", `translate3d(0,${((1 - k) * slide).toFixed(1)}px,0)`);
    };

    const measure = () => {
      vw = box.clientWidth;
      vh = box.clientHeight;
      scene.current?.resize(vw, vh);
      drawn = "";
    };

    const tick = (now: number) => {
      raf = visible ? requestAnimationFrame(tick) : 0;
      const s = scene.current!;
      const took = Math.max(now - last, 0);
      const dt = Math.min(took / 1000, 0.05);
      last = now;
      const h = hand.current;
      const goal = reduced ? 0 : clamp(-track.current!.getBoundingClientRect().top / vh, 0, LENGTH);
      const before = u;
      u = u < 0 || Math.abs(goal - u) > 2.5 ? goal : u + (goal - u) * (1 - Math.exp(-dt * 11));
      if (Math.abs(goal - u) < 0.0004) u = goal;
      const moved = before < 0 ? 0 : Math.abs(u - before);
      const m = momentAt(u);
      if (reduced) {
        m.dock = 1;
        m.title = 1;
      }

      /* the visitor's hand */
      const walking = m.inside > 0.5;
      const loose = Math.exp(-moved * (walking ? 5 : 1.6));
      h.goal *= loose;
      h.goalRise *= loose;
      const follow = reduced ? 1 : 1 - Math.exp(-dt * 9);
      h.turn += (h.goal - h.turn) * follow;
      h.rise += (h.goalRise - h.rise) * follow;
      if (Math.abs(h.goal - h.turn) < 0.01) h.turn = h.goal;
      if (Math.abs(h.goalRise - h.rise) < 0.01) h.rise = h.goalRise;

      /* choices on their way */
      const w = wish.current;
      const target = roofState(w.choices.roof, w.choices.height);
      const was = roof;
      roof = reduced ? target : mixRoof(roof, target, 1 - Math.exp(-dt * (h.pull ? 16 : 5.5)));
      const gap = Math.abs(roof.height - target.height) + Math.abs(roof.hip - target.hip) + roof.line.reduce((sum, v, i) => sum + Math.abs(v - target.line[i]), 0);
      if (gap < 0.004) roof = target;
      const speed = dt ? (Math.abs(roof.height - was.height) * 0.6 + roof.line.reduce((sum, v, i) => sum + Math.abs(v - was.line[i]), 0) + Math.abs(roof.hip - was.hip)) / dt : 0;
      stir += (Math.min(1, speed * 0.55) - stir) * (1 - Math.exp(-dt * (speed > 0.05 ? 10 : 5)));
      if (stir < 0.002) stir = 0;
      phase += dt * 15 * Math.min(1, stir * 3 + 0.2);
      if (covering.now !== w.choices.covering) covering = { now: w.choices.covering, before: covering.now, k: reduced ? 1 : 0 };
      if (cladding.now !== w.choices.cladding) cladding = { now: w.choices.cladding, before: cladding.now, k: reduced ? 1 : 0 };
      covering.k = Math.min(1, covering.k + dt / 1.35);
      cladding.k = Math.min(1, cladding.k + dt / 1.5);
      if (w.hour !== null && !reduced && (m.dock < 0.02 || u > AT.walk)) setTime(null);
      const hourGoal = w.hour ?? (reduced ? MORNING : m.time);
      time = reduced || (w.hour === null && Math.abs(time - hourGoal) < 0.4) ? hourGoal : time + (hourGoal - time) * (1 - Math.exp(-dt * 7));
      if (Math.abs(time - hourGoal) < 0.003) time = hourGoal;

      // Leaves move while somebody is here, and rest when nothing has happened for a while.
      if (moved > 0.0002) h.last = now;
      wind += ((now - h.last < 7000 && !reduced ? 1 : 0) - wind) * (1 - Math.exp(-dt * 0.9));
      if (wind < 0.01) wind = 0;

      const view = viewAt(u, vw / vh, h.turn * (walking ? 1 : m.free), h.rise * (walking ? 1 : m.free));
      const state = [u, h.turn, h.rise, roof.height, roof.hip, ...roof.line, covering.now, covering.k, cladding.now, cladding.k, time, stir, wind ? now : 0, h.pull].join();
      if (state === drawn) {
        slow = 0;
        return;
      }
      drawn = state;
      slow = took > 25 && took < 400 ? slow + 1 : Math.max(0, slow - 1);
      if (slow >= PATIENCE && s.level < 3) {
        s.setLevel(s.level + 1);
        slow = 0;
      }
      s.render({
        eye: v3.set(...view.eye),
        look: v3b.set(...view.look),
        fov: view.fov,
        shift: view.shift,
        time,
        choice: { roof, covering: covering.now, coveringBefore: covering.before, cladding: cladding.now, claddingBefore: cladding.before, claddingSwap: cladding.k },
        motion: { clock: m.clock, swap: covering.k, stir, phase },
        cut: m.cut,
        strings: m.strings,
        door: m.door,
        balcony: m.balcony,
        inside: m.inside,
        wind,
      });

      if (roof === target && s.takeoff.tiles !== tiles) recount((tiles = s.takeoff.tiles));

      /* the page around the picture */
      const l = s.light;
      put(sky.current!, "--sky-top", `#${l.top.getHexString()}`);
      put(sky.current!, "--sky-edge", `#${l.edge.getHexString()}`);
      put(sky.current!, "--sky-glow", `#${l.glow.getHexString()}`);
      put(sky.current!, "--stars", l.stars.toFixed(2));
      put(sky.current!, "--clouds", (l.sky * 0.95).toFixed(2));
      const horizon = s.horizon();
      put(sky.current!, "--horizon", `${clamp(horizon, -vh, vh * 2).toFixed(1)}px`);
      const heading = s.turn();
      put(sky.current!, "--drift", `${((-heading / (Math.PI * 2)) * 260).toFixed(2)}vw`);
      // White on the night sky and on the lawn seen from above, dark green on a bright sky.
      const night = l.sky < 0.6 || horizon < vh * -0.1;
      if (night !== dark) {
        dark = night;
        box.dataset.dark = String(night);
        document.documentElement.dataset.hkDark = String(night);
      }
      fade("title", m.title);
      const lift = clamp((roof.height - LOWEST) / (HIGHEST - LOWEST)).toFixed(3);
      put(layers.title, "--lift", lift);
      if (!reduced && m.title > 0) put(layers.title, "transform", `translate3d(0,${(-(1 - m.title) * vh * 0.18).toFixed(1)}px,0)`);
      fade("intro", m.title);
      fade("plan", m.plan, 24);
      fade("build", m.build, 0);
      fade("choose", m.choose, 24);
      fade("evening", m.evening, 24);
      fade("walk", m.walk, 0);
      fade("finale", m.finale, 30);
      fade("end", m.finale);
      if (m.finale > 0) put(layers.end, "transform", `translate3d(0,${((1 - m.finale) * vh * 0.22).toFixed(1)}px,0)`);
      put(layers.end, "--lift", lift);
      fade("dock", m.dock, 60);

      /* what is counted so far */
      if (m.build > 0) {
        const n = LEDGER_AT.filter((at) => m.clock >= at).length;
        if (n !== lastCount) {
          lastCount = n;
          setCounted(n);
        }
      }
      /* the price runs to its new value */
      const due = priceOf(w.choices.roof, target, w.choices.covering, w.choices.cladding);
      paid = !paid || reduced ? due : paid + (due - paid) * (1 - Math.exp(-dt * 8));
      if (Math.abs(due - paid) < 60) paid = due;
      const text = dollars(Math.round(paid / 100) * 100);
      if (price.current && text !== told) price.current.textContent = told = text;
      const shown = Math.round(time * 4) / 4;
      if (shown !== lastHour) {
        lastHour = shown;
        if (m.dock > 0) setShownHour(shown);
      }

      /* the handle on the ridge */
      const cover = COVERS[0];
      const p = points(roof, cover);
      const top = p.reduce((a, b) => (b.y > a.y + 0.001 ? b : a), p[2]);
      const ridge = v3.set(0, cover.eave + 0.24 + top.y, top.z);
      const at = s.toScreen(ridge);
      const el = handle.current!;
      const on = reduced ? 1 : m.handle;
      put(el, "visibility", on > 0.02 ? "visible" : "hidden");
      if (on > 0.02) {
        put(el, "transform", `translate3d(${at.x.toFixed(1)}px,${at.y.toFixed(1)}px,0)`);
        put(el, "opacity", on.toFixed(2));
        drawPitch(overlay.current!, s, roof, view.eye[0] > 0 ? 1 : -1);
      }
      const above = s.toScreen(ridge.setY(ridge.y + 1));
      metre = Math.max(4, at.y - above.y);
      if (m.plan > 0) drawPlan(overlay.current!, labels.current!, s);
      put(overlay.current!, "--plan", m.plan.toFixed(2));
      put(labels.current!, "opacity", m.plan.toFixed(2));

      /* which room this is */
      if (m.walk > 0) {
        const [x, y, z] = view.eye;
        const i = ROOMS.findIndex((r, n) => n > 0 && x > r.x0 - 0.1 && x < r.x1 + 0.1 && z > r.z0 - 0.1 && z < r.z1 + 0.1 && y > r.y0 && y < r.y1 + 0.5);
        if (i > 0 && i !== lastRoom && caption.current) {
          lastRoom = i;
          caption.current.innerHTML = `<b>${ROOMS[i].name}</b> <span>${squareFeet(ROOMS[i])} sq ft</span>`;
          caption.current.getAnimations().forEach((a) => a.cancel());
          caption.current.animate([{ opacity: 0, transform: "translateY(0.6em)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
        }
      }
    };
    let tiles = 0;
    let lastCount = -1;
    let lastRoom = -1;
    let lastHour = -1;
    let v3: import("three").Vector3;
    let v3b: import("three").Vector3;

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && scene.current && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    const ro = new ResizeObserver(measure);

    void Promise.all([import("../house/scene"), import("three")])
      .then(async ([{ createHouse }, { Vector3 }]) => {
        if (cancelled) return;
        v3 = new Vector3();
        v3b = new Vector3();
        const small = Math.min(window.innerWidth, window.innerHeight) < 600;
        const made = await createHouse(canvas.current!, { small, choice: { roof, covering: "shingle", coveringBefore: "shingle", cladding: "lap", claddingBefore: "lap", claddingSwap: 1 } });
        if (cancelled) return made.dispose();
        scene.current = made;
        measure();
        await made.compile();
        if (cancelled) return;
        // One look into a room and one at the garden: shaders are ready then, and the speed is known.
        const probe = (at: number) => {
          const view = viewAt(at, vw / vh, 0, 0);
          const m = momentAt(at);
          return made.time({ eye: new Vector3(...view.eye), look: new Vector3(...view.look), fov: view.fov, shift: [0, 0], time: m.time, choice: { roof, covering: "shingle", coveringBefore: "shingle", cladding: "lap", claddingBefore: "lap", claddingSwap: 1 }, motion: { clock: m.clock, swap: 1, stir: 0, phase: 0 }, cut: m.cut, strings: 1, door: 0, balcony: 0, inside: m.inside, wind: 0 });
        };
        probe(AT.plan - 0.6);
        probe(AT.walk + 2);
        probe(0);
        const speed = Math.min(...[0.01, 0.02, 0.01, 0.02].map(probe));
        // Without a graphics chip the pictures are the better page.
        if (speed > TOO_SLOW) throw new Error(SLOW);
        made.setLevel(Math.max(made.level, speed > 45 ? 3 : speed > 26 ? 2 : speed > 15 ? 1 : 0));
        hand.current.last = performance.now();
        ro.observe(box);
        io.observe(track.current!);
        last = performance.now();
        raf ||= requestAnimationFrame(tick);
        setMode("live");
      })
      .catch((error) => {
        if (process.env.NODE_ENV !== "production") console.error(error);
        if (cancelled) return;
        scene.current?.dispose();
        scene.current = null;
        // Says whether this device can't show the house, or something broke.
        track.current!.dataset.why = error?.message === SLOW ? "slow" : hasWebGL() ? "error" : "unsupported";
        setMode("still");
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      stopWheel();
      endGlide();
      io.disconnect();
      ro.disconnect();
      scene.current?.dispose();
      scene.current = null;
      delete document.documentElement.dataset.hkDark;
    };
  }, [reduced, setTime]);

  /* ---- turning the house ---- */
  const grip = useRef<{ x: number; y: number; id: number } | null>(null);
  const grab = (e: PointerEvent) => {
    if (e.button || (e.target as HTMLElement).closest("a,button,input,label,.hk-dock")) return;
    grip.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    if (e.pointerType === "mouse") e.currentTarget.setPointerCapture(e.pointerId);
    stage.current!.dataset.grabbed = "true";
  };
  const drag = (e: PointerEvent) => {
    const g = grip.current;
    if (!g || g.id !== e.pointerId) return;
    const h = hand.current;
    h.goal = clamp(h.goal - ((e.clientX - g.x) / window.innerWidth) * 130, -62, 62);
    // On a touch screen up and down belong to scrolling.
    if (e.pointerType === "mouse") h.goalRise = clamp(h.goalRise + ((e.clientY - g.y) / window.innerHeight) * 50, -8, 34);
    h.last = performance.now();
    g.x = e.clientX;
    g.y = e.clientY;
  };
  const release = () => {
    grip.current = null;
    delete stage.current!.dataset.grabbed;
  };

  /* ---- pulling the roof ---- */
  const pull = useRef<{ y: number; height: number } | null>(null);
  const setHeight = (v: number) => choose({ height: Math.round(clamp(v, LOWEST, HIGHEST) * 100) / 100 });
  const pullStart = (e: PointerEvent) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    pull.current = { y: e.clientY, height: wish.current.choices.height };
    hand.current.pull = true;
    stage.current!.dataset.pulled = "true";
  };
  const pullMove = (e: PointerEvent) => {
    if (pull.current) setHeight(pull.current.height + (pull.current.y - e.clientY) / metre);
  };
  const pullEnd = () => {
    pull.current = null;
    hand.current.pull = false;
    delete stage.current!.dataset.pulled;
  };
  const pullKey = (e: KeyboardEvent) => {
    const step = { ArrowUp: 0.2, ArrowRight: 0.2, ArrowDown: -0.2, ArrowLeft: -0.2, PageUp: 0.8, PageDown: -0.8 }[e.key];
    if (step) setHeight(wish.current.choices.height + step);
    else if (e.key === "Home") setHeight(LOWEST);
    else if (e.key === "End") setHeight(HIGHEST);
    else return;
    e.preventDefault();
  };

  const go = (screens: number) => track.current!.getBoundingClientRect().top + window.scrollY + screens * stage.current!.clientHeight;
  const [ready, setReady] = useState<HouseScene | null>(null);
  useEffect(() => setReady(mode === "live" ? scene.current : null), [mode]);
  const fresh = ledger(ready, choices);
  const degrees = Math.round(pitch(roofState(choices.roof, choices.height)));
  const current = fresh[Math.max(0, counted - 1)] ?? fresh[0];

  return (
    <>
      <section ref={track} id="top" className="hk-track" data-mode={mode} style={{ "--screens": LENGTH + 1 } as React.CSSProperties} aria-label="A house you can change">
        {mode === "still" && <style>{STILL + SILENT}</style>}
        <div id="book" className="hk-anchor" style={{ "--at": LENGTH } as React.CSSProperties} />
        <div ref={stage} className="hk-stage" onPointerDown={grab} onPointerMove={drag} onPointerUp={release} onPointerCancel={release}>
          <div ref={sky} className="hk-sky" aria-hidden="true">
            <i className="hk-stars" />
            <i className="hk-glow" />
            <i className="hk-clouds" />
          </div>
          <div className="hk-title" data-layer="title">
            <h1>
              <span>Pull</span> <span>the</span> <span>roof</span>
            </h1>
          </div>
          <div className="hk-title hk-title--end" data-layer="end">
            <h2>{CLOSING}</h2>
          </div>
          <picture className="hk-poster">
            <source media="(max-aspect-ratio: 9/10)" srcSet={`${BASE}/still-tall.webp`} />
            <img src={`${BASE}/still.webp`} width={1920} height={1080} alt="A two-storey white house with a grey gable roof, a red brick chimney, a pink front door and flower beds on a green lawn" fetchPriority="high" draggable={false} />
          </picture>
          <canvas ref={canvas} className="hk-canvas" aria-hidden="true" />
          <svg ref={overlay} className="hk-overlay" aria-hidden="true">
            <g className="hk-pitch">
              <path />
              <path className="hk-base" />
              <text />
            </g>
            <g className="hk-dims">
              {DIMS.map((d) => (
                <g key={d.text}>
                  <path />
                  <text>{d.text}</text>
                </g>
              ))}
            </g>
          </svg>
          <button
            ref={handle}
            type="button"
            className="hk-pull"
            role="slider"
            aria-orientation="vertical"
            aria-label="Roof height"
            aria-valuemin={LOWEST}
            aria-valuemax={HIGHEST}
            aria-valuenow={choices.height}
            aria-valuetext={`${degrees} degrees`}
            onPointerDown={pullStart}
            onPointerMove={pullMove}
            onPointerUp={pullEnd}
            onPointerCancel={pullEnd}
            onKeyDown={pullKey}
          >
            <span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v18M7.500 7.500 12 3l4.500 4.500M7.500 16.500 12 21l4.500-4.500" />
              </svg>
            </span>
          </button>
          <div className="hk-intro" data-layer="intro">
            <p>{PROMISE}</p>
            <button type="button" className="hk-button hk-button--quiet hk-play" onClick={() => glideTo(go(AT.choose + 0.5), 17)}>
              <span>Watch it get built</span>
            </button>
          </div>
          <div className="hk-line hk-line--plan" data-layer="plan">
            <h2>Draw it once.</h2>
          </div>
          <div ref={labels} className="hk-labels" aria-hidden="true">
            {[1, 2, 3, 4].map((i) => (
              <p key={i} data-room={i}>
                <b>{ROOMS[i].name}</b>
                {squareFeet(ROOMS[i])} sq ft
              </p>
            ))}
          </div>
          <div className="hk-ledger" data-layer="build">
            <h2 key={current.id}>
              <span>{current.count}</span> {current.unit}
            </h2>
            <ul>
              {fresh.slice(0, Math.max(0, counted - 1)).map((i) => (
                <li key={i.id}>
                  <b>{i.count}</b> {i.unit}
                </li>
              ))}
            </ul>
          </div>
          <div className="hk-line hk-line--choose" data-layer="choose">
            <h2>Your buyer picks.</h2>
            <p>
              {fresh[7].count} {fresh[7].unit}, {fresh[8].count} {fresh[8].unit}. {COVERINGS[choices.covering].name} at {degrees}°, {CLADDINGS[choices.cladding].name.toLowerCase()}.
            </p>
          </div>
          <div className="hk-line hk-line--evening" data-layer="evening">
            <h2>They stay for dinner.</h2>
          </div>
          <div className="hk-room" data-layer="walk">
            <p ref={caption} />
          </div>
          <div className="hk-dock" data-layer="dock">
            <Dock
              choices={choices}
              onChoose={choose}
              hour={hour ?? shownHour}
              onHour={setTime}
              onTurn={(d) => {
                hand.current.goal = clamp(hand.current.goal + d, -62, 62);
                hand.current.last = performance.now();
              }}
              price={price}
            />
          </div>
          <div className="hk-intro hk-actions" data-layer="finale">
            <Actions choices={choices} />
          </div>
        </div>
        <Stills choices={choices} />
      </section>
      <JumpLinks onJump={() => jumpTo(go(LENGTH))} still={reduced || mode === "still"} />
    </>
  );
}

/** Pixels per metre at the ridge, for the hand that pulls it. */
let metre = 40;

/** Links to the end of the story go there at once, instead of racing through seventeen screens. */
function JumpLinks({ onJump, still }: { onJump: () => void; still: boolean }) {
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest?.('a[href="#book"]');
      if (!link || still) return;
      e.preventDefault();
      history.replaceState(null, "", "#book");
      onJump();
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  });
  return null;
}

const LEDGER_AT = ledger(null, START).map((i) => i.at);

/* ---- drawing over the picture ---- */

type P3 = [number, number, number];
const DIMS: { text: string; from: P3; to: P3 }[] = [
  { text: feetInches(MAIN.x1 - MAIN.x0), from: [MAIN.x0, PLAN_CUT, 5.45], to: [MAIN.x1, PLAN_CUT, 5.45] },
  { text: feetInches(WING.x1 - WING.x0), from: [WING.x0 + 0.12, PLAN_CUT, 5.45], to: [WING.x1, PLAN_CUT, 5.45] },
  { text: feetInches(MAIN.z1 - MAIN.z0), from: [-7.4, PLAN_CUT, MAIN.z0], to: [-7.4, PLAN_CUT, MAIN.z1] },
];
const screenOf = (s: HouseScene, p: P3) => s.toScreen(s.point.set(...p));

/** The outline of the gable and its angle, shown while the roof is pulled. */
function drawPitch(svg: SVGSVGElement, s: HouseScene, roof: ReturnType<typeof roofState>, side: number) {
  const c = COVERS[0];
  const x = side > 0 ? c.x1 + 0.06 : c.x0 - 0.06;
  const lean = roof.hip * c.half;
  const h = heightOf(roof, c);
  const line = points(roof, c).map((p) => screenOf(s, [x - side * (h > 0 ? lean * (p.y / h) : 0), c.eave + 0.27 + p.y, p.z]));
  const [path, base, text] = svg.querySelector(".hk-pitch")!.children;
  path.setAttribute("d", `M${line.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}`);
  const [a, b] = [screenOf(s, [x, c.eave + 0.27, c.z - c.half]), screenOf(s, [x, c.eave + 0.27, c.z + c.half])];
  base.setAttribute("d", `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
  const m = screenOf(s, [x, c.eave + 0.27 + h * 0.3, c.z]);
  text.setAttribute("x", m.x.toFixed(1));
  text.setAttribute("y", m.y.toFixed(1));
  text.textContent = `${Math.round(pitch(roof))}°`;
}
function drawPlan(svg: SVGSVGElement, labels: HTMLElement, s: HouseScene) {
  const groups = svg.querySelector(".hk-dims")!.children;
  const middle = { ...screenOf(s, [2.2, PLAN_CUT, 0]) };
  DIMS.forEach((d, i) => {
    const [a, b] = [screenOf(s, d.from), screenOf(s, d.to)];
    const [path, text] = groups[i].children;
    const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const [nx, ny] = [(-(b.y - a.y) / l) * 6, ((b.x - a.x) / l) * 6];
    path.setAttribute("d", `M${a.x} ${a.y}L${b.x} ${b.y}M${a.x + nx} ${a.y + ny}L${a.x - nx} ${a.y - ny}M${b.x + nx} ${b.y + ny}L${b.x - nx} ${b.y - ny}`);
    const [x, y] = [(a.x + b.x) / 2, (a.y + b.y) / 2];
    const upright = Math.abs(b.y - a.y) > Math.abs(b.x - a.x);
    // The number stands on the far side of its line, away from the house.
    const away = Math.sign(upright ? x - middle.x : y - middle.y) || 1;
    text.setAttribute("transform", upright ? `translate(${x + (away > 0 ? 20 : -9)} ${y}) rotate(-90)` : `translate(${x} ${y + (away > 0 ? 20 : -9)})`);
  });
  for (const el of labels.children as HTMLCollectionOf<HTMLElement>) {
    const r = ROOMS[Number(el.dataset.room)];
    const spot = LABEL_AT[Number(el.dataset.room)] ?? [(r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2];
    const p = screenOf(s, [spot[0], PLAN_CUT, spot[1]]);
    el.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0) translate(-50%,-50%)`;
  }
}
/** Clear floor in each room, for its name. */
const LABEL_AT: Record<number, [number, number]> = { 1: [-3.3, 2.5], 2: [-0.42, 2.6], 3: [3.3, -2.3], 4: [7.7, 0.62] };
