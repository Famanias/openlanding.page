import { Reveal } from "../motion/Reveal";

const TERMS = [
  { big: "Free.", small: "Your first picture costs nothing. More are $2 a month." },
  { big: "Yours.", small: "Take it out today and it's in your bank tomorrow." },
  { big: "Apart.", small: "Your dots sit in their own account, never in ours." },
];

export function Terms() {
  return (
    <section id="terms" className="fk-terms" data-scene="terms" aria-labelledby="fk-terms-title">
      <div className="fk-pin">
        <h2 id="fk-terms-title" className="fk-lead">
          The small print
        </h2>
        <ul>
          {TERMS.map(({ big, small }, i) => (
            <Reveal as="li" kind="wipe" index={i} key={big}>
              <span className="fk-display">{big}</span>
              <span>{small}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
