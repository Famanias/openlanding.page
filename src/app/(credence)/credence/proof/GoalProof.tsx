"use client";

import { useState, type CSSProperties } from "react";
import { Segments } from "../motion/Segments";
import { STORIES, type StoryId } from "./stories";

const OPTIONS = STORIES.map(({ id, label }) => ({ id, label }));

export function GoalProof() {
  const [goal, setGoal] = useState<StoryId>("home");
  const [direction, setDirection] = useState(0);
  const story = STORIES.find((s) => s.id === goal)!;

  function choose(next: StoryId) {
    const order = (id: StoryId) => STORIES.findIndex((s) => s.id === id);
    setDirection(Math.sign(order(next) - order(goal)));
    setGoal(next);
  }

  return (
    <div>
      <Segments label="Choose a goal" options={OPTIONS} value={goal} onChange={choose} />
      <div
        key={goal}
        className={`mt-6 min-h-[31rem] sm:min-h-[27rem] ${direction === 0 ? "" : "crd-step-in"}`}
        style={{ "--dir": direction } as CSSProperties}
      >
        <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="font-[640]">{story.who}</span>
          <span className="text-[0.9375rem] text-slate">Sample timeline</span>
        </p>
        <ol className="mt-5">
          {story.steps.map((s, i) => {
            const last = i === story.steps.length - 1;
            return (
              <li key={s.day} className="grid grid-cols-[4.25rem_1.25rem_1fr] gap-x-3">
                <span className="crd-figure pt-px text-[0.9375rem] font-[600] tracking-normal text-slate">{s.day}</span>
                <span className="relative flex justify-center" aria-hidden="true">
                  {!last && <span className="absolute top-3 bottom-[-0.5rem] w-0.5 bg-hairline" />}
                  <span className={`relative mt-1.5 h-3.5 w-3.5 rounded-[4px] border-2 ${last ? "border-emerald bg-emerald" : "border-navy bg-paper"}`} />
                </span>
                <span className="pb-5">
                  <span className={`block font-[640] ${last ? "text-emerald" : ""}`}>{s.title}</span>
                  <span className="block text-slate">{s.body}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
