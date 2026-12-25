"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useAudit } from "../audit/AuditContext";
import { RollingNumber } from "../motion/RollingNumber";
import { Segments } from "../motion/Segments";
import { BASE_SCORE, LOANS, MAX_SCORE, MIN_SCORE, RATE_SOURCE, compareLoan, scorePercent, usd, type LoanType } from "./loan";

const LOAN_OPTIONS = (Object.keys(LOANS) as LoanType[]).map((id) => ({ id, label: LOANS[id].label }));

export function Calculator() {
  const { loan, setLoan, score, setScore } = useAudit();
  const [amounts, setAmounts] = useState<Record<LoanType, number>>({
    mortgage: LOANS.mortgage.defaultAmount,
    autoNew: LOANS.autoNew.defaultAmount,
    autoUsed: LOANS.autoUsed.defaultAmount,
  });
  const config = LOANS[loan];
  const amount = amounts[loan];
  const r = compareLoan(loan, score, amount);
  const years = config.months / 12;
  const same = r.extraTotal === 0;

  const sentence = same
    ? `At ${score}, you already price like a ${BASE_SCORE} score or better on a ${usd(amount)} ${config.noun}.`
    : `At ${score}, a ${usd(amount)} ${config.noun} costs about ${usd(r.extraMonthly)} more a month and ${usd(r.extraTotal)} more over ${years} years than at ${BASE_SCORE}.`;

  // Announce once the slider settles instead of on every step.
  const [announced, setAnnounced] = useState("");
  useEffect(() => {
    const id = setTimeout(() => setAnnounced(sentence), 600);
    return () => clearTimeout(id);
  }, [sentence]);

  const most = Math.max(r.yourInterest, r.baseInterest);

  return (
    <div className="grid overflow-hidden rounded-[10px] border border-hairline bg-surface lg:grid-cols-[1fr_1.1fr]">
      <div className="grid content-start gap-8 p-5 sm:p-8 lg:p-10">
        <Segments label="Loan type" options={LOAN_OPTIONS} value={loan} onChange={setLoan} />

        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="crd-score" className="font-[600]">Your score today</label>
            <output htmlFor="crd-score" className="crd-figure text-[2rem] leading-none font-[660]">{score}</output>
          </div>
          <input
            id="crd-score"
            type="range"
            className="crd-range crd-range-score mt-2"
            min={MIN_SCORE}
            max={MAX_SCORE}
            step={5}
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            style={{ "--p": `${scorePercent(score)}%` } as CSSProperties}
          />
          <div className="grid grid-cols-[26.5fr_30fr_17fr_26.5fr] text-sm text-slate" aria-hidden="true">
            <span>Poor</span>
            <span>Fair</span>
            <span>Good</span>
            <span className="text-right">Very good</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="crd-amount" className="font-[600]">Loan amount</label>
            <output htmlFor="crd-amount" className="crd-figure text-[2rem] leading-none font-[660]">{usd(amount)}</output>
          </div>
          <input
            id="crd-amount"
            type="range"
            className="crd-range mt-2"
            min={config.minAmount}
            max={config.maxAmount}
            step={config.step}
            value={amount}
            aria-valuetext={usd(amount)}
            onChange={(e) => setAmounts({ ...amounts, [loan]: Number(e.target.value) })}
            style={{ "--p": `${((amount - config.minAmount) / (config.maxAmount - config.minAmount)) * 100}%` } as CSSProperties}
          />
        </div>
      </div>

      <div className="crd-dark flex flex-col justify-between gap-8 bg-navy p-5 text-surface sm:p-8 lg:p-10">
        <div>
          <p className="text-mist">Extra interest over {years} years, compared with a {BASE_SCORE}+ score</p>
          <p className="crd-figure mt-2 text-[clamp(3.25rem,2rem+5.5vw,5.75rem)] leading-none font-[660] text-mint" data-testid="extra-total">
            <RollingNumber value={r.extraTotal} format={usd} />
          </p>
          <p className="crd-figure mt-4 text-xl font-[560]" data-testid="extra-monthly">
            {same ? (
              "You're already in the same rate band as 720."
            ) : (
              <>
                <RollingNumber value={r.extraMonthly} format={usd} /> more every month
              </>
            )}
          </p>
          <p className="sr-only" aria-live="polite">{announced}</p>
        </div>

        <dl className="grid gap-5">
          {[
            { label: `At ${score}`, apr: r.yourApr, interest: r.yourInterest, tone: "bg-surface" },
            { label: `At ${BASE_SCORE}`, apr: r.baseApr, interest: r.baseInterest, tone: "bg-mint" },
          ].map((row) => (
            <div key={row.tone} className="crd-figure flex flex-wrap items-baseline justify-between gap-x-4 tracking-normal">
              <dt className="font-[600]">
                {row.label} <span className="font-normal text-mist">{row.apr.toFixed(2)}% APR</span>
              </dt>
              <dd>{usd(row.interest)} interest</dd>
              <dd aria-hidden="true" className="mt-2 h-3 w-full overflow-hidden rounded-[3px] bg-navy-line">
                <span className={`crd-bar block h-full ${row.tone}`} style={{ transform: `scaleX(${(row.interest / most).toFixed(4)})` }} />
              </dd>
            </div>
          ))}
        </dl>

        <p className="text-sm leading-relaxed text-mist">
          An illustration, not a quote. {RATE_SOURCE[loan]}{" "}
          {r.belowTable && "The source starts at 620, so this uses its 620 to 639 rate; many lenders would charge more or decline. "}
          Your rate also depends on income, down payment, term and lender.
        </p>
      </div>
    </div>
  );
}
