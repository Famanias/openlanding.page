import { CountUp } from "../motion/CountUp";
import { Marquee } from "../motion/Marquee";
import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";
import { TiltCard } from "../motion/TiltCard";

const PILLARS = [
  {
    code: "01 // ISOLATION",
    title: "Zero-Retention Index",
    copy: "Telemetry is indexed inside ephemeral single-tenant memory shards that flush cleanly after your morning brief is written. No model training on tenant traffic.",
    spec: "SOC 2 TYPE II · EU/US RESIDENCY",
  },
  {
    code: "02 // PROVENANCE",
    title: "Citation-Locked Briefs",
    copy: "Every sentence in a 04:00 UTC dossier carries exact line numbers, commit hashes, trace IDs, and migration paths — zero unsupported guesses.",
    spec: "VERIFIED SOURCE LINKS · 0 HALLUCINATIONS",
  },
  {
    code: "03 // GOVERNANCE",
    title: "Human-Approved Actions",
    copy: "Sonde drafts pull requests, migration holds, and status replies with read-only credentials. Nothing deploys or merges without an engineer's signature.",
    spec: "READ-ONLY SCOPES · RBAC SIGN-OFF",
  },
] as const;

const PROTOCOLS = [
  "GitHub Enterprise",
  "PostgreSQL",
  "Kubernetes",
  "Terraform",
  "OpenTelemetry",
  "Linear",
  "PagerDuty",
  "Slack",
  "Cloudflare",
  "Datadog",
] as const;

export function Guardrails() {
  return (
    <section
      id="guardrails"
      className="snd-section snd-guardrails-section"
      aria-labelledby="snd-guardrails-title"
    >
      <div className="snd-container">
        <div className="snd-editorial-head">
          <SplitText
            as="h2"
            id="snd-guardrails-title"
            className="snd-section-title"
            lines={["Read-only by default.", "Verifiable by line."]}
          />
          <Reveal as="p" variant="rise" delay={90} className="snd-section-sub">
            Built for security-reviewed engineering teams that need quiet clarity overnight without
            handing production write keys to an autonomous loop.
          </Reveal>
        </div>

        <div className="snd-pillars-grid">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.code} variant="scale" index={idx} className="snd-pillar-reveal">
              <TiltCard className="snd-pillar-card">
                <span className="snd-mono snd-pillar-code">{pillar.code}</span>
                <h3 className="snd-pillar-title">{pillar.title}</h3>
                <p className="snd-pillar-copy">{pillar.copy}</p>
                <div className="snd-pillar-rule" aria-hidden="true" />
                <span className="snd-mono snd-pillar-spec">{pillar.spec}</span>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal variant="rise" delay={140} className="snd-stats-strip">
          <div className="snd-stat-cell">
            <CountUp value={99.98} decimals={2} suffix="%" className="snd-stat-num" />
            <span className="snd-stat-label">Claims locked to source lines</span>
          </div>
          <div className="snd-stat-cell">
            <CountUp value={14} suffix=" ms" className="snd-stat-num" />
            <span className="snd-stat-label">Median cross-channel lookup</span>
          </div>
          <div className="snd-stat-cell">
            <CountUp value={0} className="snd-stat-num" />
            <span className="snd-stat-label">Autonomous prod writes without sign-off</span>
          </div>
        </Reveal>

        <Reveal variant="rise" delay={180} className="snd-marquee-shell">
          <Marquee items={PROTOCOLS} label="Supported engineering protocols and data sources" />
        </Reveal>
      </div>
    </section>
  );
}
