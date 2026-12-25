"use client";

import { useState } from "react";
import { Still } from "../assets";
import { Reveal } from "../motion/Reveal";
import { Roll } from "../motion/Roll";
import { stage } from "../print/stage";
import { duration, GOALS, plan, STEPS } from "../savings/plan";

export function Goals() {
  const [goal, setGoal] = useState(0);
  const [step, setStep] = useState(0);
  const { name, phrase, price, alt, id } = GOALS[goal];
  const { dots, months } = plan(price, STEPS[step]);

  return (
    <section id="goals" className="fk-goals" data-scene="goals" aria-labelledby="fk-goals-title">
      <div className="fk-pin">
        <Still key={id} asset={`goal-${id}`} width={1000} height={1000} alt={`A halftone print of ${alt}`} className="fk-still--goal" />
        <div className="fk-planner" data-clear="words">
          <h2 id="fk-goals-title" className="fk-lead">
            What are you saving for?
          </h2>
          <Reveal kind="rise">
            <fieldset className="fk-choices">
              <legend className="fk-hidden">Goal</legend>
              {GOALS.map((g, i) => (
                <label key={g.id} className="fk-choice">
                  <input
                    type="radio"
                    name="goal"
                    value={g.id}
                    checked={goal === i}
                    onChange={() => {
                      setGoal(i);
                      stage.setGoal(i);
                    }}
                  />
                  <span className="fk-choice-name">{g.name}</span>
                  <span className="fk-choice-price">${g.price.toLocaleString("en-US")}</span>
                </label>
              ))}
            </fieldset>
          </Reveal>
          <Reveal kind="rise" index={1} className="fk-step">
            <label htmlFor="fk-step">Round up to the nearest</label>
            <output htmlFor="fk-step">
              <Roll>{`$${STEPS[step]}`}</Roll>
            </output>
            <input
              id="fk-step"
              type="range"
              min={0}
              max={STEPS.length - 1}
              step={1}
              value={step}
              aria-valuetext={`$${STEPS[step]}`}
              style={{ "--step": step } as React.CSSProperties}
              onChange={(e) => {
                const next = Number(e.target.value);
                setStep(next);
                stage.setStep(next);
              }}
            />
          </Reveal>
          <Reveal kind="rise" index={2}>
            <p className="fk-result" role="status">
              <span>Yours in</span> <Roll>{`${duration(months)}.`}</Roll> <small>That&rsquo;s {dots.toLocaleString("en-US")} dots, at three things a day.</small>
            </p>
            <a href="#start" className="fk-btn" aria-label={`Start saving for ${phrase}`}>
              <span>
                Save for the <Roll>{name.toLowerCase()}</Roll>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
