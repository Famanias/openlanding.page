"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Picture } from "../assets";
import {
  CalendarIcon,
  CloseIcon,
  DownloadIcon,
  MapPinIcon,
  PrintIcon,
  TrophyIcon,
} from "../brand/Icons";
import {
  BRACKET_DIVISIONS,
  COURT_SCHEDULE,
  TOURNAMENTS,
  type BracketTeam,
  type DivisionId,
  type ScheduleGame,
  type TournamentCategory,
  type TournamentEvent,
} from "../data/tournaments";
import {
  bracketReducer,
  createInitialBracket,
  filterSchedule,
} from "../mechanic/bracket";
import { buildTournamentFlyerText, safeDownloadFilename } from "../mechanic/documents";
import { Reveal } from "../motion/Reveal";
import { useTournamentContext } from "./TournamentContext";

export function EventsBracketSection() {
  const { setSelectedTournamentId } = useTournamentContext();
  const [categoryFilter, setCategoryFilter] = useState<"all" | TournamentCategory>("all");
  const [flyerEvent, setFlyerEvent] = useState<TournamentEvent | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [boardTab, setBoardTab] = useState<"bracket" | "schedule">("bracket");
  const [bracket, dispatch] = useReducer(bracketReducer, "17u-gold", createInitialBracket);
  const [dayFilter, setDayFilter] = useState<"all" | "saturday" | "sunday">("all");
  const [courtFilter, setCourtFilter] = useState<"all" | ScheduleGame["court"]>("all");

  const filteredEvents =
    categoryFilter === "all"
      ? TOURNAMENTS
      : TOURNAMENTS.filter((e) => e.categories.includes(categoryFilter));

  const filteredGames = filterSchedule(COURT_SCHEDULE, {
    day: dayFilter,
    court: courtFilter,
    division: "all",
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (flyerEvent && !dialog.open) {
      dialog.showModal();
    } else if (!flyerEvent && dialog.open) {
      dialog.close();
    }
  }, [flyerEvent]);

  function openFlyer(event: TournamentEvent, btn: HTMLButtonElement) {
    lastTriggerRef.current = btn;
    setFlyerEvent(event);
  }

  function closeFlyer() {
    setFlyerEvent(null);
    lastTriggerRef.current?.focus();
  }

  function downloadFlyerTxt(event: TournamentEvent) {
    const content = buildTournamentFlyerText(event);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = safeDownloadFilename(`${event.id}-flyer`, "txt");
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section id="events" className="hj-band-chalk py-16 lg:py-24">
      <div className="hj-container space-y-14">
        <Reveal variant="rise">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="hj-mono text-xs font-semibold uppercase text-[var(--hj-steel)]">
                02 · 2026 TOURNAMENT CALENDAR
              </span>
              <h2 className="hj-display hj-h2 mt-2 text-[var(--hj-arena)]">
                UPCOMING EVENTS &amp; LIVE BRACKET
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tournaments by division">
              {(
                [
                  { id: "all", label: "All Divisions" },
                  { id: "youth", label: "Youth (9U–14U)" },
                  { id: "high-school", label: "High School (15U–17U)" },
                  { id: "adult", label: "Adult Open" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`hj-btn ${
                    categoryFilter === tab.id ? "hj-btn-primary" : "hj-btn-secondary-light"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredEvents.map((event) => (
            <article
              key={event.id}
              className="hj-card-light hj-card-lift rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <Picture
                  assetKey={event.assetKey}
                  alt={`${event.name} at ${event.venue}`}
                  label={event.venue.toUpperCase()}
                  sublabel={`${event.dates} · ${event.ageGroupsLabel}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`hj-pill ${
                        event.status === "open"
                          ? "hj-pill-open"
                          : event.status === "closing-soon"
                          ? "hj-pill-closing"
                          : "hj-pill-closed"
                      }`}
                    >
                      {event.status === "closing-soon"
                        ? "CLOSING SOON"
                        : event.status.toUpperCase()}
                    </span>
                    <span className="hj-mono text-xs font-semibold text-[var(--hj-steel)]">
                      ${event.entryFee} · {event.guaranteedGames}G GUARANTEE
                    </span>
                  </div>

                  <h3 className="hj-display text-3xl text-[var(--hj-arena)]">{event.name}</h3>

                  <div className="space-y-1 text-sm text-[var(--hj-steel)]">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {event.dates} · Deadline: {event.deadlineLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPinIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {event.venue} — {event.venueAddress}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--hj-border-light)]">
                  <a
                    href="#register"
                    onClick={() => setSelectedTournamentId(event.id)}
                    className="hj-btn hj-btn-primary"
                  >
                    Register for Event
                  </a>
                  <button
                    type="button"
                    onClick={(e) => openFlyer(event, e.currentTarget)}
                    className="hj-btn hj-btn-secondary-light"
                  >
                    <DownloadIcon className="w-4 h-4" />
                    Download Flyer
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Championship Bracket & Court Schedule Command Board */}
        <div className="hj-band-tunnel rounded-2xl border border-[var(--hj-border-dark)] p-6 lg:p-8 space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-[var(--hj-border-dark)] pb-5">
            <div>
              <span className="hj-mono text-xs text-[var(--hj-orange)]">
                COMMAND BOARD · INTERACTIVE DEMO
              </span>
              <h3 className="hj-display text-3xl text-[var(--hj-white)] mt-1">
                CHAMPIONSHIP BRACKET &amp; COURT SCHEDULE
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setBoardTab("bracket")}
                className={`hj-btn ${
                  boardTab === "bracket" ? "hj-btn-primary" : "hj-btn-secondary-dark"
                }`}
              >
                8-Team Bracket
              </button>
              <button
                type="button"
                onClick={() => setBoardTab("schedule")}
                className={`hj-btn ${
                  boardTab === "schedule" ? "hj-btn-primary" : "hj-btn-secondary-dark"
                }`}
              >
                Court Schedule
              </button>
            </div>
          </div>

          {boardTab === "bracket" ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {BRACKET_DIVISIONS.map((div) => (
                    <button
                      key={div.id}
                      type="button"
                      onClick={() =>
                        dispatch({ type: "switch-division", division: div.id as DivisionId })
                      }
                      className={`hj-btn ${
                        bracket.division === div.id ? "hj-btn-primary" : "hj-btn-secondary-dark"
                      }`}
                    >
                      {div.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "reset" })}
                  className="hj-btn hj-btn-secondary-dark"
                >
                  Reset Bracket
                </button>
              </div>

              <div className="overflow-x-auto pb-2">
                <div className="min-w-[760px] grid grid-cols-4 gap-4 items-center">
                  {/* Quarterfinals */}
                  <div className="space-y-4">
                    <div className="hj-mono text-xs text-[var(--hj-muted-dark)]">QUARTERFINALS</div>
                    {bracket.quarters.map((pair, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-2 space-y-1.5"
                      >
                        {pair.map((team) => {
                          const isWinner =
                            bracket.semis[Math.floor(idx / 2)]?.[idx % 2]?.id === team.id;
                          return (
                            <button
                              key={team.id}
                              type="button"
                              onClick={() =>
                                dispatch({
                                  type: "advance",
                                  round: "quarter",
                                  matchIndex: idx,
                                  team,
                                })
                              }
                              className={`hj-focus w-full min-h-[44px] flex items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors ${
                                isWinner
                                  ? "bg-[var(--hj-orange)] text-[var(--hj-arena)] font-bold"
                                  : "bg-[var(--hj-tunnel)] text-[var(--hj-white)] hover:border-[var(--hj-orange)]"
                              }`}
                            >
                              <span>
                                ({team.seed}) {team.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  {/* Semifinals */}
                  <div className="space-y-10">
                    <div className="hj-mono text-xs text-[var(--hj-muted-dark)]">SEMIFINALS</div>
                    {bracket.semis.map((pair, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-2 space-y-1.5"
                      >
                        {pair.map((team, slotIdx) => {
                          const isWinner = bracket.final[idx]?.id === team?.id && team !== null;
                          return (
                            <BracketSlotButton
                              key={slotIdx}
                              team={team}
                              isWinner={isWinner}
                              placeholder={`QF ${idx * 2 + slotIdx + 1} Winner`}
                              onSelect={(t) =>
                                dispatch({ type: "advance", round: "semi", matchIndex: idx, team: t })
                              }
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  {/* Final */}
                  <div className="space-y-4">
                    <div className="hj-mono text-xs text-[var(--hj-muted-dark)]">
                      CHAMPIONSHIP FINAL
                    </div>
                    <div className="rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-2 space-y-1.5">
                      {bracket.final.map((team, slotIdx) => {
                        const isWinner = bracket.champion?.id === team?.id && team !== null;
                        return (
                          <BracketSlotButton
                            key={slotIdx}
                            team={team}
                            isWinner={isWinner}
                            placeholder={`SF ${slotIdx + 1} Winner`}
                            onSelect={(t) =>
                              dispatch({ type: "advance", round: "final", matchIndex: 0, team: t })
                            }
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Champion */}
                  <div className="space-y-4">
                    <div className="hj-mono text-xs text-[var(--hj-orange)]">CHAMPION</div>
                    <div
                      data-testid="bracket-champion"
                      className="rounded-xl border border-[var(--hj-orange)] bg-[var(--hj-arena)] p-4 text-center space-y-2"
                    >
                      <TrophyIcon className="w-7 h-7 mx-auto text-[var(--hj-orange)]" />
                      <div className="hj-display text-2xl text-[var(--hj-white)]">
                        {bracket.champion ? bracket.champion.name : "TBD"}
                      </div>
                      <div className="hj-mono text-[11px] text-[var(--hj-muted-dark)]">
                        {bracket.champion
                          ? `Seed ${bracket.champion.seed} · ${bracket.champion.neighborhood}`
                          : "Click teams to advance"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <div className="flex gap-2" role="group" aria-label="Filter by day">
                  {(["all", "saturday", "sunday"] as const).map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setDayFilter(day)}
                      className={`hj-btn ${
                        dayFilter === day ? "hj-btn-primary" : "hj-btn-secondary-dark"
                      }`}
                    >
                      {day === "all" ? "All Days" : day}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2" role="group" aria-label="Filter by court">
                  {(["all", "CT-01", "CT-02", "CT-03", "CT-04"] as const).map((court) => (
                    <button
                      key={court}
                      type="button"
                      onClick={() => setCourtFilter(court)}
                      className={`hj-btn ${
                        courtFilter === court ? "hj-btn-primary" : "hj-btn-secondary-dark"
                      }`}
                    >
                      {court === "all" ? "All Courts" : court}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {filteredGames.map((game) => (
                  <div
                    key={game.id}
                    className="rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-4 flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="hj-mono text-xs text-[var(--hj-orange)]">
                        {game.day.toUpperCase()} · {game.court} · {game.tipOff}
                      </div>
                      <div className="font-semibold text-[var(--hj-white)]">
                        {game.homeTeam} vs. {game.awayTeam}
                      </div>
                      <div className="text-xs text-[var(--hj-muted-dark)]">{game.stage}</div>
                    </div>
                    <span className="hj-mono text-xs px-2.5 py-1 rounded bg-[var(--hj-tunnel)] text-[var(--hj-white)]">
                      {game.statusLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Native <dialog> Printable Tournament Flyer */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          closeFlyer();
        }}
        className="hj-dialog"
        aria-labelledby="hj-flyer-title"
      >
        {flyerEvent && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--hj-border-dark)] pb-4">
              <div>
                <span className="hj-mono text-xs text-[var(--hj-orange)]">
                  OFFICIAL TOURNAMENT FLYER
                </span>
                <h2 id="hj-flyer-title" className="hj-display text-3xl text-[var(--hj-white)] mt-1">
                  {flyerEvent.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeFlyer}
                aria-label="Close flyer dialog"
                className="hj-btn hj-btn-secondary-dark hj-no-print px-2.5"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div className="rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-4 space-y-1">
                <div className="hj-mono text-xs text-[var(--hj-orange)]">DATES &amp; DEADLINE</div>
                <div className="font-semibold">{flyerEvent.dates}</div>
                <div className="text-xs text-[var(--hj-muted-dark)]">
                  Reg. Deadline: {flyerEvent.deadlineLabel}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-4 space-y-1">
                <div className="hj-mono text-xs text-[var(--hj-orange)]">VENUE &amp; FEE</div>
                <div className="font-semibold">{flyerEvent.venue}</div>
                <div className="text-xs text-[var(--hj-muted-dark)]">
                  ${flyerEvent.entryFee} / team · {flyerEvent.guaranteedGames}-game guarantee
                </div>
              </div>
            </div>

            <ul className="space-y-2 text-sm text-[var(--hj-muted-dark)] list-disc pl-5">
              {flyerEvent.highlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2 hj-no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="hj-btn hj-btn-primary"
              >
                <PrintIcon className="w-4 h-4" />
                Print Flyer
              </button>
              <button
                type="button"
                onClick={() => downloadFlyerTxt(flyerEvent)}
                className="hj-btn hj-btn-secondary-dark"
              >
                <DownloadIcon className="w-4 h-4" />
                Download .TXT
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function BracketSlotButton({
  team,
  isWinner,
  placeholder,
  onSelect,
}: {
  team: BracketTeam | null;
  isWinner: boolean;
  placeholder: string;
  onSelect: (team: BracketTeam) => void;
}) {
  if (!team) {
    return (
      <div className="min-h-[44px] flex items-center rounded px-2.5 py-1.5 text-xs bg-[var(--hj-tunnel)]/50 text-[var(--hj-muted-dark)]">
        {placeholder}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(team)}
      className={`hj-focus w-full min-h-[44px] flex items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors ${
        isWinner
          ? "bg-[var(--hj-orange)] text-[var(--hj-arena)] font-bold"
          : "bg-[var(--hj-tunnel)] text-[var(--hj-white)]"
      }`}
    >
      <span>
        ({team.seed}) {team.name}
      </span>
    </button>
  );
}
