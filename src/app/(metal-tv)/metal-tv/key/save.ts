const SAVED = "metal-tv:saved";

export type SaveKind = "key" | "auto";

/** Anything that saves a clip says so here; the notification listens. */
export function announceSave(kind: SaveKind = "key") {
  window.dispatchEvent(new CustomEvent<SaveKind>(SAVED, { detail: kind }));
}

export function onSave(listener: (kind: SaveKind) => void) {
  const handle = (event: Event) => {
    const detail = (event as CustomEvent<SaveKind | undefined>).detail;
    listener(detail === "auto" ? "auto" : "key");
  };
  window.addEventListener(SAVED, handle);
  return () => window.removeEventListener(SAVED, handle);
}
