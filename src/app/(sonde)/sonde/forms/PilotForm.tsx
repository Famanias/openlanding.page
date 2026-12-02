"use client";

import { useState, type FormEvent } from "react";
import { formatWatchClock } from "../halftone/channels";
import { useSonde } from "../halftone/SondeProvider";
import {
  TEAM_SIZES,
  buildPilotBriefText,
  generatePilotReference,
  validatePilotInput,
  type PilotFormErrors,
  type PilotFormValues,
} from "./pilot";

type FormPhase = "idle" | "submitting" | "success";

export function PilotForm() {
  const { state } = useSonde();
  const [phase, setPhase] = useState<FormPhase>("idle");
  const [values, setValues] = useState<PilotFormValues>({
    name: "",
    email: "",
    teamSize: TEAM_SIZES[1],
    note: "",
  });
  const [errors, setErrors] = useState<PilotFormErrors>({});
  const [shakeTick, setShakeTick] = useState(0);
  const [reference, setReference] = useState("");

  const watchClock = formatWatchClock(state.watchProgress);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (phase === "submitting") return;

    const nextErrors = validatePilotInput(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeTick((n) => n + 1);
      return;
    }

    setErrors({});
    setPhase("submitting");
    const nextRef = generatePilotReference(values.email, state.selectedChannels);
    setReference(nextRef);

    window.setTimeout(() => {
      setPhase("success");
    }, 420);
  };

  const handleDownload = () => {
    const content = buildPilotBriefText({
      reference,
      name: values.name,
      email: values.email,
      teamSize: values.teamSize,
      note: values.note,
      channels: state.selectedChannels,
      watchClock,
    });
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sonde-pilot-${reference.toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setPhase("idle");
    setErrors({});
    setValues({ name: "", email: "", teamSize: TEAM_SIZES[1], note: "" });
  };

  return (
    <div className="snd-form-card" data-state={phase}>
      {phase !== "success" ? (
        <form onSubmit={handleSubmit} noValidate className="snd-form">
          <div className="snd-form-header">
            <span className="snd-mono snd-form-kicker">LOCAL PILOT CONFIGURATOR</span>
            <h3 className="snd-form-title">Generate your overnight brief spec</h3>
          </div>

          <div
            className="snd-field-group"
            data-invalid={errors.name ? "true" : "false"}
            data-filled={values.name.length > 0 ? "true" : "false"}
            key={`name-${errors.name ? shakeTick : 0}`}
          >
            <input
              id="snd-input-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder=" "
              className="snd-input"
              value={values.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "snd-err-name" : undefined}
              onChange={(e) => {
                setValues((v) => ({ ...v, name: e.target.value }));
                if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
              }}
            />
            <label htmlFor="snd-input-name" className="snd-float-label">
              Your name
            </label>
            <span className="snd-input-bar" aria-hidden="true" />
            <div className="snd-error-wrap" data-open={errors.name ? "true" : "false"}>
              <p id="snd-err-name" className="snd-error-msg" role="alert">
                {errors.name ?? ""}
              </p>
            </div>
          </div>

          <div
            className="snd-field-group"
            data-invalid={errors.email ? "true" : "false"}
            data-filled={values.email.length > 0 ? "true" : "false"}
            key={`email-${errors.email ? shakeTick : 0}`}
          >
            <input
              id="snd-input-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder=" "
              className="snd-input"
              value={values.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "snd-err-email" : undefined}
              onChange={(e) => {
                setValues((v) => ({ ...v, email: e.target.value }));
                if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
              }}
            />
            <label htmlFor="snd-input-email" className="snd-float-label">
              Work email
            </label>
            <span className="snd-input-bar" aria-hidden="true" />
            <div className="snd-error-wrap" data-open={errors.email ? "true" : "false"}>
              <p id="snd-err-email" className="snd-error-msg" role="alert">
                {errors.email ?? ""}
              </p>
            </div>
          </div>

          <fieldset className="snd-radio-fieldset">
            <legend className="snd-mono snd-radio-legend">ENGINEERING TEAM SIZE</legend>
            <div className="snd-size-grid">
              {TEAM_SIZES.map((size) => {
                const selected = values.teamSize === size;
                return (
                  <label
                    key={size}
                    className="snd-size-chip"
                    data-selected={selected ? "true" : "false"}
                  >
                    <input
                      type="radio"
                      name="teamSize"
                      value={size}
                      checked={selected}
                      onChange={() => setValues((v) => ({ ...v, teamSize: size }))}
                      className="snd-sr-only"
                    />
                    <span>{size}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div
            className="snd-field-group"
            data-filled={values.note.length > 0 ? "true" : "false"}
          >
            <input
              id="snd-input-note"
              name="note"
              type="text"
              placeholder=" "
              className="snd-input"
              value={values.note}
              onChange={(e) => setValues((v) => ({ ...v, note: e.target.value }))}
            />
            <label htmlFor="snd-input-note" className="snd-float-label">
              Primary overnight bottleneck (optional)
            </label>
            <span className="snd-input-bar" aria-hidden="true" />
          </div>

          <button
            type="submit"
            className="snd-btn-dark snd-submit-btn"
            disabled={phase === "submitting"}
            data-loading={phase === "submitting" ? "true" : "false"}
          >
            {phase === "submitting" ? (
              <>
                <span className="snd-spinner" aria-hidden="true" />
                <span>Condensing pilot brief…</span>
              </>
            ) : (
              <>
                <span>Prepare Pilot Brief</span>
                <span aria-hidden="true">→</span>
              </>
            )}
          </button>

          <p className="snd-form-disclaimer">
            Client-side template preview: validates locally and prepares a downloadable brief with
            no network submission.
          </p>
        </form>
      ) : (
        <div className="snd-success" role="status" aria-live="polite">
          <div className="snd-stamp-wrap" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="56" height="56" fill="none" className="snd-stamp-svg">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="#2B4168"
                strokeWidth="1.75"
                strokeDasharray="176"
                className="snd-stamp-ring"
              />
              <path
                d="M21 33.2L28.4 40.4L43.5 24.5"
                stroke="#0A0B0E"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="40"
                className="snd-stamp-check"
              />
            </svg>
          </div>

          <span className="snd-mono snd-ref">{reference}</span>
          <h3 className="snd-success-title">Pilot brief condensed</h3>
          <p className="snd-success-copy">
            Configured for <strong>{values.name}</strong> across{" "}
            <strong>{state.selectedChannels.length} channels</strong> ({watchClock} watch). This
            brief was prepared locally in your browser — it has not been sent to any server.
          </p>

          <div className="snd-success-actions">
            <button type="button" className="snd-btn-dark" onClick={handleDownload}>
              Download Brief (.txt)
            </button>
            <button type="button" className="snd-btn-outline" onClick={handleReset}>
              New Configuration
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
