"use client";

import { useAudit } from "../audit/AuditContext";
import type { ItemId } from "../audit/options";
import { Reveal } from "../motion/Reveal";
import { BUREAUS, REPORT_LINES, mismatches } from "./report";

const COPY: Record<ItemId, { title: string; ground: "Inaccurate" | "Outdated" | "Can't be verified"; body: string }> = {
  collection: { title: "Collections", ground: "Inaccurate", body: "The same debt counted twice, or a balance you already settled." },
  late: { title: "Late payments", ground: "Inaccurate", body: "Marked late at one bureau when your bank recorded it as on time." },
  chargeoff: { title: "Charge-offs", ground: "Outdated", body: "Most negatives must come off after seven years. A changed date can keep one on longer." },
  medical: { title: "Medical bills", ground: "Outdated", body: "The bureaus say they leave off paid medical collections and those under $500. Some still appear." },
  inquiry: { title: "Inquiries", ground: "Can't be verified", body: "A hard pull from a lender you never applied to." },
  identity: { title: "Identity errors", ground: "Inaccurate", body: "A name, address or account that belongs to someone else." },
};

const LINES = mismatches(REPORT_LINES);

export function ChallengeGrid() {
  const { quiz } = useAudit();
  return (
    <ul className="grid border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
      {LINES.map((line, i) => {
        const copy = COPY[line.item];
        const picked = quiz.items.includes(line.item);
        return (
          <Reveal key={line.item} as="li" index={i % 3} className="crd-item flex flex-col border-b border-hairline py-7 sm:px-6 sm:nth-[2n+1]:pl-0 lg:nth-[2n+1]:pl-6 lg:nth-[3n+1]:pl-0">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[1.375rem] leading-tight font-[650] tracking-[-0.018em]">{copy.title}</h3>
              <span className="flex-none text-[0.9375rem] font-[600] text-emerald">{copy.ground}</span>
            </div>
            <p className="mt-2 mb-5 max-w-[42ch] text-slate">{copy.body}</p>
            <dl className="mt-auto grid grid-cols-3 gap-1.5 text-[0.8125rem]">
              {BUREAUS.map((b) => (
                <div key={b.id} className={`rounded-[5px] px-2 py-2 ${b.id === line.odd ? "crd-odd" : "bg-paper text-slate"}`}>
                  <dt>{b.name}</dt>
                  <dd className="font-report mt-0.5 font-medium">{line.values[b.id]}</dd>
                </div>
              ))}
            </dl>
            {picked && <p className="mt-3 text-[0.9375rem] font-[600] text-emerald">You picked this in your check</p>}
          </Reveal>
        );
      })}
    </ul>
  );
}
