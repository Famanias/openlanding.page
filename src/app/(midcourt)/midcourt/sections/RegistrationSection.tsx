import { Reveal } from "../motion/Reveal";
import { RegistrationForm } from "../forms/RegistrationForm";

export function RegistrationSection() {
  return (
    <section
      id="register"
      className="mc-band-chalk py-16 lg:py-24 border-t border-[var(--mc-border-light)] scroll-mt-16"
    >
      <div className="mc-container space-y-10">
        <Reveal variant="rise">
          <div className="max-w-2xl">
            <span className="mc-mono text-xs font-semibold uppercase text-[var(--mc-steel)]">
              03 · TEAM &amp; COACH REGISTRATION
            </span>
            <h2 className="mc-display mc-h2 mt-2 text-[var(--mc-arena)]">
              LOCK YOUR ROSTER SPOT
            </h2>
            <p className="mt-3 text-[var(--mc-steel)]">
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
