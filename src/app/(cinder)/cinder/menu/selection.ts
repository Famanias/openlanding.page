/** Returns the previewed course index (hovered row takes precedence over locked selection). */
export function activeMenuIndex(hovered: number | null, selected: number, count: number): number {
  if (count <= 0) return 0;
  const raw = hovered ?? selected;
  if (!Number.isFinite(raw) || raw < 0) return 0;
  return raw >= count ? count - 1 : Math.floor(raw);
}

/** Toggles an inline mobile accordion row open or closed. */
export function toggleAccordionIndex(current: number | null, target: number): number | null {
  return current === target ? null : target;
}
