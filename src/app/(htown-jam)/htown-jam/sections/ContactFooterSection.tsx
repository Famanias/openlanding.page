import { BrandLockup } from "../brand/Logo";
import { CONTACT_INFO } from "../data/content";
import { ContactForm } from "../forms/ContactForm";
import { Reveal } from "../motion/Reveal";

export function ContactFooterSection() {
  return (
    <>
      <section id="contact" className="hj-band-arena py-16 lg:py-24">
        <div className="hj-container grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <Reveal variant="rise">
              <span className="hj-mono text-xs text-[var(--hj-orange)]">
                08 · CONTACT HOUSTON OPS
              </span>
              <h2 className="hj-display hj-h2 mt-2 text-[var(--hj-white)]">
                GET IN THE BRACKET
              </h2>
              <p className="mt-3 text-[var(--hj-muted-dark)]">
                Questions about multi-team discounts, division seeding, or concourse booths? Reach
                our Houston tournament desk directly.
              </p>
            </Reveal>

            <div className="space-y-3 rounded-xl border border-[var(--hj-border-dark)] bg-[var(--hj-tunnel)] p-5 text-sm">
              <div>
                <div className="hj-mono text-xs text-[var(--hj-orange)]">EMAIL</div>
                <div>{CONTACT_INFO.email}</div>
              </div>
              <div>
                <div className="hj-mono text-xs text-[var(--hj-orange)]">PHONE</div>
                <div>{CONTACT_INFO.phone}</div>
              </div>
              <div>
                <div className="hj-mono text-xs text-[var(--hj-orange)]">HEADQUARTERS</div>
                <div className="text-[var(--hj-muted-dark)]">{CONTACT_INFO.headquarters}</div>
              </div>
              <div>
                <div className="hj-mono text-xs text-[var(--hj-orange)]">HOURS</div>
                <div className="text-[var(--hj-muted-dark)]">{CONTACT_INFO.hours}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="hj-band-arena border-t border-[var(--hj-border-dark)] py-10">
        <div className="hj-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <BrandLockup />
            <p className="text-xs text-[var(--hj-muted-dark)]">
              Built for Houston Hardwood · Youth, High School &amp; Adult Basketball Tournaments.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 hj-mono text-xs">
            <a href="#home" className="hj-focus hover:text-[var(--hj-orange)]">
              Back to Top
            </a>
            <a href="#events" className="hj-focus hover:text-[var(--hj-orange)]">
              Bracket
            </a>
            <a href="#register" className="hj-focus hover:text-[var(--hj-orange)]">
              Register
            </a>
            <a href="#sponsors" className="hj-focus hover:text-[var(--hj-orange)]">
              Sponsors
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
