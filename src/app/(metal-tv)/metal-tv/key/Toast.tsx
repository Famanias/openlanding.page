"use client";

import { useEffect, useState } from "react";
import { onSave } from "./save";

/** The notification that Metal TV shows over a game, as the program draws it. */
export function Toast() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let timer = 0;
    const stop = onSave(() => {
      window.clearTimeout(timer);
      setCount((n) => n + 1);
      setOpen(true);
      timer = window.setTimeout(() => setOpen(false), 2200);
    });
    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, []);
  return (
    <div className="mt-toast" data-open={open} role="status">
      {open && <img key={count} src="/templates/metal-tv/toast.webp" width={340} height={72} alt="Clip saved" draggable={false} />}
    </div>
  );
}
