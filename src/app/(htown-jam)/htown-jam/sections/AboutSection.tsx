import { Picture } from "../assets";
import { ABOUT_STATS, COMMUNITY_PILLARS, LEADERSHIP_TEAM } from "../data/content";
import { CountUp } from "../motion/CountUp";
import { Reveal } from "../motion/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="hj-band-tunnel py-16 lg:py-24">
      <div className="hj-container space-y-12">
        <Reveal variant="rise">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="hj-mono text-xs text-[var(--hj-orange)]">
                06 · ABOUT H-TOWN JAM
              </span>
              <h2 className="hj-display hj-h2 text-[var(--hj-white)]">
                DISCIPLINED HOUSTON OPERATIONS
              </h2>
              <p className="text-[var(--hj-muted-dark)]">
                Founded by Houston coaches and officials, H-Town Jam runs on-time tip-offs,
                transparent brackets, and certified table crews across the Greater Houston area.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-4"
                >
                  <div className="hj-display text-4xl text-[var(--hj-orange)]">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="hj-mono text-xs text-[var(--hj-muted-dark)] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {COMMUNITY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-6 space-y-2"
            >
              <h3 className="hj-display text-2xl text-[var(--hj-white)]">{pillar.title}</h3>
              <p className="text-sm text-[var(--hj-muted-dark)]">{pillar.description}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {LEADERSHIP_TEAM.map((leader) => (
            <article
              key={leader.id}
              className="rounded-xl border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] overflow-hidden"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <Picture
                  assetKey={leader.assetKey}
                  alt={`${leader.name}, ${leader.role}`}
                  label={leader.role.toUpperCase()}
                  sublabel={leader.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <h3 className="hj-display text-2xl text-[var(--hj-white)]">{leader.name}</h3>
                <div className="hj-mono text-xs text-[var(--hj-orange)]">{leader.role}</div>
                <p className="text-sm text-[var(--hj-muted-dark)] pt-1">{leader.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
