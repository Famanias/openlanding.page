"use client";

import { useState } from "react";
import { AlertIcon, CheckIcon, DownloadIcon } from "../brand/Icons";
import {
  ADD_ONS,
  AGE_GROUPS,
  DIVISION_TIERS,
  TOURNAMENTS,
  type AddOnOption,
} from "../data/tournaments";
import { buildRegistrationReceiptText, safeDownloadFilename } from "../mechanic/documents";
import { calculateRegistrationSummary, generateConfirmationCode } from "../mechanic/pricing";
import { useTournamentContext } from "../sections/TournamentContext";
import { validateRegistration } from "./validation";

export function RegistrationForm() {
  const { selectedTournamentId, setSelectedTournamentId } = useTournamentContext();
  const activeEvent =
    TOURNAMENTS.find((t) => t.id === selectedTournamentId) ?? TOURNAMENTS[0];
  const isClosed = activeEvent.status === "closed";

  const [teamCount, setTeamCount] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnOption["id"][]>([]);
  const [teamName, setTeamName] = useState("");
  const [coachName, setCoachName] = useState("");
  const [coachEmail, setCoachEmail] = useState("");
  const [coachPhone, setCoachPhone] = useState("");
  const [ageGroup, setAgeGroup] = useState<string>(AGE_GROUPS[4]);
  const [divisionTier, setDivisionTier] = useState<string>(DIVISION_TIERS[0]);
  const [rosterSize, setRosterSize] = useState(10);
  const [waiverAccepted, setWaiverAccepted] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const summary = calculateRegistrationSummary({
    entryFee: activeEvent.entryFee,
    teamCount,
    selectedAddOnIds: selectedAddOns,
  });

  function toggleAddOn(id: AddOnOption["id"]) {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateRegistration(
      {
        teamName,
        coachName,
        coachEmail,
        coachPhone,
        ageGroup,
        divisionTier,
        rosterSize,
        waiverAccepted,
      },
      activeEvent.status
    );

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const code = generateConfirmationCode(activeEvent.id, teamName, coachEmail);
    setConfirmationCode(code);
  }

  function downloadReceipt() {
    if (!confirmationCode) return;
    const content = buildRegistrationReceiptText({
      code: confirmationCode,
      event: activeEvent,
      teamName,
      coachName,
      coachEmail,
      ageGroup,
      divisionTier,
      summary,
    });
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = safeDownloadFilename(`${confirmationCode}-receipt`, "txt");
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  if (confirmationCode) {
    return (
      <div
        data-testid="registration-confirmation"
        className="mc-card-light rounded-2xl p-6 sm:p-8 space-y-6"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 text-[var(--mc-open)]">
          <CheckIcon className="w-7 h-7 shrink-0" />
          <div>
            <div className="mc-mono text-xs uppercase">REGISTRATION PREVIEW CONFIRMED</div>
            <h3 className="mc-display text-3xl text-[var(--mc-arena)]">{confirmationCode}</h3>
          </div>
        </div>

        <p className="text-sm text-[var(--mc-steel)]">
          <strong>{teamName}</strong> ({ageGroup} · {divisionTier}) is queued for{" "}
          <strong>{activeEvent.name}</strong>. Estimated total:{" "}
          <strong>${summary.totalDue}</strong>.
        </p>

        <p className="rounded-lg bg-[var(--mc-chalk)] p-3 text-xs text-[var(--mc-steel)]">
          Interactive demo preview — no payment is charged and no external request is sent.
        </p>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={downloadReceipt} className="mc-btn mc-btn-primary">
            <DownloadIcon className="w-4 h-4" />
            Download Receipt (.txt)
          </button>
          <button
            type="button"
            onClick={() => setConfirmationCode(null)}
            className="mc-btn mc-btn-secondary-light"
          >
            Register Another Team
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-7 mc-card-light rounded-2xl p-6 sm:p-8 space-y-6"
      >
        {/* Live Status Banner */}
        <div
          data-testid="registration-status-banner"
          className={`rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 ${
            isClosed
              ? "bg-[var(--mc-error-tint)] border border-[var(--mc-error)]"
              : "bg-[var(--mc-open-tint)] border border-[var(--mc-open)]"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`mc-pill ${
                activeEvent.status === "open"
                  ? "mc-pill-open"
                  : activeEvent.status === "closing-soon"
                  ? "mc-pill-closing"
                  : "mc-pill-closed"
              }`}
            >
              {activeEvent.status === "closing-soon"
                ? "CLOSING SOON"
                : activeEvent.status.toUpperCase()}
            </span>
            <span className="text-sm font-semibold text-[var(--mc-arena)]">
              {activeEvent.name} ({activeEvent.dates})
            </span>
          </div>
          {isClosed && (
            <button
              type="button"
              onClick={() => setSelectedTournamentId("foundry-spring-classic")}
              className="mc-btn mc-btn-primary"
            >
              Switch to Open Tournament
            </button>
          )}
        </div>

        {errors.form && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg bg-[var(--mc-error-tint)] p-3 text-sm text-[var(--mc-error)]"
          >
            <AlertIcon className="w-4 h-4 shrink-0" />
            <span>{errors.form}</span>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="mc-reg-event" className="block mc-mono text-xs mb-1.5">
              TOURNAMENT EVENT
            </label>
            <select
              id="mc-reg-event"
              value={activeEvent.id}
              onChange={(e) => {
                setSelectedTournamentId(e.target.value);
                setErrors({});
              }}
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] bg-[var(--mc-white)] px-3 text-sm text-[var(--mc-arena)]"
            >
              {TOURNAMENTS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} — {t.dates} (${t.entryFee}) [{t.status.toUpperCase()}]
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mc-reg-team" className="block mc-mono text-xs mb-1.5">
              TEAM NAME *
            </label>
            <input
              id="mc-reg-team"
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g. Foundry Flight"
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] px-3 text-sm"
            />
            {errors.teamName && (
              <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.teamName}</p>
            )}
          </div>

          <div>
            <label htmlFor="mc-reg-coach" className="block mc-mono text-xs mb-1.5">
              HEAD COACH NAME *
            </label>
            <input
              id="mc-reg-coach"
              type="text"
              value={coachName}
              onChange={(e) => setCoachName(e.target.value)}
              placeholder="e.g. Jordan Ellis"
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] px-3 text-sm"
            />
            {errors.coachName && (
              <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.coachName}</p>
            )}
          </div>

          <div>
            <label htmlFor="mc-reg-email" className="block mc-mono text-xs mb-1.5">
              COACH EMAIL *
            </label>
            <input
              id="mc-reg-email"
              type="email"
              value={coachEmail}
              onChange={(e) => setCoachEmail(e.target.value)}
              placeholder="coach@example.com"
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] px-3 text-sm"
            />
            {errors.coachEmail && (
              <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.coachEmail}</p>
            )}
          </div>

          <div>
            <label htmlFor="mc-reg-phone" className="block mc-mono text-xs mb-1.5">
              COACH PHONE *
            </label>
            <input
              id="mc-reg-phone"
              type="tel"
              value={coachPhone}
              onChange={(e) => setCoachPhone(e.target.value)}
              placeholder="(555) 014-8290"
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] px-3 text-sm"
            />
            {errors.coachPhone && (
              <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.coachPhone}</p>
            )}
          </div>

          <div>
            <label htmlFor="mc-reg-age" className="block mc-mono text-xs mb-1.5">
              AGE GROUP
            </label>
            <select
              id="mc-reg-age"
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] bg-[var(--mc-white)] px-3 text-sm"
            >
              {AGE_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mc-reg-tier" className="block mc-mono text-xs mb-1.5">
              DIVISION TIER
            </label>
            <select
              id="mc-reg-tier"
              value={divisionTier}
              onChange={(e) => setDivisionTier(e.target.value)}
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] bg-[var(--mc-white)] px-3 text-sm"
            >
              {DIVISION_TIERS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mc-reg-teams" className="block mc-mono text-xs mb-1.5">
              NUMBER OF TEAMS (1–4)
            </label>
            <select
              id="mc-reg-teams"
              value={teamCount}
              onChange={(e) => setTeamCount(Number(e.target.value))}
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] bg-[var(--mc-white)] px-3 text-sm"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Team" : "Teams"} {n > 1 ? `(-$${(n - 1) * 25} discount)` : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mc-reg-roster" className="block mc-mono text-xs mb-1.5">
              ROSTER SIZE (5–15)
            </label>
            <input
              id="mc-reg-roster"
              type="number"
              min={5}
              max={15}
              value={rosterSize}
              onChange={(e) => setRosterSize(Number(e.target.value))}
              className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-light)] px-3 text-sm"
            />
            {errors.rosterSize && (
              <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.rosterSize}</p>
            )}
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="mc-mono text-xs mb-2">OPTIONAL TEAM ADD-ONS</legend>
          {ADD_ONS.map((addon) => {
            const checked = selectedAddOns.includes(addon.id);
            return (
              <label
                key={addon.id}
                className={`flex items-start justify-between gap-3 rounded-lg border p-3 cursor-pointer ${
                  checked
                    ? "border-[var(--mc-orange)] bg-[var(--mc-orange-tint)]"
                    : "border-[var(--mc-border-light)]"
                }`}
              >
                <span className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAddOn(addon.id)}
                    className="mt-1"
                  />
                  <span>
                    <span className="block text-sm font-semibold">{addon.label}</span>
                    <span className="block text-xs text-[var(--mc-steel)]">
                      {addon.description}
                    </span>
                  </span>
                </span>
                <span className="mc-mono text-xs font-semibold">+${addon.price}</span>
              </label>
            );
          })}
        </fieldset>

        <div>
          <label className="flex items-start gap-2.5 cursor-pointer text-sm">
            <input
              type="checkbox"
              checked={waiverAccepted}
              onChange={(e) => setWaiverAccepted(e.target.checked)}
              className="mt-1"
            />
            <span>
              I confirm all players meet age/grade eligibility and accept Midcourt Circuit tournament
              rules.
            </span>
          </label>
          {errors.waiverAccepted && (
            <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.waiverAccepted}</p>
          )}
        </div>

        <div className="space-y-2">
          <button
            type="submit"
            disabled={isClosed}
            className="mc-btn mc-btn-primary w-full"
          >
            {isClosed ? "Registration Closed" : "Complete Demo Registration"}
          </button>
          <p className="text-center text-xs text-[var(--mc-steel)]">
            Interactive demo preview — no payment is charged and no external request is sent.
          </p>
        </div>
      </form>

      {/* Sticky Live Payment Summary */}
      <aside
        data-testid="registration-summary"
        className="lg:col-span-5 lg:sticky lg:top-24 mc-band-tunnel rounded-2xl border border-[var(--mc-border-dark)] p-6 sm:p-8 space-y-5"
      >
        <div>
          <span className="mc-mono text-xs text-[var(--mc-orange)]">LIVE FEE SUMMARY</span>
          <h3 className="mc-display text-3xl text-[var(--mc-white)] mt-1">
            {activeEvent.name}
          </h3>
          <p className="text-xs text-[var(--mc-muted-dark)] mt-1">
            {activeEvent.dates} · {activeEvent.venue}
          </p>
        </div>

        <dl className="space-y-3 border-y border-[var(--mc-border-dark)] py-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-[var(--mc-muted-dark)]">
              Entry Fee ({summary.teamCount} × ${summary.unitFee})
            </dt>
            <dd className="mc-mono">${summary.subtotal}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--mc-muted-dark)]">Multi-Team Discount</dt>
            <dd className="mc-mono text-[var(--mc-orange)]">-${summary.multiTeamDiscount}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--mc-muted-dark)]">Selected Add-Ons</dt>
            <dd className="mc-mono">${summary.addOnsTotal}</dd>
          </div>
        </dl>

        <div className="flex items-baseline justify-between">
          <span className="mc-mono text-xs text-[var(--mc-muted-dark)]">ESTIMATED TOTAL DUE</span>
          <span data-testid="registration-total" className="mc-display text-4xl text-[var(--mc-white)]">
            ${summary.totalDue}
          </span>
        </div>
      </aside>
    </div>
  );
}
