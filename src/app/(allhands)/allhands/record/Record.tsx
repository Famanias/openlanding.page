"use client";

import { useState } from "react";
import { Man } from "../assets";
import { Shutter } from "../motion/Shutter";
import { PROFILE } from "../profile";
import { RollLink } from "../RollLink";
import { TEAM, type DepartmentId } from "../team";
import { JOBS } from "./jobs";

export function Record() {
  const [as, setAs] = useState<DepartmentId>("dev");
  return (
    <section className="ah-record" id="record" aria-labelledby="ah-record-title">
      <Shutter />
      <div className="ah-record-grid">
        <div>
          <h2 id="ah-record-title">Seven jobs. Same guy.</h2>
          <ol className="ah-jobs">
            {JOBS.map((job) => (
              <li key={job.from + job.at} onPointerEnter={() => setAs(job.as)}>
                <span className="ah-dates">
                  {job.from} to {job.to}
                </span>
                <strong>{job.title}</strong>
                <span className="ah-at">
                  {job.at}, <span>{job.place}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="ah-school">
            <p className="ah-honour">He also went to school.</p>
            <p>BSc Computer Science, Westmere University, 2016.</p>
            <RollLink href={`mailto:${PROFILE.email}?subject=The%20full%20record`} label="Ask for the full record" truth="All seven of him" />
          </div>
        </div>
        <div className="ah-costume" aria-hidden="true">
          {TEAM.map((d) => (
            <div key={d.id} data-on={d.id === as}>
              <Man as={d.id} sizes="30vw" alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
