"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HANG_RATIO, HANG_WIDTHS, Picture } from "../assets";
import {
  getElementScrollTop,
  getHostScrollerElement,
  getHostScrollY,
} from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { Sign } from "./Sign";
import { aperture, easeInOut, leanAt, lerp, phasesAt, wallTravel, WALL_RATIO } from "./stage";
import { isStill, stepSwing, type Swing } from "./swing";
import { bpmFor, broadness, tempoName, type Tempo } from "./tempo";

/**
 * Painted between the windows, bottom storey first. `at` is the height on the wall photograph, level with that
 * storey's neighbour. `side` is where the neighbour is: phones shift the words the same way to share the screen.
 */
const STOREYS = [
  { at: 0.779, side: 0, lines: ["Nobody", "runs."] },
  { at: 0.66, side: -1, lines: ["Nobody", "shouts."] },
  { at: 0.543, side: 1, lines: ["Nobody", "waves."] },
  { at: 0.425, side: -1, lines: ["Nobody", "plays."] },
  { at: 0.309, side: 1, lines: ["Nearly", "there."] },
];

const LOAD_SIZES = "(max-aspect-ratio: 4/5) 92vw, 52vw";
/** Casters touch the ground this far down the instrument box. */
const FEET = 0.893;

export function Hoist() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const street = useRef<HTMLDivElement>(null);
  const crew = useRef<HTMLDivElement>(null);
  const sign = useRef<HTMLDivElement>(null);
  const load = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const slings = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const roomPhoto = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const bpmText = useRef<HTMLSpanElement>(null);
  const poke = useRef<() => void>(() => {});
  const [tempo, setTempo] = useState<Tempo>("Largo");
  const [landed, setLanded] = useState(false);
  const [poked, setPoked] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const $ = {
      track: track.current!, stage: stage.current!, wall: wall.current!, load: load.current!, shadow: shadow.current!, room: room.current!,
      street: street.current!, crew: crew.current!, frame: frame.current!, photo: roomPhoto.current!, slings: slings.current!,
    };
    let raf = 0;
    let running = false;
    let size = { w: 0, h: 0, wallW: 0, loadW: 0, top: 0, travel: 0 };
    let swing: Swing = { angle: 2.2, velocity: 0 };
    let lastY = getHostScrollY();
    let lastT = performance.now();
    let speed = 0;
    let shownBpm = -1;
    let shownBroad = -1;
    let drawn = "";

    const measure = () => {
      const w = $.stage.offsetWidth;
      const h = $.stage.offsetHeight;
      const wallW = $.wall.offsetWidth;
      size = { w, h, wallW, loadW: $.load.offsetWidth, top: getElementScrollTop($.track), travel: wallTravel(wallW, h) };
      drawn = "";
    };

    const draw = () => {
      const { w, h, wallW, loadW, travel } = size;
      const wallH = wallW * WALL_RATIO;
      const scrolled = getHostScrollY() - size.top;
      const { rise, open, lower, release } = phasesAt(scrolled, travel, h);

      // Wall, street and neighbours
      const slide = rise * travel;
      const wallTop = h - wallH + slide;
      const lean = leanAt((h / 2 - wallTop) / wallH) * Math.max(0, (wallW - w) / 2) * 0.5;
      const push = easeInOut(open);
      const portrait = w / h < 0.8;
      $.wall.style.transform = `translate3d(${(-lean).toFixed(2)}px,${slide.toFixed(2)}px,0) scale(${(1 + push * 0.35).toFixed(4)})`;
      $.street.style.transform = `translate3d(0,${slide.toFixed(2)}px,0)`;
      $.crew.style.transform = `translate3d(0,${(slide * 1.14).toFixed(2)}px,0)`;

      // The room, first seen through the open window
      const inset = aperture(open, { left: (w - wallW) / 2 - lean, top: wallTop, width: wallW }, { width: w, height: h });
      $.room.style.visibility = open > 0 ? "visible" : "hidden";
      $.room.style.opacity = String(Math.min(1, open * 14));
      $.room.style.clipPath = open >= 1 ? "none" : `inset(${inset.top.toFixed(1)}px ${inset.right.toFixed(1)}px ${inset.bottom.toFixed(1)}px ${inset.left.toFixed(1)}px)`;
      // Joinery: an ivory sheet and its shadow behind the room, clipped a little wider than the opening
      const m = portrait ? 14 : 26;
      const [frameShadow, frameSheet] = $.frame.children as unknown as HTMLElement[];
      $.frame.style.visibility = open > 0 && open < 1 ? "visible" : "hidden";
      $.frame.style.opacity = $.room.style.opacity;
      const edge = (dx: number, dy: number) =>
        `inset(${(inset.top - m + dy).toFixed(1)}px ${(inset.right - m - dx).toFixed(1)}px ${(inset.bottom - m - dy).toFixed(1)}px ${(inset.left - m + dx).toFixed(1)}px)`;
      frameSheet.style.clipPath = edge(0, 0);
      frameShadow.style.clipPath = edge(m * 0.55, m * 0.7);
      $.room.style.setProperty("--reveal-x", `${inset.left.toFixed(1)}px`);
      $.room.style.setProperty("--reveal-y", `${inset.top.toFixed(1)}px`);
      $.room.style.setProperty("--through", push.toFixed(3));
      $.photo.style.transform = `scale(${(1.18 - push * 0.18).toFixed(4)})`;

      // The load: from just off the pavement, to mid-air, to the floor of the room
      const loadH = loadW / HANG_RATIO;
      const start = h - wallW * (portrait ? 0.105 : 0.1) - loadH * FEET;
      const up = easeInOut(Math.min(1, rise * 3.2));
      // It climbs a little smaller and higher, so the lines painted on the wall stay readable, then comes back to size.
      const size0 = portrait ? 0.84 : 1;
      const scale = lerp(lerp(1, 0.84, up), size0, easeInOut(lower));
      const air = h * (portrait ? 0.47 : 0.6) - loadH * FEET * 0.84;
      const floor = h * (portrait ? 0.885 : 0.93) - loadH * FEET * size0;
      const settle = 1 - (1 - lower) ** 3;
      const y = lerp(lerp(start, air, up), floor, settle);
      const calm = 1 - settle;
      const angle = swing.angle * calm;
      const aside = portrait ? settle * w * 0.07 : 0;
      $.load.style.transform = `translate3d(calc(-50% + ${aside.toFixed(1)}px),${y.toFixed(2)}px,0) rotate(${angle.toFixed(3)}deg)`;
      $.shadow.style.transform = `translate3d(calc(-50% + ${(loadW * (0.1 - angle * 0.006)).toFixed(1)}px),${(y + loadW * 0.085).toFixed(2)}px,0) rotate(${(angle * 1.15).toFixed(3)}deg)`;
      $.load.style.setProperty("--scale", scale.toFixed(4));
      $.shadow.style.setProperty("--scale", scale.toFixed(4));
      $.shadow.style.opacity = String(1 - Math.min(1, open * 4));
      $.slings.style.transform = `translate3d(0,${(-(release ** 2) * h * 1.25).toFixed(1)}px,0)`;
      $.stage.style.setProperty("--contact", (settle ** 10).toFixed(3));
      $.stage.dataset.past = scrolled > h * 0.75 ? "true" : "false";
      $.stage.dataset.indoors = open > 0.35 ? "true" : "false";
      setLanded(lower >= 1);

      // Tempo
      const bpm = bpmFor(speed);
      if (Math.abs(bpm - shownBpm) > 1) {
        shownBpm = bpm;
        bpmText.current!.textContent = String(bpm);
        setTempo(tempoName(bpm));
      }
      const broad = Math.round(broadness(bpm) * 40) / 40;
      if (broad !== shownBroad && scrolled < h * 1.2) {
        shownBroad = broad;
        sign.current!.style.setProperty("--squeeze", String(broad));
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastT) / 1000));
      const y = getHostScrollY();
      const instant = (y - lastY) / dt;
      const before = speed;
      speed += (instant - speed) * (1 - Math.exp(-dt * 9));
      if (Math.abs(speed) < 4) speed = 0;
      lastY = y;
      lastT = now;
      // Changing speed swings the load; holding Presto buffets it.
      const jolt = Math.max(-12, Math.min(12, (speed - before) * 0.012));
      const buffet = Math.max(0, bpmFor(speed) - 130) * 0.0045 * Math.sin(now / 210);
      swing = stepSwing(swing, dt, jolt + buffet);

      const state = `${y}|${isStill(swing) ? 0 : swing.angle.toFixed(3)}|${Math.round(speed)}`;
      if (state !== drawn) {
        drawn = state;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      lastT = performance.now();
      lastY = getHostScrollY();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let calm = 0;
    poke.current = () => {
      swing = { ...swing, velocity: swing.velocity + (swing.angle > 0 ? -16 : 16) };
      setPoked(true);
      window.clearTimeout(calm);
      calm = window.setTimeout(() => setPoked(false), 1800);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe($.stage);
    ro.observe($.wall);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      root: getHostScrollerElement(),
    });
    io.observe($.track);
    return () => {
      stop();
      window.clearTimeout(calm);
      ro.disconnect();
      io.disconnect();
      // Hand the page back to the stylesheet, which holds the still version.
      for (const el of [$.wall, $.street, $.crew, $.load, $.shadow, $.room, $.photo, $.frame, $.slings]) el.removeAttribute("style");
    };
  }, [reduced]);

  const message = poked ? "Hands off." : tempo === "Presto" ? "Presto. Please." : tempo;

  return (
    <section ref={track} className="lg-track" id="top" aria-label="Largo piano movers">
      <div ref={stage} className="lg-stage" data-landed={landed} data-past="false" data-indoors="false">
        <div className="lg-outside">
          <div ref={wall} className="lg-wall">
            {[0, 1, 2, 3].map((i) => (
              <Picture key={i} asset={`facade-${i}`} widths={[1200, 2048]} sizes="(max-aspect-ratio: 4/5) 150vw, 100vw" alt="" ratio={1} priority={i > 1} className="lg-tile" />
            ))}
            {STOREYS.map(({ at, side, lines }) => (
              <p key={at} className="lg-storey" style={{ top: `${at * 100}%`, "--side": side } as CSSProperties}>
                {lines.map((line) => (
                  <span key={line}>{line} </span>
                ))}
              </p>
            ))}
          </div>
          <div ref={street} className="lg-street">
            <Sign ref={sign} className="lg-sign--wall" />
            <div className="lg-pitch">
              <h1>
                We move pianos. <span>Slowly.</span>
              </h1>
              <a className="lg-btn" href="#price">
                <span>Price my piano</span>
              </a>
            </div>
          </div>
        </div>

        <div ref={shadow} className="lg-shadow" aria-hidden="true">
          <div className="lg-arrive">
            <Picture asset="grand-shadow" widths={[700]} sizes="700px" alt="" ratio={HANG_RATIO} priority />
          </div>
        </div>

        <div ref={crew} className="lg-crew">
          <div>
            <Picture asset="crew" widths={[450, 900]} sizes="(max-aspect-ratio: 4/5) 30vw, 18vw" alt="Two movers in ivory overalls and red gloves, looking up" ratio={985 / 2262} priority />
            <i className="lg-guide" />
          </div>
        </div>

        <div ref={frame} className="lg-frame" aria-hidden="true">
          <i />
          <i />
        </div>
        <div ref={room} className="lg-room">
          <div ref={roomPhoto} className="lg-room-photo">
            <Picture asset="room-wide" widths={[1400, 2400]} sizes="100vw" alt="A sunlit pink room with a ginger cat waiting on the floor" ratio={16 / 9} tall={{ asset: "room-tall", width: 1100 }} />
          </div>
          <p className="lg-down">
            {[..."Down."].map((c, i) => (
              <span key={i} style={{ transitionDelay: `${i * 55}ms` }}>
                {c}
              </span>
            ))}
          </p>
          <p className="lg-tea">Level. In tune. Tea&rsquo;s on.</p>
          <div className="lg-still">
            <Picture asset="grand-bare" widths={HANG_WIDTHS} sizes={LOAD_SIZES} alt="A black concert grand piano standing in the room" ratio={HANG_RATIO} />
          </div>
        </div>

        <div ref={load} className="lg-load" onPointerDown={() => poke.current()}>
          <div className="lg-arrive">
            <i className="lg-contact" />
            <Picture asset="grand-bare" widths={HANG_WIDTHS} sizes={LOAD_SIZES} alt="A black concert grand piano hanging in the air" ratio={HANG_RATIO} priority />
            <div ref={slings} className="lg-slings">
              <i className="lg-cable" />
              <Picture asset="grand-slings" widths={HANG_WIDTHS} sizes={LOAD_SIZES} alt="" ratio={HANG_RATIO} priority />
            </div>
          </div>
        </div>

        <div className="lg-tempo" data-hot={poked || tempo === "Presto"} aria-hidden="true">
          <svg viewBox="0 0 12 20" width="9" height="15">
            <ellipse cx="4.6" cy="16.2" rx="4.3" ry="3" transform="rotate(-20 4.6 16.2)" />
            <path d="M8 15.2V1h1.3v14.2z" />
          </svg>
          <span className="lg-bpm">
            = <span ref={bpmText}>40</span>
          </span>
          <span className="lg-tempo-name" key={message}>
            {message}
          </span>
        </div>
      </div>
    </section>
  );
}
