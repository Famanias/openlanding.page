import { ReserveForm } from "../forms/ReserveForm";
import { AmbientStage } from "../motion/AmbientStage";
import { CountUp } from "../motion/CountUp";
import { Reveal } from "../motion/Reveal";
import { SplitLines } from "../motion/SplitLines";
import { FACTS } from "./content";

export function Reserve() {
  return (
    <section id="reserve" className="cin-section cin-ash cin-reserve" aria-labelledby="reserve-title">
      <AmbientStage className="cin-ashfall">
        <span />
        <span />
        <span />
      </AmbientStage>
      <div className="cin-wrap cin-reserve-grid">
        <div>
          <Reveal as="p" variant="draw" className="cin-eyebrow cin-mono"><span className="cin-rule" />06 — The counter</Reveal>
          <SplitLines id="reserve-title" as="h2" className="cin-h2" lines={["Pull up a stool", "by the hearth."]} accentLine={1} />
          <Reveal as="p" className="cin-lead" index={2}>
            One sitting a night, Wednesday to Sunday. €145 per guest, drinks poured to the fire&apos;s pace.
          </Reveal>
          <dl className="cin-facts">
            {FACTS.map((f, i) => (
              <Reveal key={f.label} variant="settle" index={i + 3}>
                <dt className="cin-fact-value">
                  <CountUp value={f.value} />
                </dt>
                <dd className="cin-mono">{f.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <Reveal variant="settle" className="cin-reserve-card" index={1}>
          <ReserveForm />
        </Reveal>
      </div>
    </section>
  );
}
