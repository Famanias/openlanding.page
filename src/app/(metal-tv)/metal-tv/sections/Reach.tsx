"use client";

import { useEffect, useRef } from "react";
import { getHostScrollerElement } from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { useScrollFrame } from "../motion/useScrollFrame";
import { smooth } from "../stage/timeline";

const STEPS = [
  {
    title: "Drive",
    body: "Connect your own Google Drive, and every new clip uploads by itself in full quality. Only you can see it there.",
  },
  {
    title: "Phone",
    body: "Watch, download and share those clips away from your PC. The Android app is still in testing, so it isn't out yet.",
  },
  {
    title: "Discord",
    body: "Close the game, and new clips post themselves in your channel, shrunk to fit. There's no bot to invite. Just paste the channel's webhook address once.",
  },
] as const;

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

export function Reach() {
  const section = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = section.current;
    if (!root || reduced) return;
    const itemNodes = itemRefs.current;
    root.toggleAttribute("data-live", true);
    window.dispatchEvent(new Event("resize"));
    return () => {
      root.removeAttribute("data-live");
      itemNodes.forEach((item) => {
        if (!item) return;
        item.style.removeProperty("--y");
        item.style.removeProperty("--fan");
      });
    };
  }, [reduced]);

  useScrollFrame(section, (_box, screen) => {
    const hostEl = getHostScrollerElement();
    const hostTop = hostEl ? hostEl.getBoundingClientRect().top : 0;
    const rects = stepRefs.current.map((step) => step?.getBoundingClientRect());
    rects.forEach((rect, i) => {
      const item = itemRefs.current[i];
      if (!rect || !item || rect.height <= 0) return;
      let offset = (rect.top - hostTop + rect.height / 2 - screen / 2) / rect.height;
      if (i === 0) offset = Math.min(offset, 0);
      if (i === rects.length - 1) offset = Math.max(offset, 0);
      const y = Math.sign(offset) * smooth(clamp((Math.abs(offset) - 0.22) / 0.56));
      item.style.setProperty("--y", y.toFixed(4));
      item.style.setProperty("--fan", (1 - Math.abs(y)).toFixed(3));
    });
  });

  return (
    <section ref={section} id="reach" className="mt-reach" aria-label="Google Drive, phone and Discord">
      <div className="mt-reach-top">
        <h2>Then it sends itself.</h2>
        <p>But only where you tell it to.</p>
      </div>
      <div className="mt-route">
        <div className="mt-steps">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              ref={(element) => {
                stepRefs.current[i] = element;
              }}
              className="mt-step"
            >
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-carry">
          <div
            ref={(element) => {
              itemRefs.current[0] = element;
            }}
            className="mt-item"
          >
            <div className="mt-phone">
              <img
                src="/templates/metal-tv/phone-drive.webp"
                width={720}
                height={1561}
                alt="The phone app asking to connect Google Drive, with the same account as on the PC"
                decoding="async"
                draggable={false}
              />
            </div>
          </div>
          <div
            ref={(element) => {
              itemRefs.current[1] = element;
            }}
            className="mt-item"
          >
            <div className="mt-pair">
              <div className="mt-phone">
                <img
                  src="/templates/metal-tv/phone-library.webp"
                  width={720}
                  height={1561}
                  alt="The phone app's library with clips from Valorant, Marvel Rivals and League of Legends"
                  decoding="async"
                  draggable={false}
                />
              </div>
              <div className="mt-phone">
                <img
                  src="/templates/metal-tv/phone-player.webp"
                  width={720}
                  height={1561}
                  alt="A Valorant clip playing in the phone app, with Share and Download buttons"
                  decoding="async"
                  draggable={false}
                />
              </div>
            </div>
          </div>
          <div
            ref={(element) => {
              itemRefs.current[2] = element;
            }}
            className="mt-item"
          >
            <div className="mt-post" role="img" aria-label="Example of a clip that Metal TV posted in a channel">
              <img className="mt-post-bot" src="/templates/metal-tv/robot-proud.webp" width={560} height={680} alt="" draggable={false} />
              <p className="mt-post-who">
                <img src="/templates/metal-tv/icon-192.webp" width={192} height={192} alt="" draggable={false} />
                Metal TV
              </p>
              <p className="mt-post-title">He never saw me</p>
              <img className="mt-post-clip" src="/templates/metal-tv/discord-clip.webp" width={546} height={307} alt="" draggable={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
