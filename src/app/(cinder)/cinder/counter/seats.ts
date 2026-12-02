export const SEAT_COUNT = 12;
export const MAX_PARTY = 4;

/** Small string hash (FNV-1a) so a date always shows the same booked seats. */
function hash(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function takenSeats(date: string): number[] {
  let state = hash(date) || 1;
  const next = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0x100000000;
  };
  const count = 3 + Math.floor(next() * 4);
  const taken = new Set<number>();
  while (taken.size < count) taken.add(1 + Math.floor(next() * SEAT_COUNT));
  return [...taken].sort((a, b) => a - b);
}

export function toggleSeat(selected: readonly number[], seat: number, taken: readonly number[]): readonly number[] {
  if (seat < 1 || seat > SEAT_COUNT || taken.includes(seat)) return selected;
  if (selected.includes(seat)) return selected.filter((s) => s !== seat);
  if (selected.length >= MAX_PARTY) return selected;
  return [...selected, seat].sort((a, b) => a - b);
}
