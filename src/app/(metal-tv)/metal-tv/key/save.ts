const SAVED = "metal-tv:saved";

/** Anything that saves a clip says so here; the notification listens. */
export function announceSave() {
  window.dispatchEvent(new Event(SAVED));
}

export function onSave(listener: () => void) {
  window.addEventListener(SAVED, listener);
  return () => window.removeEventListener(SAVED, listener);
}
