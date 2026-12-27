import { CLADDINGS } from "../house/cladding";
import { pitch, ROOFS, roofState } from "../house/roof";
import { COVERINGS } from "../house/roofing";
import type { Choices } from "./Dock";
import { dollars, priceOf } from "./price";

/** The address is made up. Put your own here. */
export const EMAIL = "hello@hoick.example";
export const DEMO = `mailto:${EMAIL}?subject=${encodeURIComponent("Book a demo")}`;

export function describe(c: Choices) {
  const roof = roofState(c.roof, c.height);
  return {
    line: `${ROOFS[c.roof].name} roof at ${Math.round(pitch(roof))}°, ${COVERINGS[c.covering].name.toLowerCase()}, ${CLADDINGS[c.cladding].name.toLowerCase()} walls`,
    price: dollars(priceOf(c.roof, roof, c.covering, c.cladding)),
  };
}

export const CLOSING = "Sold before it’s built";

export function Actions({ choices }: { choices: Choices }) {
  const { line, price } = describe(choices);
  const mail = `mailto:?subject=${encodeURIComponent("A house from Hoick")}&body=${encodeURIComponent(`${line}.\nDemo price: ${price}. Not a real offer.`)}`;
  return (
    <>
      <p className="hk-sheet">
        {line}. {price}, demo price. <a href={mail}>Email this house</a>
      </p>
      <a className="hk-button" href={DEMO}>
        <span>Book a demo</span>
      </a>
    </>
  );
}
