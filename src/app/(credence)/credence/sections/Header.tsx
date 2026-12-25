import { Phone } from "lucide-react";
import { Logo } from "../brand/Logo";
import { PHONE } from "./contact";

export function Header() {
  return (
    <header className="crd-header crd-dark">
      <div className="crd-wrap crd-header-row">
        <a href="#top" aria-label="Credence, back to top" className="mr-auto rounded text-surface no-underline">
          <Logo />
        </a>
        <a href={PHONE.tel} aria-label={`Call ${PHONE.label}`} className="inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-md font-[600] text-surface no-underline sm:px-3">
          <Phone aria-hidden="true" className="h-[1.125rem] w-[1.125rem] text-mint" />
          <span className="crd-link crd-figure hidden tracking-normal sm:inline">{PHONE.label}</span>
        </a>
        <a href="#start" className="crd-btn crd-btn-mint">
          Start audit
        </a>
      </div>
      <span className="crd-progress" aria-hidden="true" />
    </header>
  );
}
