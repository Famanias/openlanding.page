"use client";

import { useEffect, useState } from "react";
import { onSave, type SaveKind } from "./save";

const TOAST_SRC: Record<SaveKind, string> = {
  key: "/templates/metal-tv/toast.webp",
  auto: "/templates/metal-tv/toast-auto.webp",
};

/** The notification that Metal TV shows over a game, as the program draws it. */
export function Toast() {
  const [count, setCount] = useState(0);
  const [kind, setKind] = useState<SaveKind>("key");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let timer = 0;
    const stop = onSave((nextKind) => {
      window.clearTimeout(timer);
      setKind(nextKind);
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
      {open && <img key={count} src={TOAST_SRC[kind]} width={340} height={72} alt="Clip saved" draggable={false} />}
    </div>
  );
}
