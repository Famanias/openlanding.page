import { MenuLedger } from "../menu/MenuLedger";
import { Reveal } from "../motion/Reveal";
import { SplitLines } from "../motion/SplitLines";

export function Menu() {
  return (
    <section id="the-menu" className="cin-section cin-ash cin-menu" aria-labelledby="menu-title">
      <div className="cin-wrap">
        <div className="cin-section-head">
          <Reveal as="p" variant="draw" className="cin-eyebrow cin-mono"><span className="cin-rule" />03 — The menu</Reveal>
          <SplitLines id="menu-title" as="h2" className="cin-h2" lines={["The evening,", "in full."]} accentLine={1} />
          <Reveal as="p" className="cin-lead" index={2}>
            Seven plates in the order the fire permits them. Skim the sheet or select a course to inspect its dish and temperature.
          </Reveal>
        </div>
        <Reveal variant="settle" index={1}>
          <MenuLedger />
        </Reveal>
      </div>
    </section>
  );
}
