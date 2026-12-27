import { Actions, CLOSING } from "./Finale";
import type { Choices } from "./Dock";

const BASE = "/templates/hoick";
export const PROMISE = "House design, 3D showroom and pricing for home builders. One live model.";

/** The story in pictures, for everyone who gets the page without its moving camera. */
export function Stills({ choices }: { choices: Choices }) {
  return (
    <div className="hk-stills">
      <p className="hk-still-intro">{PROMISE}</p>
      <figure>
        <img src={`${BASE}/still-plan.webp`} width={1600} height={900} alt="The same house cut open and seen from above: living room, hall, dining room and kitchen, with all walls in pink" loading="lazy" />
        <figcaption>
          <h2>Draw it once.</h2>
        </figcaption>
      </figure>
      <figure>
        <img src={`${BASE}/still-build.webp`} width={1600} height={900} alt="The house half built, with its studs, joists and rafters standing" loading="lazy" />
        <figcaption>
          <h2>It counts every stud.</h2>
        </figcaption>
      </figure>
      <figure>
        <img src={`${BASE}/still-night.webp`} width={1600} height={900} alt="The house at dusk with light in all its windows" loading="lazy" />
        <figcaption>
          <h2>They stay for dinner.</h2>
        </figcaption>
      </figure>
      <figure>
        <img src={`${BASE}/still-room.webp`} width={1600} height={900} alt="The living room with a green sofa, a patterned rug and an open fire" loading="lazy" />
        <figcaption>
          <h2>Come in.</h2>
        </figcaption>
      </figure>
      <div className="hk-closing">
        <h2>{CLOSING}</h2>
        <Actions choices={choices} />
      </div>
    </div>
  );
}
