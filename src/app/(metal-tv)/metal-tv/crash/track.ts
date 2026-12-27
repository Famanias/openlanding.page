/** The recorded crash: every pose of every piece, made once by scripts/bake-metal-tv-crash.mjs. */
export type Track = {
  /** Pieces in order: bricks, slabs, merlons, then the robot and the ball. */
  count: number;
  kinds: number[];
  /** Seconds of each recorded moment. */
  times: Float32Array;
  /** x, y, z, qx, qy, qz, qw per piece, per moment. */
  poses: Float32Array;
  duration: number;
};

const POSITION = 40 / 32767;
const ROTATION = 1 / 8191;

export function decodeTrack(buffer: ArrayBuffer): Track {
  const raw = new Int16Array(buffer);
  const [count, moments, hz, kindCount] = raw;
  const kinds = [...raw.subarray(4, 4 + kindCount)];
  const times = Float32Array.from(raw.subarray(4 + kindCount, 4 + kindCount + moments), (f) => f / hz);
  const poses = new Float32Array(count * moments * 7);
  let at = 4 + kindCount + moments;
  for (let piece = 0; piece < count; piece++)
    for (let c = 0; c < 7; c++) {
      let value = 0;
      for (let k = 0; k < moments; k++) {
        value += raw[at++];
        poses[(k * count + piece) * 7 + c] = value * (c < 3 ? POSITION : ROTATION);
      }
    }
  return { count, kinds, times, poses, duration: times[moments - 1] };
}

/** Writes every pose at `t` seconds into `out`, blending between the two nearest moments. */
export function samplePoses(track: Track, t: number, out: Float32Array): Float32Array {
  const { times, poses, count } = track;
  const time = Math.min(Math.max(t, 0), track.duration);
  let low = 0;
  let high = times.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (times[middle] <= time) low = middle;
    else high = middle;
  }
  const mix = (time - times[low]) / (times[high] - times[low]);
  const a = low * count * 7;
  const b = high * count * 7;
  for (let i = 0; i < count * 7; i += 7) {
    for (let c = 0; c < 7; c++) out[i + c] = poses[a + i + c] + (poses[b + i + c] - poses[a + i + c]) * mix;
    const length = Math.hypot(out[i + 3], out[i + 4], out[i + 5], out[i + 6]);
    for (let c = 3; c < 7; c++) out[i + c] /= length;
  }
  return out;
}

export async function loadTrack(url: string): Promise<Track> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`No crash recording: ${response.status}`);
  const { gzip } = (await response.json()) as { gzip: string };
  const packed = new Blob([Uint8Array.from(atob(gzip), (c) => c.charCodeAt(0))]);
  return decodeTrack(await new Response(packed.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}
