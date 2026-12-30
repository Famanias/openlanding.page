"use client";

import { useEffect, useRef, useState } from "react";
import { SaveKey } from "../key/SaveKey";
import { announceSave } from "../key/save";
import { DOWNLOAD, REPOSITORY } from "../links";

export function Finale() {
  const [jump, setJump] = useState(0);
  const [mood, setMood] = useState<"calm" | "alarmed" | "proud">("calm");
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const press = () => {
    timers.current.forEach(window.clearTimeout);
    setJump((n) => n + 1);
    setMood("alarmed");
    announceSave();
    timers.current = [window.setTimeout(() => setMood("proud"), 620), window.setTimeout(() => setMood("calm"), 3200)];
  };

  return (
    <footer className="mt-finale">
      <h2>Next time, press</h2>
      <div className="mt-perch">
        <div key={jump} className="mt-robot" data-jump={jump > 0} aria-hidden="true">
          {(["calm", "alarmed", "proud"] as const).map((name) => (
            <img key={name} src={`/templates/metal-tv/robot-${name}.webp`} width={560} height={680} alt="" loading="lazy" draggable={false} data-shown={name === mood} />
          ))}
        </div>
        <SaveKey size="huge" onPress={press} />
      </div>
      <a href={DOWNLOAD} className="mt-key mt-key--large">
        <span>Download for Windows</span>
      </a>
      <p className="mt-small">
        Free for Windows 10 and 11, and open source under the MIT licence. The <a href={REPOSITORY}>code is on GitHub</a>. The Android app isn&apos;t out yet. Clips on the PC screens are from made-up games. Metal TV isn&apos;t affiliated with Google, Discord or the makers of the games named here.
      </p>
    </footer>
  );
}
