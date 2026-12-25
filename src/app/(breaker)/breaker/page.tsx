import { Guardrails } from "./guardrails/Guardrails";
import { BreakerLab } from "./lab/BreakerLab";
import { SmoothScroll } from "./motion/SmoothScroll";
import { PanelHero } from "./panel/PanelHero";
import { Connect } from "./sections/Connect";
import { Header } from "./sections/Header";

export default function BreakerPage() {
  return (
    <>
      <SmoothScroll />
      <a href="#lab" className="bk-skip">
        Skip to interactive panel
      </a>
      <Header />
      <main className="bk-main">
        <PanelHero />
        <BreakerLab />
        <Guardrails />
        <Connect />
      </main>
    </>
  );
}
