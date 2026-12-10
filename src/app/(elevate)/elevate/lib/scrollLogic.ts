import { HEADER_OFFSET_PX } from './motionTokens';

export interface SectionBound {
  id: string;
  top: number;
  bottom: number;
}

/**
 * Normalize `value` linearly within `[start, end]`, clamped strictly to `[0, 1]`.
 */
export function normalizeProgress(
  value: number,
  start: number,
  end: number,
): number {
  if (
    !Number.isFinite(value) ||
    !Number.isFinite(start) ||
    !Number.isFinite(end)
  ) {
    return 0;
  }
  const span = end - start;
  if (span === 0) {
    return value >= end ? 1 : 0;
  }
  const raw = (value - start) / span;
  return Math.max(0, Math.min(1, raw));
}

/**
 * Determine which primary navigation section is currently active given
 * document scroll position `scrollY`, cached section vertical bounds, and header offset.
 *
 * Returns `null` while the visitor is still above the first tracked section (e.g. Hero),
 * or the last section whose top has crossed `scrollY + offset`.
 */
export function getActiveSectionId(
  scrollY: number,
  bounds: readonly SectionBound[],
  offset: number = HEADER_OFFSET_PX,
): string | null {
  if (!Number.isFinite(scrollY) || bounds.length === 0) {
    return null;
  }

  const safeOffset = Number.isFinite(offset) ? offset : HEADER_OFFSET_PX;
  const cursorY = scrollY + safeOffset;

  // Sort a shallow copy by top position so callers don't have to guarantee ordering.
  const ordered = [...bounds].sort((a, b) => a.top - b.top);

  if (cursorY < ordered[0].top) {
    return null;
  }

  let activeId: string | null = ordered[0].id;
  for (const section of ordered) {
    if (cursorY >= section.top) {
      activeId = section.id;
    } else {
      break;
    }
  }

  return activeId;
}
