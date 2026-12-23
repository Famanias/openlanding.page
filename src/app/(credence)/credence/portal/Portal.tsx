"use client";

import { Check, Clock, FileCheck2 } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { useInView } from "../motion/useInView";
import { Segments } from "../motion/Segments";
import { useReducedMotion } from "../motion/useReducedMotion";
import { BUREAUS } from "../overlay/report";
import { DISPUTES, LAST_DAY, countStatuses, filterDisputes, statusAt, type BureauFilter, type Status } from "./disputes";

const FILTERS: { id: BureauFilter; label: string }[] = [{ id: "all", label: "All" }, ...BUREAUS.map((b) => ({ id: b.id, label: b.name }))];
const ICONS: Record<Status, typeof Check> = { "In dispute": Clock, Deleted: Check, Verified: FileCheck2 };
const START_DAY = 12;

export function Portal() {
  const [day, setDay] = useState(START_DAY);
  const [filter, setFilter] = useState<BureauFilter>("all");
  const [touched, setTouched] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>("0px 0px -35% 0px");
  const reduced = useReducedMotion();
  const playing = inView && !touched && !reduced && day < LAST_DAY;

  // Runs the month forward once, until the visitor takes the slider.
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setDay((d) => Math.min(LAST_DAY, d + 1)), 260);
    return () => clearTimeout(id);
  }, [playing, day]);

  const rows = filterDisputes(DISPUTES, filter);
  const counts = countStatuses(DISPUTES, day);

  return (
    <div ref={ref} className="crd-light overflow-hidden rounded-[10px] bg-surface text-navy" role="group" aria-label="Client portal preview with sample data">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-hairline px-5 py-4 sm:px-6">
        <p className="font-[640]">Round 1 disputes</p>
        <p className="text-[0.9375rem] text-slate">Sample account</p>
      </div>

      <div className="px-5 pt-5 sm:px-6">
        <Segments label="Filter by bureau" options={FILTERS} value={filter} onChange={setFilter} />
      </div>

      <ul className="min-h-[27.75rem] px-5 pt-2 sm:min-h-[26.25rem] sm:px-6">
        {rows.map((d) => {
          const status = statusAt(d, day);
          const Icon = ICONS[status];
          return (
            <li key={d.id} className="flex items-center justify-between gap-3 border-b border-hairline py-3 last:border-0">
              <div data-status={status} className="min-w-0">
                <span className="crd-strike font-[620]">{d.account}</span>
                <p className="text-[0.875rem] leading-snug text-slate">
                  {status === "In dispute" ? `${BUREAUS.find((b) => b.id === d.bureau)!.name}. ${d.reason}` : d.next}
                </p>
              </div>
              <span className="crd-status flex-none" data-status={status}>
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                {status}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-hairline bg-paper px-5 py-4 sm:px-6">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="crd-day" className="font-[600]">Drag through the month</label>
          <output htmlFor="crd-day" className="crd-figure text-xl font-[660] tracking-[-0.01em]">Day {day}</output>
        </div>
        <input
          id="crd-day"
          type="range"
          className="crd-range"
          min={0}
          max={LAST_DAY}
          value={day}
          aria-valuetext={`Day ${day}: ${counts["In dispute"]} in dispute, ${counts.Deleted} deleted, ${counts.Verified} verified`}
          onPointerDown={() => setTouched(true)}
          onFocus={() => setTouched(true)}
          onChange={(e) => {
            setTouched(true);
            setDay(Number(e.target.value));
          }}
          style={{ "--p": `${(day / LAST_DAY) * 100}%` } as CSSProperties}
        />
        <p className="crd-figure text-[0.9375rem] tracking-normal text-slate" data-testid="portal-counts">
          {counts["In dispute"]} in dispute, {counts.Deleted} deleted, {counts.Verified} verified
        </p>
      </div>
    </div>
  );
}
