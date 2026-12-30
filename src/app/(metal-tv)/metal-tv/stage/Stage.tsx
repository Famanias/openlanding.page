"use client";

import { useEffect, useRef, useState } from "react";
import { SaveKey } from "../key/SaveKey";
import { announceSave } from "../key/save";
import type { CrashScene, View } from "../crash/scene";
import { glideTo } from "../motion/glide";
import {
  getElementScrollTop,
  getHostScrollerElement,
  getHostScrollY,
} from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { STILL } from "../still";
import { appBox, appTransform, frameAt } from "./frame";
import { END, LENGTH, momentAt, PLAYED, STANDING, type Moment } from "./timeline";

const BASE = "/templates/metal-tv";
/** Captures of the lower half of the player, stacked, from the start of the clip to its end. */
const STRIPS = 10;
/** This many frames in a row slower than 30 per second, and the scene gets simpler. */
const PATIENCE = 6;
/** The parts of the story that the styles follow. */
const STEPS = ["headline", "answer", "key", "press", "line"] as const;

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const blend = (a: number[], b: number[], k: number) => a.map((v, i) => mix(v, b[i], k)) as [number, number, number];

/** The camera: close and low on the rubble, round the tower, then where the clip was filmed. */
function viewAt(m: Moment, t: number, vw: number, vh: number): View {
  const tall = vw / vh < 0.9;
  const close = tall ? { eye: [1.6, 5, 27], look: [0.5, 4.5, 0], fov: 33 } : { eye: [3.4, 3.4, 20], look: [1.5, 4.7, 0], fov: 31 };
  const stand = tall ? { eye: [0, 5, 27], look: [0, 6.7, 0], fov: 33 } : { eye: [0, 4.5, 26], look: [0, 4.5, 0], fov: 27 };
  const film = { eye: [0, 4.5, 26], look: [0, 4.2, 0], fov: 26 };
  const eye = blend(blend(close.eye, stand.eye, m.settle), film.eye, m.inApp);
  eye[0] -= Math.sin(m.settle * Math.PI) * 6;
  return {
    t,
    eye,
    look: blend(blend(close.look, stand.look, m.settle), film.look, m.inApp),
    fov: mix(mix(close.fov, stand.fov, m.settle), film.fov, m.inApp),
    frame: m.inApp > 0 ? frameAt(m.inApp, vw, vh) : undefined,
    mood: t < 1.08 ? "proud" : t < 3 ? "alarmed" : "dizzy",
  };
}

export function Stage() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const app = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<"poster" | "live" | "still">("poster");

  useEffect(() => {
    if (reduced) return;
    const box = stage.current!;
    const player = app.current!;
    let scene: CrashScene | undefined;
    let cancelled = false;
    let raf = 0;
    let visible = true;
    let vw = 0;
    let vh = 0;
    let shown = 2;
    let intro = true;
    let last = 0;
    let drawn = "";
    let saved = false;
    let slow = 0;
    let level = 0;

    const measure = () => {
      vw = box.clientWidth;
      vh = box.clientHeight;
      const rest = appBox(vw, vh);
      app.current!.style.width = `${rest.w}px`;
      box.style.setProperty("--app-top", `${rest.y}px`);
      scene?.resize(vw, vh, Math.min(window.devicePixelRatio, vw < 700 ? 1.6 : 1.75));
      drawn = "";
    };

    const tick = (now: number) => {
      raf = visible ? requestAnimationFrame(tick) : 0;
      // A frame's own time can lie before the moment the loop was started.
      const took = Math.max(now - last, 0);
      const dt = Math.min(took / 1000, 0.05);
      last = now;
      const u = Math.min(
        Math.max((getHostScrollY() - getElementScrollTop(track.current!)) / vh, 0),
        LENGTH,
      );
      const m = momentAt(u);
      // You arrive a moment too late: the page opens in the middle of the crash.
      if (u > 0.1) intro = false;
      if (intro) {
        shown += dt * 1.3;
        if (shown >= m.t) {
          shown = m.t;
          intro = false;
        }
      } else {
        shown += (m.t - shown) * (1 - Math.exp(-dt * 14));
        if (Math.abs(m.t - shown) < 0.002) shown = m.t;
      }
      const state = `${u.toFixed(4)} ${shown.toFixed(4)}`;
      if (state === drawn) {
        slow = 0;
        return;
      }
      drawn = state;
      slow = took > 34 ? slow + 1 : 0;
      if (slow >= PATIENCE && level < 3) {
        scene!.simplify(++level);
        slow = 0;
      }
      scene!.render(viewAt(m, shown, vw, vh));

      const css = box.style;
      for (const name of STEPS) css.setProperty(`--${name}`, m[name].toFixed(3));
      box.dataset.key = String(m.key > 0.5);
      box.dataset.opening = String(m.headline > 0.1);
      if (m.inApp > 0) {
        const { x, y, scale } = appTransform(frameAt(m.inApp, vw, vh), vw, vh);
        app.current!.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        strip.current!.style.transform = `translate3d(0, ${(-100 / STRIPS) * Math.round((shown / END) * (STRIPS - 1))}%, 0)`;
      }
      app.current!.style.visibility = m.inApp > 0 ? "visible" : "hidden";
      if (m.press > 0.9 && !saved) announceSave();
      saved = m.press > 0.9 || (saved && m.press > 0);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && scene && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      },
      { root: getHostScrollerElement() },
    );
    const ro = new ResizeObserver(measure);

    void Promise.all([import("../crash/scene"), import("../crash/track")])
      .then(async ([{ createCrashScene }, { loadTrack }]) => {
        const recording = await loadTrack(`${BASE}/crash.json`);
        if (cancelled) return;
        const small = window.innerWidth < 700;
        scene = createCrashScene(canvas.current!, recording, small ? { shadow: 1024, mirror: 128 } : {});
        measure();
        // Once through the player view now, so that its shaders are ready when the key goes down.
        // The second time shows how fast this computer is, before anything moves.
        const ending = viewAt(momentAt(PLAYED), END, vw, vh);
        scene.simplify(3);
        scene.time(ending);
        const took = scene.time({ ...ending, t: END - 0.1 });
        level = took > 45 ? 3 : took > 14 ? 1 : 0;
        scene.simplify(level);
        void strip.current!.decode().catch(() => {});
        ro.observe(box);
        io.observe(track.current!);
        last = performance.now();
        raf ||= requestAnimationFrame(tick);
        setMode("live");
      })
      .catch(() => {
        if (!cancelled) setMode("still");
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      scene?.dispose();
      // The still page must not inherit what the scene had hidden or moved.
      for (const name of [...STEPS, "app-top"]) box.style.removeProperty(`--${name}`);
      delete box.dataset.key;
      delete box.dataset.opening;
      player.removeAttribute("style");
    };
  }, [reduced]);

  const go = (screens: number, seconds: number) => {
    const from = getElementScrollTop(track.current!);
    glideTo(from + screens * stage.current!.clientHeight, seconds);
  };

  return (
    <section ref={track} id="top" className="mt-track" data-mode={reduced ? "still" : mode}>
      {mode === "still" && <style>{STILL}</style>}
      <div ref={stage} className="mt-stage">
        <picture className="mt-poster">
          <source media="(max-aspect-ratio: 9/10)" srcSet={`${BASE}/rubble-tall.webp`} />
          <img src={`${BASE}/rubble.webp`} width={1920} height={1080} alt="A small robot with a television for a head sits dizzy in the rubble of a tower, beside a big chrome ball" fetchPriority="high" draggable={false} />
        </picture>
        <h1 className="mt-headline">
          <span>You had</span> <span>to be there.</span>
        </h1>
        <p className="mt-answer">
          <span>Not</span> <span>anymore.</span>
        </p>
        <div ref={app} className="mt-app">
          <img src={`${BASE}/player.webp`} width={1728} height={1026} alt="Metal TV with the clip of the crash open in its player, with the timeline below and the title, sound tracks and export sizes beside it" loading="lazy" draggable={false} />
          <div className="mt-hole" />
          <div className="mt-strip">
            <img ref={strip} src={`${BASE}/player-strip.webp`} width={1728} height={2690} alt="" draggable={false} />
          </div>
        </div>
        <canvas ref={canvas} className="mt-canvas" aria-hidden="true" />
        <p className="mt-line">It was already recording.</p>
        <div className="mt-press">
          <p>
            Press it <span>after it happens.</span>
          </p>
          <SaveKey size="big" onPress={() => go(PLAYED, 6)} />
        </div>
        <button type="button" className="mt-key mt-rewind" onClick={() => go(STANDING, 4)}>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M11.500 5.500v13L2.500 12zM21.500 5.500v13L12.500 12z" />
            </svg>
            Rewind
          </span>
        </button>
      </div>
    </section>
  );
}
