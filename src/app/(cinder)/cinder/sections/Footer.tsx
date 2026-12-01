import { Logo } from "../brand/Logo";
import { Reveal } from "../motion/Reveal";
import { NAV } from "./content";

export function Footer() {
  return (
    <footer className="cin-footer">
      <div className="cin-wrap">
        <Reveal variant="rise" className="cin-footer-mark"><Logo /></Reveal>
        <div className="cin-footer-row">
          <address className="cin-mono">14 Kiln Yard · Open Wed–Sun · Fire lit 18:00</address>
          <nav aria-label="Footer" className="cin-footer-nav">
            {NAV.map((n) => <a key={n.href} href={n.href} className="cin-link">{n.label}</a>)}
          </nav>
          <p className="cin-mono">A fictional restaurant · openlanding.page</p>
        </div>
      </div>
    </footer>
  );
}
