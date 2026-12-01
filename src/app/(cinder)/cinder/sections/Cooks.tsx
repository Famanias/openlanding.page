import { Picture } from "../assets";
import { Reveal } from "../motion/Reveal";
import { SplitLines } from "../motion/SplitLines";

export function Cooks() {
  return (
    <section id="the-cooks" className="cin-section cin-coal" aria-labelledby="cooks-title">
      <div className="cin-wrap cin-cooks-grid">
        <Reveal variant="wipe" className="cin-cooks-media">
          <Picture
            assetKey="cooks-hands"
            alt="A cook's hands raking glowing embers with a steel rake"
            sizes="(min-width: 900px) 40vw, 100vw"
            className="cin-cooks-pic"
          />
        </Reveal>
        <div>
          <Reveal as="p" variant="draw" className="cin-eyebrow cin-mono"><span className="cin-rule" />05 — The cooks</Reveal>
          <h2 id="cooks-title" className="cin-sr-only">The cooks</h2>
          <SplitLines
            as="blockquote"
            className="cin-quote"
            lines={["“We don't set the fire", "to the menu. We write", "the menu to the fire.”"]}
            accentLine={2}
          />
          <Reveal as="p" className="cin-cooks-sign cin-mono" index={3}>Ines Marrow &amp; Teo Brandt · cooks, fire-tenders</Reveal>
          <Reveal as="p" index={4} className="cin-cooks-body">
            Ines and Teo spent a decade cooking over coal in Basque asadores and Hokkaido robata bars. Cinder is the counter they wanted to sit at: no tickets, no pass, just the two of them, the hearth and twelve guests watching it burn.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
