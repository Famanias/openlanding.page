"use client";

import { useEffect, useRef, useState } from "react";

/** A steel F8 key. It answers to a click, and to the real F8 while it's on screen. */
export function SaveKey({ size, onPress }: { size: "big" | "huge"; onPress: () => void }) {
  const button = useRef<HTMLButtonElement>(null);
  const press = useRef(onPress);
  const [down, setDown] = useState(false);

  useEffect(() => {
    press.current = onPress;
  });

  useEffect(() => {
    const isKey = (event: KeyboardEvent) => event.key === "F8" && !event.ctrlKey && !event.altKey && !event.metaKey;
    const onDown = (event: KeyboardEvent) => {
      const element = button.current!;
      const box = element.getBoundingClientRect();
      const here = box.bottom > 0 && box.top < window.innerHeight && getComputedStyle(element).visibility === "visible";
      if (!isKey(event) || event.repeat || !here) return;
      event.preventDefault();
      setDown(true);
      press.current();
    };
    const onUp = (event: KeyboardEvent) => event.key === "F8" && setDown(false);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  return (
    <button ref={button} type="button" className={`mt-cap mt-cap--${size}`} data-down={down} aria-label="Save the clip (F8)" onClick={onPress}>
      <span>F8</span>
    </button>
  );
}
