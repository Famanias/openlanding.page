import { ProblemBoard } from "./board/ProblemBoard";
import { BookingFooter } from "./booking/BookingFooter";
import { ClimbHero } from "./climb/ClimbHero";
import { SmoothScroll } from "./motion/SmoothScroll";
import { PassLedger } from "./passes/PassLedger";
import { Header } from "./sections/Header";

export default function CruxPage() {
  return (
    <>
      <SmoothScroll />
      <a href="#problems" className="cx-skip">
        Skip to problem board
      </a>
      <Header />
      <main className="cx-main">
        <ClimbHero />
        <ProblemBoard />
        <PassLedger />
        <BookingFooter />
      </main>
    </>
  );
}
