"use client";

import { useEffect, useRef, useState } from "react";
import { SaveKey } from "../key/SaveKey";
import { announceSave } from "../key/save";
import { REPOSITORY } from "../links";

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
      <a href={REPOSITORY} className="mt-key mt-key--large">
        <span>Get it on GitHub</span>
      </a>
      <p className="mt-small">
        Free and open source for Windows 10 and 11, under the MIT licence. The first ready-made download isn’t out yet, but the code is. The games in these clips are made up.
      </p>
    </footer>
  );
}
