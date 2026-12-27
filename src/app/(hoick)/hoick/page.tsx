import { Stage } from "./stage/Stage";
import { STILL } from "./still";
import { Logo } from "./ui/Logo";

export default function HoickPage() {
  return (
    <>
      {/* Here and not in the layout, because the HTML download only takes the page. */}
      <style>{`@media (prefers-reduced-motion:reduce){${STILL}}`}</style>
      <a href="#book" className="hk-skip">
        Skip the tour
      </a>
      <header className="hk-header">
        <a href="#top" aria-label="Hoick, back to the start">
          <Logo />
        </a>
        <a className="hk-button hk-button--small" href="#book">
          <span>Book a demo</span>
        </a>
      </header>
      <main>
        <Stage />
      </main>
      <footer className="hk-footer">
        <p>
          <b>hoick</b> <i>verb</i> to pull something up sharply.
        </p>
        <p>Hoick is a made-up company. All prices are for show.</p>
      </footer>
    </>
  );
}
