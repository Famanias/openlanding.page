import { Logo } from "../brand/Logo";
import { PHONE } from "./contact";

const DISCLOSURES = [
  {
    title: "Your right to dispute for free",
    body: "You have a right to dispute inaccurate information in your credit report by contacting the credit bureau directly, at no charge. Neither you nor any credit repair company has the right to have accurate, current and verifiable information removed from your report. A bureau must remove accurate negative information only if it is over seven years old. Bankruptcy information can be reported for ten years.",
  },
  {
    title: "No guaranteed results",
    body: "Credence does not promise any score change, deletion, loan approval or interest rate. Sample timelines, letters and account data on this page are illustrations, not client results.",
  },
  {
    title: "Payment and cancellation",
    body: "Under the Credit Repair Organizations Act, we may not charge you until the promised services are fully performed. You will get a written contract and a separate statement of your rights before you sign, and you may cancel without penalty before midnight of the third business day after signing.",
  },
  {
    title: "Who we are",
    body: "Credence is a fictional credit repair organization. It is not a lender, law firm or credit bureau, and is not affiliated with or endorsed by Equifax, Experian, TransUnion, FICO or VantageScore. Those names belong to their owners.",
  },
];

export function Footer() {
  return (
    <footer className="crd-defer crd-dark border-t border-navy-line bg-navy pt-14 pb-32 text-surface md:pb-14">
      <div className="crd-wrap">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Logo />
          <p className="flex flex-wrap gap-x-7 gap-y-2">
            <a href={PHONE.tel} className="crd-link">Call {PHONE.label}</a>
            <a href="https://www.annualcreditreport.com" className="crd-link">Get your free reports</a>
            <a href="https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/" className="crd-link">CFPB credit guide</a>
          </p>
        </div>
        <div className="mt-12 grid gap-x-12 gap-y-8 text-[0.9375rem] leading-relaxed md:grid-cols-2">
          {DISCLOSURES.map((d) => (
            <div key={d.title}>
              <h2 className="font-[640]">{d.title}</h2>
              <p className="mt-1.5 max-w-[68ch] text-mist">{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
