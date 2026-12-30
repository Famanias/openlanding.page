import { NEEDS, type Need } from "../homes";

type Props = { id: string; needs: Need[]; free: boolean; toggle: (n: Need) => void; setFree: (v: boolean) => void };

/** Real checkboxes. Ticking one fills the homes that fit with stuffing. */
export function Needs({ id, needs, free, toggle, setFree }: Props) {
  return (
    <fieldset className="kv-needs">
      <legend className="kv-hidden">What the home must have</legend>
      {NEEDS.map((n) => (
        <label key={n.id} data-on={needs.includes(n.id)}>
          <input type="checkbox" name={`${id}-${n.id}`} checked={needs.includes(n.id)} onChange={() => toggle(n.id)} />
          <Sewn />
          <span>{n.label}</span>
        </label>
      ))}
      <label data-on={free}>
        <input type="checkbox" name={`${id}-free`} checked={free} onChange={() => setFree(!free)} />
        <Sewn />
        <span>Room free</span>
      </label>
    </fieldset>
  );
}

/** A shirt button. Ticked, it is sewn on with a cross. */
const Sewn = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" className="kv-b-rim" />
    <circle cx="12" cy="12" r="7.2" className="kv-b-face" />
    {[[9.2, 9.2], [14.8, 9.2], [9.2, 14.8], [14.8, 14.8]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" className="kv-b-hole" />)}
    <path d="M9.2 9.2 14.8 14.800M14.8 9.2 9.2 14.8" className="kv-b-thread" pathLength="1" />
  </svg>
);
