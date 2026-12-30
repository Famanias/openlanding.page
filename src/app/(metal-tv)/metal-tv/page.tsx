import { Toast } from "./key/Toast";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Auto } from "./sections/Auto";
import { Finale } from "./sections/Finale";
import { Header } from "./sections/Header";
import { Knockdown } from "./sections/Knockdown";
import { Reach } from "./sections/Reach";
import { Teeth } from "./sections/Teeth";
import { Tools } from "./sections/Tools";
import { Stage } from "./stage/Stage";
import { STILL } from "./still";

export default function MetalTvPage() {
  return (
    <>
      {/* Here and not in the layout, because the HTML download only takes the page. */}
      <style>{`@media (prefers-reduced-motion:reduce){${STILL}}`}</style>
      <SmoothScroll />
      <a href="#tools" className="mt-skip">
        Skip the crash
      </a>
      <Header />
      <main>
        <Stage />
        <Teeth color="plate" />
        <Tools />
        <Teeth color="iron" />
        <Auto />
        <Teeth color="plate" />
        <Reach />
        <Teeth color="glow" />
        <Knockdown />
      </main>
      <Teeth color="tv" />
      <Finale />
      <Toast />
    </>
  );
}
