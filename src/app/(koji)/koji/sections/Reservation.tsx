import type { ReactNode } from "react";
import { ReservationForm } from "../forms/ReservationForm";

export function Reservation({ dish }: { dish: ReactNode }) {
  return (
    <section className="kj-slab kj-slab--beton kj-reserve" id="reserve" aria-labelledby="kj-reserve-title">
      <header className="kj-section-head kj-reserve__head">
        <p className="kj-mono">05 · 予約 · Reserve</p>
        <h2 id="kj-reserve-title" className="kj-h2">
          Twelve seats. Two seatings.
        </h2>
      </header>
      <div className="kj-reserve__body">
        <div className="kj-reserve__form-col">
          <p className="kj-lead">
            Bookings open thirty days ahead, for parties of one to four. We hold seats for fifteen minutes past your
            time.
          </p>
          <ReservationForm />
        </div>
        <div className="kj-reserve__dish" id="dish">
          {dish}
        </div>
      </div>
    </section>
  );
}
