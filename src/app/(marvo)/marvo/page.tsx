import { Details } from "./details/Details";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Ride } from "./ride/Ride";
import { Finale } from "./sections/Finale";
import { Header } from "./sections/Header";
import { WashBay } from "./wash/WashBay";

export default function MarvoPage() {
  return (
    <>
      <SmoothScroll />
      <a href="#washes" className="mv-skip">
        Skip to prices
      </a>
      <Header />
      <main>
        <Ride />
        <WashBay />
        <Details />
      </main>
      <Finale />
    </>
  );
}
