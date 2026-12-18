import { BrandLockup } from "../brand/Logo";
import { CONTACT_INFO } from "../data/content";
import { ContactForm } from "../forms/ContactForm";
import { Reveal } from "../motion/Reveal";

export function ContactFooterSection() {
  return (
    <>
      <section id="contact" className="mc-band-arena py-16 lg:py-24 scroll-mt-16">
        <div className="mc-container grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <Reveal variant="rise">
              <span className="mc-mono text-xs text-[var(--mc-orange)]">
                08 · CONTACT TOURNAMENT OPS
              </span>
              <h2 className="mc-display mc-h2 mt-2 text-[var(--mc-white)]">
                GET IN THE BRACKET
              </h2>
              <p className="mt-3 text-[var(--mc-muted-dark)]">
                Questions about multi-team discounts, division seeding, or concourse booths? Reach
                our tournament desk directly.
              </p>
            </Reveal>

            <div className="space-y-3 rounded-xl border border-[var(--mc-border-dark)] bg-[var(--mc-tunnel)] p-5 text-sm">
              <div>
                <div className="mc-mono text-xs text-[var(--mc-orange)]">EMAIL</div>
                <div>{CONTACT_INFO.email}</div>
              </div>
              <div>
                <div className="mc-mono text-xs text-[var(--mc-orange)]">PHONE</div>
                <div>{CONTACT_INFO.phone}</div>
              </div>
              <div>
                <div className="mc-mono text-xs text-[var(--mc-orange)]">HEADQUARTERS</div>
                <div className="text-[var(--mc-muted-dark)]">{CONTACT_INFO.headquarters}</div>
              </div>
              <div>
                <div className="mc-mono text-xs text-[var(--mc-orange)]">HOURS</div>
                <div className="text-[var(--mc-muted-dark)]">{CONTACT_INFO.hours}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="mc-band-arena border-t border-[var(--mc-border-dark)] py-10">
        <div className="mc-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <BrandLockup />
            <p className="text-xs text-[var(--mc-muted-dark)]">
              Built for Arena Hardwood · Youth, High School &amp; Adult Basketball Tournaments.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 mc-mono text-xs">
            <a href="#home" className="mc-focus hover:text-[var(--mc-orange)]">
              Back to Top
            </a>
            <a href="#events" className="mc-focus hover:text-[var(--mc-orange)]">
              Bracket
            </a>
            <a href="#register" className="mc-focus hover:text-[var(--mc-orange)]">
              Register
            </a>
            <a href="#sponsors" className="mc-focus hover:text-[var(--mc-orange)]">
              Sponsors
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
