"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "./profile";
import { RollLink } from "./RollLink";

export function Header() {
  const [staff, setStaff] = useState("6");
  useEffect(() => {
    const onStaff = (event: Event) => setStaff((event as CustomEvent<string>).detail);
    window.addEventListener("allhands:staff", onStaff);
    return () => window.removeEventListener("allhands:staff", onStaff);
  }, []);
  return (
    <header className="ah-header">
      <a href="#top" className="ah-badge">
        <strong>{PROFILE.name}</strong>
        <span className="ah-count">
          Staff:{" "}
          <span className="ah-reel">
            <span style={{ transform: `translateY(${(Number(staff) - 1) * -(100 / 6)}%)` }}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <i key={n} aria-hidden={String(n) !== staff}>
                  {n}
                </i>
              ))}
            </span>
          </span>
        </span>
      </a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#record">Record</a>
        <RollLink href="#contact" label="Say hello" truth="Hello" />
      </nav>
    </header>
  );
}
