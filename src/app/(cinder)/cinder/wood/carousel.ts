export function wrapIndex(index: number, count: number): number {
  if (count <= 0) return 0;
  return ((index % count) + count) % count;
}

/** Wraps a continuous scroll offset into [0, span) so the track loops seamlessly. */
export function wrapOffset(offset: number, span: number): number {
  if (!Number.isFinite(offset) || span <= 0) return 0;
  const wrapped = ((offset % span) + span) % span;
  return wrapped === span ? 0 : wrapped;
}

/** Returns the index of the timber nearest the leading focus slot for a continuous offset. */
export function activeCardAtOffset(offset: number, stride: number, count: number): number {
  if (stride <= 0 || count <= 0) return 0;
  const span = stride * count;
  const wrapped = wrapOffset(offset, span);
  return wrapIndex(Math.round(wrapped / stride), count);
}
