import { Picture } from "../assets";
import { ABOUT_STATS, COMMUNITY_PILLARS, LEADERSHIP_TEAM } from "../data/content";
import { CountUp } from "../motion/CountUp";
import { Reveal } from "../motion/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="mc-band-tunnel py-16 lg:py-24 scroll-mt-16">
      <div className="mc-container space-y-12">
        <Reveal variant="rise">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="mc-mono text-xs text-[var(--mc-orange)]">
                06 · ABOUT MIDCOURT CIRCUIT
              </span>
              <h2 className="mc-display mc-h2 text-[var(--mc-white)]">
                DISCIPLINED ARENA OPERATIONS
              </h2>
              <p className="text-[var(--mc-muted-dark)]">
                Founded by local coaches and officials, Midcourt Circuit delivers reliable
                tournament weekends across Alderport Metro.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] p-4"
                >
                  <div className="mc-display text-4xl text-[var(--mc-orange)]">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mc-mono text-xs text-[var(--mc-muted-dark)] mt-1">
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
              className="rounded-xl border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] p-6 space-y-2"
            >
              <h3 className="mc-display text-2xl text-[var(--mc-white)]">{pillar.title}</h3>
              <p className="text-sm text-[var(--mc-muted-dark)]">{pillar.description}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {LEADERSHIP_TEAM.map((leader) => (
            <article
              key={leader.id}
              className="rounded-xl border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] overflow-hidden"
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
                <h3 className="mc-display text-2xl text-[var(--mc-white)]">{leader.name}</h3>
                <div className="mc-mono text-xs text-[var(--mc-orange)]">{leader.role}</div>
                <p className="text-sm text-[var(--mc-muted-dark)] pt-1">{leader.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
