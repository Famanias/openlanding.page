import { Picture } from "../assets";
import { Reveal } from "../motion/Reveal";
import { SplitLines } from "../motion/SplitLines";
import { TiltCard } from "../motion/TiltCard";
import { WOODS } from "./content";

export function Wood() {
  return (
    <section id="the-wood" className="cin-section cin-ash" aria-labelledby="wood-title">
      <div className="cin-wrap">
        <div className="cin-section-head">
          <Reveal as="p" variant="draw" className="cin-eyebrow cin-mono"><span className="cin-rule" />03 — The wood</Reveal>
          <SplitLines id="wood-title" as="h2" className="cin-h2" lines={["Three timbers.", "Three tempers."]} accentLine={1} />
          <Reveal as="p" className="cin-lead" index={2}>
            Each wood burns at its own pace. We stack the hearth so the fire hands from one to the next just as the menu does.
          </Reveal>
        </div>
        <ul className="cin-woods">
          {WOODS.map((w, i) => (
            <Reveal as="li" key={w.key} variant="card" index={i}>
              <TiltCard className="cin-wood">
                <div className="cin-wood-media">
                  <Picture assetKey={w.key} alt={w.alt} sizes="(min-width: 900px) 30vw, 100vw" className="cin-wood-pic" />
                </div>
                <div className="cin-wood-body">
                  <h3 className="cin-h3">{w.name}</h3>
                  <p className="cin-mono cin-wood-heat">{w.heat}</p>
                  <p>{w.use}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
