"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { SeatChart } from "../counter/SeatChart";
import { MAX_PARTY, takenSeats, toggleSeat } from "../counter/seats";
import { validateReservation, type ReservationErrors } from "./reserve";

type Status = "idle" | "sending" | "done";

function isoToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function ReserveForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const [seats, setSeats] = useState<readonly number[]>([]);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [shake, setShake] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setMinDate(isoToday());
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const taken = useMemo(() => (date ? takenSeats(date) : []), [date]);

  const onDate = (value: string) => {
    setDate(value);
    // Seats booked on the new evening can't stay selected.
    const nowTaken = value ? takenSeats(value) : [];
    setSeats((s) => s.filter((seat) => !nowTaken.includes(seat)));
    setErrors((e) => (e.date ? { ...e, date: undefined } : e));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateReservation({ name, email, date, seats }, minDate ?? isoToday());
    setErrors(result.errors);
    if (!result.ok) {
      setShake((n) => n + 1);
      const first = Object.keys(result.errors)[0];
      document.getElementById(`cin-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    // Demo only: there is no backend, so simulate the hold.
    timerRef.current = window.setTimeout(() => setStatus("done"), 900);
  };

  if (status === "done") {
    return (
      <div className="cin-success" role="status">
        <div className="cin-success-badge" aria-hidden="true">
          <span className="cin-success-ember" />
          <svg width="20" height="20" viewBox="0 0 20 20" className="cin-success-check">
            <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="cin-mono">Held for {date} · seats {seats.join(", ")}</p>
        <p className="cin-success-title">Your seat is warm.</p>
        <p>We light the fire at 18:00. Arrive by 17:50 and we&apos;ll pour you something by the hearth.</p>
        <button type="button" className="cin-btn cin-btn-ghost" onClick={() => { setStatus("idle"); setSeats([]); }}>
          <span>Book another evening</span>
        </button>
      </div>
    );
  }

  const shakePhase = shake % 2 === 0 ? "a" : "b";

  return (
    <form className="cin-form" onSubmit={onSubmit} noValidate aria-busy={status === "sending"}>
      <div className="cin-field" data-shake={errors.name ? shakePhase : undefined}>
        <label htmlFor="cin-name" className="cin-label cin-mono">Name</label>
        <input
          id="cin-name"
          className="cin-input"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
          }}
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "cin-name-err" : undefined}
        />
        {errors.name && <p id="cin-name-err" className="cin-error">{errors.name}</p>}
      </div>
      <div className="cin-field" data-shake={errors.email ? shakePhase : undefined}>
        <label htmlFor="cin-email" className="cin-label cin-mono">Email</label>
        <input
          id="cin-email"
          type="email"
          className="cin-input"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
          }}
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "cin-email-err" : undefined}
        />
        {errors.email && <p id="cin-email-err" className="cin-error">{errors.email}</p>}
      </div>
      <div className="cin-field" data-shake={errors.date ? shakePhase : undefined}>
        <label htmlFor="cin-date" className="cin-label cin-mono">Evening</label>
        <input
          id="cin-date"
          type="date"
          className="cin-input"
          value={date}
          min={minDate}
          onChange={(e) => onDate(e.target.value)}
          aria-invalid={!!errors.date}
          aria-describedby={errors.date ? "cin-date-err" : undefined}
        />
        {errors.date && <p id="cin-date-err" className="cin-error">{errors.date}</p>}
      </div>
      <div className="cin-field cin-field-wide" id="cin-seats" tabIndex={-1} data-shake={errors.seats ? shakePhase : undefined}>
        <SeatChart
          selected={seats}
          taken={taken}
          onToggle={(seat) => {
            setSeats((s) => toggleSeat(s, seat, taken));
            if (errors.seats) setErrors((err) => ({ ...err, seats: undefined }));
          }}
          invalid={!!errors.seats}
          describedBy="cin-seats-hint"
        />
        <p id="cin-seats-hint" className={errors.seats ? "cin-error" : "cin-hint"}>
          {errors.seats ?? `${seats.length} of ${MAX_PARTY} chosen${date ? "" : " · pick an evening to see what's free"}`}
        </p>
      </div>
      <button type="submit" className="cin-btn cin-btn-ember cin-field-wide" disabled={status === "sending"}>
        <span>{status === "sending" ? "Holding your seats…" : "Hold my seats"}</span>
      </button>
    </form>
  );
}
