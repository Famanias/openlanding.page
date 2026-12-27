import { Chart } from "./chart/Chart";
import { Contact } from "./contact/Contact";
import { Header } from "./Header";
import { Lineup } from "./lineup/Lineup";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Record } from "./record/Record";
import { Work } from "./work/Work";

export default function AllHandsPage() {
  return (
    <>
      <SmoothScroll />
      <a href="#work" className="ah-skip">
        Skip to work
      </a>
      <Header />
      <main>
        <Lineup />
        <Work />
        <Chart />
        <Record />
      </main>
      <Contact />
    </>
  );
}
