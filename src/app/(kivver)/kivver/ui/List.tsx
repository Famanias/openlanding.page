import { useState } from "react";
import type { Home } from "../homes";
import { Back, Front, rooms, tel } from "./Sides";

/** Short rows for the panel over the quilt. */
export function Rows({ homes, pick }: { homes: Home[]; pick: (h: Home) => void }) {
  return (
    <ul className="kv-rows" data-lenis-prevent>
      {homes.map((h) => (
        <li key={h.name}>
          <button type="button" onClick={() => pick(h)}>
            <b>{h.name}</b>
            <span>{h.town}</span>
            <span data-full={!h.free}>{rooms(h)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Full cards for the still page. Each can be turned over. All are in the page, so they are there without scripts. */
export function Cards({ homes, found }: { homes: Home[]; found: Home[] }) {
  return (
    <ul className="kv-cards">
      {homes.map((h) => <Card key={h.name} home={h} fits={found.includes(h)} />)}
    </ul>
  );
}
function Card({ home, fits }: { home: Home; fits: boolean }) {
  const [back, setBack] = useState(false);
  return (
    <li data-back={back} data-fits={fits}>
      <h3>{home.name}</h3>
      <p className="kv-town">{home.town}</p>
      <Front home={home} />
      <Back home={home} />
      <p className="kv-card-foot">
        <a href={tel(home)}>{home.phone}</a>
        <button type="button" className="kv-turn" aria-pressed={back} onClick={() => setBack(!back)}>Turn it over</button>
      </p>
    </li>
  );
}
