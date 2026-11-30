'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ArchitecturalImage } from './ArchitecturalImage';
import { FIELD_SURVEYS, type FieldSurveyProject } from '../lib/data';

interface FieldSurveysSectionProps {
  onOpenDossier: (project: FieldSurveyProject) => void;
}

export function FieldSurveysSection({ onOpenDossier }: FieldSurveysSectionProps) {
  return (
    <section
      id="surveys"
      aria-labelledby="surveys-heading"
      className="relative z-20 bg-[#1E2420] text-[#F5F3EE] border-t border-[#F5F3EE]/12"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#E6E4DC]/70">
            05 · Completed Field Surveys &amp; Commercial Dossiers
          </span>
          <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#4BA67A] tabular-nums">
            Post-Storm Camera &amp; Laser Logged
          </span>
        </div>
        <div data-reveal="rule-draw" className="mt-3 h-px w-full bg-[#F5F3EE]/14" />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="surveys-heading"
              data-reveal="mask-rise"
              className="font-serif text-[clamp(2rem,3.8vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.024em] text-[#F5F3EE] [text-wrap:balance]"
            >
              <span className="block overflow-clip">
                <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                  Built through steep slopes,
                </span>
              </span>
              <span className="block overflow-clip">
                <span className="reveal-line italic font-semibold text-[#E6E4DC]" style={{ '--i': 1 } as React.CSSProperties}>
                  proven in remnant storms.
                </span>
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-[1.62] text-[#E6E4DC]/80">
            Every completed build is archived with rotary elevation benchmarks, infiltration test
            readings, and licensed inspection sign-offs across Asheville and Charlottesville.
          </p>
        </div>

        {/* Completed Field Survey Project Rows */}
        <div className="mt-12 divide-y divide-[#F5F3EE]/14 border-t border-b border-[#F5F3EE]/14">
          {FIELD_SURVEYS.map((project, idx) => (
            <article
              key={project.id}
              className="group py-8 sm:py-10 transition-colors duration-300 hover:bg-[#131714]/45 px-2 sm:px-4 -mx-2 sm:-mx-4"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* 16:10 Project Photograph with Horizontal Photo Wipe */}
                <div className="lg:col-span-5">
                  <ArchitecturalImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    aspectClass="aspect-[16/10]"
                    imgClassName={`${project.imagePosition} transition-transform duration-500 group-hover:scale-[1.04]`}
                    revealType="photo-wipe-x"
                    laserDatumLabel={project.laserDatumLabel}
                    laserDepthLabel={project.laserDepthLabel}
                  />
                </div>

                {/* Project Telemetry & Dossier Trigger */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.08em] text-[#E6E4DC]/65 tabular-nums">
                      <span className="text-[#B8532A] font-semibold">
                        0{idx + 1} · {project.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.dossier.completedDate}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-[26px] sm:text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#F5F3EE]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-[#E6E4DC]/82">{project.scopeSummary}</p>
                  </div>

                  {/* Non-round Field Metrics Strip */}
                  <dl className="grid grid-cols-1 gap-4 border-t border-[#F5F3EE]/12 pt-4 sm:grid-cols-3 font-mono tabular-nums">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/55">
                        Built Geometry
                      </dt>
                      <dd className="mt-1 text-[14px] font-semibold text-[#F5F3EE]">
                        {project.primaryMetric}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/55">
                        Hydrology Verification
                      </dt>
                      <dd className="mt-1 text-[14px] font-semibold text-[#4BA67A]">
                        {project.secondaryMetric}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.08em] text-[#E6E4DC]/55">
                        Laser Tolerance
                      </dt>
                      <dd className="mt-1 text-[14px] font-semibold text-[#F5F3EE]">
                        {project.toleranceMetric}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[11px] text-[#E6E4DC]/65">
                      {project.dossier.licenseStamp}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenDossier(project)}
                      aria-label={`Open Survey Dossier for ${project.title}`}
                      className="inline-flex items-center gap-2 border border-[#F5F3EE]/28 bg-[#131714]/70 px-4 py-2.5 text-[13px] font-semibold text-[#F5F3EE] transition-colors duration-200 hover:border-[#B8532A] hover:bg-[#B8532A] whitespace-nowrap cursor-pointer"
                    >
                      <span>Open Survey Dossier</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:hidden"
                        aria-hidden="true"
                      />
                      <ArrowUpRight
                        className="hidden h-4 w-4 group-hover:inline"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
