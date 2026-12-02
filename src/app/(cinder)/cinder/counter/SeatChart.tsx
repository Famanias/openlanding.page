"use client";

import type { CSSProperties } from "react";
import { SEAT_COUNT } from "./seats";

type SeatChartProps = {
  selected: readonly number[];
  taken: readonly number[];
  onToggle: (seat: number) => void;
  invalid?: boolean;
  describedBy?: string;
};

const SEATS = Array.from({ length: SEAT_COUNT }, (_, i) => i + 1);

/** The counter is a shallow arc around the hearth; seats are toggle buttons. */
export function SeatChart({ selected, taken, onToggle, invalid, describedBy }: SeatChartProps) {
  return (
    <fieldset className="cin-seats" aria-invalid={invalid || undefined} aria-describedby={describedBy}>
      <legend className="cin-label cin-mono">Seats at the counter</legend>
      <div className="cin-seats-hearth" aria-hidden="true"><span className="cin-mono">hearth</span></div>
      <div className="cin-seats-row">
        {SEATS.map((seat, i) => {
          const isTaken = taken.includes(seat);
          const isSelected = selected.includes(seat);
          // Lift outer seats so the row reads as an arc around the fire.
          const arc = Math.pow((i - (SEAT_COUNT - 1) / 2) / ((SEAT_COUNT - 1) / 2), 2);
          return (
            <button
              key={seat}
              type="button"
              className="cin-seat"
              data-state={isTaken ? "taken" : isSelected ? "selected" : "open"}
              aria-pressed={isSelected}
              disabled={isTaken}
              aria-label={`Seat ${seat}${isTaken ? ", booked" : ""}`}
              onClick={() => onToggle(seat)}
              style={{ "--arc": arc, "--i": i } as CSSProperties}
            >
              {seat}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
