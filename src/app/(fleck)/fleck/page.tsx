import { SmoothScroll } from "./motion/SmoothScroll";
import { Print } from "./print/Print";
import { Close } from "./sections/Close";
import { Dots } from "./sections/Dots";
import { Goals } from "./sections/Goals";
import { Header } from "./sections/Header";
import { Story } from "./sections/Story";
import { Terms } from "./sections/Terms";

export default function FleckPage() {
  return (
    <>
      <SmoothScroll />
      <a href="#goals" className="fk-skip">
        Skip the story
      </a>
      <Print />
      <Header />
      <main className="fk-main">
        <Story />
        <Goals />
        <Dots />
        <Terms />
        <Close />
      </main>
    </>
  );
}
