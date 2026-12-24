import { Hoist } from "./hoist/Hoist";
import { Keyboard } from "./keyboard/Keyboard";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Quote } from "./quote/Quote";
import { Finale } from "./sections/Finale";
import { Header } from "./sections/Header";

export default function LargoPage() {
  return (
    <>
      <SmoothScroll />
      <a href="#price" className="lg-skip">
        Skip to prices
      </a>
      <Header />
      <main>
        <Hoist />
        <Quote />
        <Keyboard />
      </main>
      <Finale />
    </>
  );
}
