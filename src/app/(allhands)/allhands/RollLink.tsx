import type { AnchorHTMLAttributes } from "react";
import { PROFILE } from "./profile";

/** The label rolls over on hover to admit who will actually be doing it. */
export function RollLink({ label, truth = `It's ${PROFILE.short}`, tone = "ink", ...rest }: { label: string; truth?: string; tone?: "ink" | "lilac" } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...rest} className={`ah-btn ah-btn--${tone} ${rest.className ?? ""}`}>
      <span className="ah-roll">
        <span>{label}</span>
        <span aria-hidden="true">{truth}</span>
      </span>
    </a>
  );
}
