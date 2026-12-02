import { Reveal } from "../motion/Reveal";
import { SplitLines } from "../motion/SplitLines";
import { WoodCarousel } from "../wood/WoodCarousel";
import { WOODS } from "./content";

export function Wood() {
  return (
    <section id="the-wood" className="cin-section cin-ash" aria-labelledby="wood-title">
      <div className="cin-wrap">
        <div className="cin-section-head">
          <Reveal as="p" variant="draw" className="cin-eyebrow cin-mono"><span className="cin-rule" />04 — The wood</Reveal>
          <SplitLines id="wood-title" as="h2" className="cin-h2" lines={["Three timbers.", "Three tempers."]} accentLine={1} />
          <Reveal as="p" className="cin-lead" index={2}>
            Each wood burns at its own pace. We stack the hearth so the fire hands from one to the next just as the menu does.
          </Reveal>
        </div>
        <Reveal variant="settle" index={1}>
          <WoodCarousel woods={WOODS} />
        </Reveal>
      </div>
    </section>
  );
}
