"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { Picture } from "../assets";
import { Shutter } from "../motion/Shutter";
import { useProgress } from "../motion/useProgress";
import { PROFILE } from "../profile";
import { RollLink } from "../RollLink";
import { ALSO, boardAt, PROJECTS, raise } from "./projects";

const emptySubscribe = () => () => {};

export function Work() {
  const track = useRef<HTMLDivElement>(null);
  const boards = useRef<(HTMLDivElement | null)[]>([]);
  const [on, setOn] = useState(0);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const draw = useCallback((p: number, reduced: boolean) => {
    const { index, local } = boardAt(p);
    setOn(index);
    boards.current.forEach((board, i) => {
      if (!board) return;
      const r = reduced ? Number(i === index) : raise(i, p);
      const lean = i % 2 ? 1 : -1;
      board.style.visibility = r > 0 ? "visible" : "hidden";
      board.style.transform = `translate3d(0,${((1 - r) * 108).toFixed(2)}%,0) rotate(${((1 - r) * 9 * lean).toFixed(2)}deg)`;
      board.style.setProperty("--pan", i === index ? local.toFixed(3) : i < index ? "1" : "0");
    });
  }, []);
  useProgress(track, "track", draw);

  return (
    <section className="ah-work" id="work" aria-labelledby="ah-work-title">
      <Shutter />
      <h2 id="ah-work-title" className="sr-only">
        Work
      </h2>
      <div ref={track} className="ah-work-track">
        <div className="ah-work-stage">
          {PROJECTS.map((project, i) => (
            <article key={project.id} className="ah-project" data-on={i === on}>
              <div className="ah-project-text">
                <p className="ah-kind">{project.kind}</p>
                <h3>
                  <span className="ah-mask">
                    <span>{project.name}</span>
                  </span>
                </h3>
                <p className="ah-line">{project.line}</p>
                <dl className="ah-credits">
                  {project.credits.map((job, n) => (
                    <div key={job} style={{ transitionDelay: `${160 + n * 70}ms` }}>
                      <dt>{job}</dt>
                      <dd>{PROFILE.short}</dd>
                    </div>
                  ))}
                </dl>
                {project.url && <RollLink href={project.url} target="_blank" rel="noreferrer" label={project.label!} truth="Go and see" tabIndex={!isClient || i === on ? undefined : -1} />}
              </div>
              <div
                ref={(el) => {
                  boards.current[i] = el;
                }}
                className="ah-board"
              >
                <Picture asset="board" widths={[700, 1400]} sizes="(max-aspect-ratio: 4/5) 112vw, 64vw" alt="" ratio={1817 / 2272} />
                <div className="ah-screen">
                  <Picture asset={`work-${project.id}`} widths={[700, 1300]} sizes="(max-aspect-ratio: 4/5) 84vw, 48vw" alt={project.alt} ratio={1.4} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ul className="ah-also" aria-label={`Also by ${PROFILE.short}`}>
        {ALSO.map((item) => (
          <li key={item.name}>
            {item.url ? (
              <a href={item.url} target="_blank" rel="noreferrer">
                {item.name}
              </a>
            ) : (
              <strong>{item.name}</strong>
            )}
            <span>{item.what}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
