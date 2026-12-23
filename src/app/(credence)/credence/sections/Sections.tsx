import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { Calculator } from "../calculator/Calculator";
import { Heading, Reveal } from "../motion/Reveal";
import { ChallengeGrid } from "../overlay/ChallengeGrid";
import { OverlayStage } from "../overlay/OverlayStage";
import { Portal } from "../portal/Portal";
import { GoalProof } from "../proof/GoalProof";
import { Letters } from "../proof/Letters";
import { PHONE } from "./contact";

export function Cost() {
  return (
    <section id="cost" className="py-20 sm:py-28">
      <div className="crd-wrap">
        <div className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-14">
          <Heading lines={["See what a lower", "score costs you"]} />
          <Reveal as="p" index={1} className="max-w-[46ch] text-[1.125rem] text-slate">
            Lenders price loans in score bands. Move the sliders to see the gap between your band and the one a 720 score gets.
          </Reveal>
        </div>
        <Reveal variant="wipe">
          <Calculator />
        </Reveal>
      </div>
    </section>
  );
}

export function Challenge() {
  return (
    <section id="challenge" className="overflow-x-clip bg-surface pt-20 sm:pt-28">
      <div className="crd-wrap">
        <Heading lines={["Three bureaus keep three", "versions of you"]} />
        <Reveal as="p" index={1} className="mt-5 max-w-[52ch] text-[1.125rem] text-slate">
          When one of them disagrees with the other two, that line is worth a question.
        </Reveal>
      </div>
      <OverlayStage />
      <div className="crd-wrap pt-12 pb-20 sm:pb-28">
        <Heading lines={["What we challenge"]} className="mb-10" />
        <ChallengeGrid />
        <Reveal as="p" className="mt-10 max-w-[62ch] text-[1.125rem]">
          <strong className="font-[640]">If a line is accurate, current and verifiable, it stays.</strong>{" "}
          <span className="text-slate">No company can lawfully have it removed, and you should walk away from one that says it can.</span>
        </Reveal>
      </div>
    </section>
  );
}

const STEPS = [
  { title: "Compare", body: "We pull all three reports with your permission and line them up. You see every line that doesn't match." },
  { title: "Dispute", body: "You approve each dispute before it goes out. We write it, attach the evidence and send it to the bureau." },
  { title: "Track", body: "Bureaus generally have 30 days to investigate, or 45 in some cases. Each answer lands in your portal." },
];

export function Process() {
  return (
    <section id="process" className="crd-defer crd-dark overflow-x-clip bg-navy py-20 text-surface sm:py-28">
      <div className="crd-wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <Heading lines={["Three steps, and you", "can watch each one"]} />
          <ol className="mt-10 lg:mt-14">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} as="li" index={i} className="grid grid-cols-[3rem_1fr] border-t border-navy-line py-6">
                <span className="crd-figure text-[1.75rem] leading-none font-[640] text-mint" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-[1.375rem] leading-none font-[640] tracking-[-0.018em]">{s.title}</h3>
                  <p className="mt-2.5 max-w-[44ch] text-mist">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal variant="slide">
          <Portal />
        </Reveal>
      </div>
    </section>
  );
}

export function Proof() {
  return (
    <section id="results" className="crd-defer overflow-x-clip py-20 sm:py-28">
      <div className="crd-wrap">
        <div className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-14">
          <Heading lines={["From mismatch", "to approval"]} />
          <Reveal as="p" index={1} className="max-w-[46ch] text-[1.125rem] text-slate">
            How a file can move, by goal. These are samples that show the process. Your timing and outcome will differ.
          </Reveal>
        </div>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <GoalProof />
          </Reveal>
          <Reveal index={2}>
            <Letters />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="crd-defer crd-dark bg-navy py-20 text-surface sm:py-28">
      <div className="crd-wrap">
        <Heading lines={["Find out which lines", "don't match"]} className="sm:!text-[clamp(3rem,1.5rem+4.2vw,5rem)]" />
        <Reveal as="p" index={1} className="mt-6 max-w-[48ch] text-[1.125rem] text-mist">
          Four questions, about a minute, and zero impact on your score.
        </Reveal>
        <Reveal index={2} className="mt-9 flex flex-wrap gap-3">
          <a href="#start" className="crd-btn crd-btn-mint min-h-14 px-7 text-[1.125rem]">
            Start my free audit <ArrowRight aria-hidden="true" className="crd-arrow h-5 w-5" />
          </a>
          <a href={PHONE.tel} className="crd-btn crd-btn-ghost min-h-14">
            <Phone aria-hidden="true" className="h-4 w-4" /> Call {PHONE.label}
          </a>
          <a href={PHONE.sms} className="crd-btn crd-btn-ghost min-h-14">
            <MessageSquare aria-hidden="true" className="h-4 w-4" /> Text us
          </a>
        </Reveal>
      </div>
    </section>
  );
}
