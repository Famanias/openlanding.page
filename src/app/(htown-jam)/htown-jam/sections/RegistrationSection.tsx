import { Reveal } from "../motion/Reveal";
import { RegistrationForm } from "../forms/RegistrationForm";

export function RegistrationSection() {
  return (
    <section id="register" className="hj-band-chalk py-16 lg:py-24 border-t border-[var(--hj-border-light)]">
      <div className="hj-container space-y-10">
        <Reveal variant="rise">
          <div className="max-w-2xl">
            <span className="hj-mono text-xs font-semibold uppercase text-[var(--hj-steel)]">
              03 · TEAM &amp; COACH REGISTRATION
            </span>
            <h2 className="hj-display hj-h2 mt-2 text-[var(--hj-arena)]">
              LOCK YOUR ROSTER SPOT
            </h2>
            <p className="mt-3 text-[var(--hj-steel)]">
              Register one or multiple teams with automatic $25 multi-team discounts and instant
              fee calculation.
            </p>
          </div>
        </Reveal>

        <RegistrationForm />
      </div>
    </section>
  );
}
