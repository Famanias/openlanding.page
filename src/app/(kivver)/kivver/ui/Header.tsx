"use client";

import { glideTo } from "../motion/scroll";
import { AT } from "../stage/timeline";
import { Button } from "./Button";
import { Logo } from "./Logo";

export function Header() {
  // The links work without scripts. With them, the camera flies there.
  const fly = (u: number) => (e: React.MouseEvent) => {
    const track = document.querySelector<HTMLElement>(".kv-track");
    if (track?.dataset.mode !== "live") return;
    e.preventDefault();
    glideTo(track.offsetTop + u * track.querySelector<HTMLElement>(".kv-stage")!.offsetHeight, u ? 2.2 : 2.8);
  };
  return (
    <header className="kv-header">
      <a href="#top" id="top" aria-label="Kivver, back to the start" onClick={fly(AT.top)}><Logo /></a>
      <nav aria-label="Main">
        <a className="kv-link" href="#your-home" onClick={fly(AT.sew)}>Run a home?</a>
        <Button tone="cloth" href="#homes" onClick={fly(AT.find)}>Find a home</Button>
      </nav>
    </header>
  );
}
