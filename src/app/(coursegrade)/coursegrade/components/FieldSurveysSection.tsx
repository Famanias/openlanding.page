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
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <h2
          id="surveys-heading"
          data-reveal="mask-rise"
          className="font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.024em] text-[#F5F3EE] [text-wrap:balance]"
        >
          <span className="block overflow-clip">
            <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
              Built on steep slopes,
            </span>
          </span>
          <span className="block overflow-clip">
            <span
              className="reveal-line italic font-semibold text-[#E6E4DC]"
              style={{ '--i': 1 } as React.CSSProperties}
            >
              proven in remnant storms.
            </span>
          </span>
        </h2>

        {/* Compact Architectural Field Ledger */}
        <div className="mt-10 divide-y divide-[#F5F3EE]/14 border-y border-[#F5F3EE]/14">
          {FIELD_SURVEYS.map((project) => (
            <article
              key={project.id}
              className="group py-5 sm:py-6 transition-colors duration-200 hover:bg-[#131714]/45 px-2 sm:px-4 -mx-2 sm:-mx-4"
            >
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-3">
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

                <div className="lg:col-span-4 space-y-1">
                  <h3 className="font-serif text-[23px] sm:text-[26px] font-bold leading-[1.12] tracking-[-0.018em] text-[#F5F3EE]">
                    {project.title}
                  </h3>
                  <p className="text-[13px] text-[#E6E4DC]/75">
                    {project.location} · {project.dossier.completedDate}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] tabular-nums lg:flex-col lg:gap-1">
                  <span className="font-semibold text-[#F5F3EE]">{project.primaryMetric}</span>
                  <span className="font-medium text-[#4BA67A]">{project.secondaryMetric}</span>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenDossier(project)}
                    aria-label={`Open Survey Dossier for ${project.title}`}
                    className="inline-flex items-center gap-2 border border-[#F5F3EE]/28 bg-[#131714]/70 px-4 py-2 text-[13px] font-semibold text-[#F5F3EE] transition-colors duration-200 hover:border-[#B8532A] hover:bg-[#B8532A] whitespace-nowrap cursor-pointer"
                  >
                    <span>Dossier</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 group-hover:hidden"
                      aria-hidden="true"
                    />
                    <ArrowUpRight
                      className="hidden h-3.5 w-3.5 group-hover:inline"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
