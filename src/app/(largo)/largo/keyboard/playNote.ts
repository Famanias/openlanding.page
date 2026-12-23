let context: AudioContext | null = null;

/** A soft struck string: a few decaying partials, only ever started by a click or key press. */
export function playNote(hz: number) {
  try {
    context ??= new AudioContext();
    void context.resume();
    const now = context.currentTime;
    const out = context.createGain();
    out.gain.value = 0.16;
    out.connect(context.destination);
    [1, 2, 3, 4.02, 5.04].forEach((partial, i) => {
      const osc = context!.createOscillator();
      const gain = context!.createGain();
      osc.frequency.value = hz * partial;
      osc.type = "sine";
      const life = 2.4 / (1 + i * 0.8);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(1 / (1 + i * 1.7), now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + life);
      osc.connect(gain).connect(out);
      osc.start(now);
      osc.stop(now + life);
    });
  } catch {
    // No audio device: the keys still work, silently.
  }
}
