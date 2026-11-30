"use client";

import { useState } from "react";
import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";

type BillingCycle = "monthly" | "annual";

const PLANS = [
  {
    id: "watch",
    name: "Watch",
    tagline: "For small core teams starting an overnight brief.",
    monthly: 0,
    annual: 0,
    unit: "up to 5 seats",
    featured: false,
    cta: "Start Watch",
    features: [
      "2 active operational channels",
      "Daily 04:00 UTC morning brief",
      "7-day citation history",
      "Read-only GitHub & Slack scopes",
    ],
  },
  {
    id: "team",
    name: "Team",
    tagline: "Full six-channel correlation with pre-drafted diffs.",
    monthly: 28,
    annual: 22,
    unit: "per seat / month",
    featured: true,
    cta: "Start 14-Day Pilot",
    features: [
      "All 6 operational channels live",
      "Pre-drafted revert PRs & index holds",
      "90-day verifiable citation ledger",
      "SOC 2 Type II & SAML SSO included",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Dedicated VPC indexing for global engineering orgs.",
    monthly: null,
    annual: null,
    unit: "annual agreement",
    featured: false,
    cta: "Talk to Architecture",
    features: [
      "Dedicated VPC & EU/US residency",
      "Custom regional shift schedules",
      "Zero-retention memory shard guarantees",
      "Named solutions engineer & SLA",
    ],
  },
] as const;

export function Pricing() {
  const [cycle, setCycle] = useState<BillingCycle>("annual");

  return (
    <section id="plans" className="snd-section snd-plans-section" aria-labelledby="snd-plans-title">
      <div className="snd-container">
        <div className="snd-editorial-head">
          <SplitText
            as="h2"
            id="snd-plans-title"
            className="snd-section-title"
            lines={["Predictable seats for teams", "that ship globally."]}
          />
          <Reveal as="p" variant="rise" delay={90} className="snd-section-sub">
            Start read-only on two channels free. Expand to all six modalities when the morning
            brief earns its place in standup.
          </Reveal>

          <div
            className="snd-billing-toggle"
            role="group"
            aria-label="Billing interval"
            data-cycle={cycle}
          >
            <span className="snd-billing-thumb" aria-hidden="true" />
            <button
              type="button"
              className="snd-billing-btn"
              aria-pressed={cycle === "monthly"}
              onClick={() => setCycle("monthly")}
            >
              Monthly
            </button>
            <button
              type="button"
              className="snd-billing-btn"
              aria-pressed={cycle === "annual"}
              onClick={() => setCycle("annual")}
            >
              Annual <span className="snd-mono snd-save-tag">−20%</span>
            </button>
          </div>
        </div>

        <div className="snd-plans-grid">
          {PLANS.map((plan, idx) => {
            const price = cycle === "annual" ? plan.annual : plan.monthly;
            return (
              <Reveal key={plan.id} variant="scale" index={idx} className="snd-plan-reveal">
                <article
                  className={`snd-plan-card ${plan.featured ? "snd-plan-featured" : ""}`}
                >
                  <div className="snd-plan-top">
                    <div className="snd-plan-head-row">
                      <h3 className="snd-plan-name">{plan.name}</h3>
                      {plan.featured ? (
                        <span className="snd-mono snd-plan-badge">MOST ADOPTED</span>
                      ) : null}
                    </div>
                    <p className="snd-plan-tagline">{plan.tagline}</p>
                  </div>

                  <div className="snd-plan-price-row">
                    {price === null ? (
                      <span className="snd-plan-amount">Custom</span>
                    ) : (
                      <span className="snd-plan-amount" key={`${plan.id}-${cycle}`}>
                        <span className="snd-price-roll">${price}</span>
                      </span>
                    )}
                    <span className="snd-mono snd-plan-unit">{plan.unit}</span>
                  </div>

                  <ul className="snd-plan-features">
                    {plan.features.map((feat) => (
                      <li key={feat} className="snd-plan-feature">
                        <span className="snd-feature-dot" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#demo"
                    className={plan.featured ? "snd-btn-light snd-plan-cta" : "snd-btn-dark snd-plan-cta"}
                  >
                    <span>{plan.cta}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
