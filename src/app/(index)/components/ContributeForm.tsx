"use client";

import React from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import {
  getSessionAiSource,
  isAiSourceId,
  trackAiEvent,
  type AiSourceId,
} from "../../../lib/analytics/ai-attribution";
import { ActionLabel } from "./ActionLabel";

export const HEARD_FROM_OPTIONS = [
  { value: "chatgpt", label: "ChatGPT" },
  { value: "claude", label: "Claude" },
  { value: "perplexity", label: "Perplexity" },
  { value: "gemini", label: "Gemini" },
  { value: "copilot", label: "Copilot" },
  { value: "coding_agent", label: "Cursor / Codex / Coding agent" },
  { value: "search", label: "Google / Bing Search" },
  { value: "github", label: "GitHub" },
  { value: "reddit_hn", label: "Reddit / Hacker News" },
  { value: "other", label: "Other" },
] as const;

export function resolveRequestAttribution(
  heardFrom: string,
  projectTypeRaw: string,
  sessionAiSource: AiSourceId | null,
): { project_type: "free" | "private"; ai_source?: AiSourceId } {
  const project_type = projectTypeRaw === "Paid private commission" ? "private" : "free";
  const normalized = heardFrom.trim().toLowerCase();

  if (normalized === "") {
    return { project_type, ai_source: sessionAiSource ?? undefined };
  }
  if (isAiSourceId(normalized)) {
    return { project_type, ai_source: normalized };
  }
  return { project_type, ai_source: undefined };
}

function createSubmissionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `sub-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function readFormValues(form: HTMLFormElement) {
  const projectTypeRadio = form.querySelector<HTMLInputElement>('input[name="project_type"]:checked');
  const emailEl = form.elements.namedItem("email") as HTMLInputElement | null;
  const ideaEl = form.elements.namedItem("idea") as HTMLTextAreaElement | null;
  const heardFromEl = form.elements.namedItem("heard_from") as HTMLSelectElement | null;
  const heardFromDetailEl = form.elements.namedItem("heard_from_detail") as HTMLInputElement | null;
  return {
    projectType: projectTypeRadio?.value ?? "",
    email: emailEl?.value ?? "",
    idea: ideaEl?.value ?? "",
    heardFrom: heardFromEl?.value ?? "",
    heardFromDetail: heardFromDetailEl?.value ?? "",
  };
}

export function ContributeForm({ defaultProjectType = "free" }: { defaultProjectType?: "free" | "private" } = {}) {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");
  const submissionIdRef = React.useRef<string | null>(null);
  const isSubmitting = status === "submitting";

  const handleFieldChange = () => {
    if (!isSubmitting) {
      submissionIdRef.current = null;
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const projectType = String(formData.get("project_type") ?? "");
    const email = String(formData.get("email") ?? "");
    const idea = String(formData.get("idea") ?? "");
    const heardFrom = String(formData.get("heard_from") ?? "");
    const heardFromDetail = String(formData.get("heard_from_detail") ?? "");
    const website = String(formData.get("website") ?? "");
    const submissionId = submissionIdRef.current ?? createSubmissionId();
    submissionIdRef.current = submissionId;

    try {
      trackAiEvent(
        "template_request_submit",
        resolveRequestAttribution(heardFrom, projectType, getSessionAiSource()),
      );
    } catch {
      // Telemetry must never block request submission.
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submission_id: submissionId,
          project_type: projectType,
          email,
          idea,
          heard_from: heardFrom,
          heard_from_detail: heardFromDetail,
          website,
        }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !result?.ok) {
        throw new Error(
          typeof result?.error === "string"
            ? result.error
            : "Could not send your request. Please try again or email famianas.dev@gmail.com.",
        );
      }
      const current = readFormValues(form);
      const unchanged =
        current.projectType === projectType &&
        current.email === email &&
        current.idea === idea &&
        current.heardFrom === heardFrom &&
        current.heardFromDetail === heardFromDetail;
      if (unchanged) {
        form.reset();
      }
      submissionIdRef.current = null;
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Could not send your request. Please email famianas.dev@gmail.com.",
      );
    }
  };

  return (
    <form
      className="request-form"
      action="/api/requests"
      method="POST"
      onSubmit={handleSubmit}
      onInput={handleFieldChange}
      onChange={handleFieldChange}
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
      />
      <fieldset className="request-options" disabled={isSubmitting}>
        <legend>Choose your project</legend>
        <div className="request-options-grid">
          <label className="request-option">
            <input type="radio" name="project_type" value="Free gallery template" defaultChecked={defaultProjectType === "free"} />
            <span>
              <strong>Free gallery template</strong>
              <small>
                Your design becomes an official OpenLandingPage gallery template, open source under
                the MIT license for everyone to use.
              </small>
            </span>
          </label>
          <label className="request-option">
            <input type="radio" name="project_type" value="Paid private commission" defaultChecked={defaultProjectType === "private"} />
            <span>
              <strong>Paid private commission ($50 USD–$100 USD)</strong>
              <small>
                Finished in 2 days max, from design to live deployment. You own the code, and your
                design stays out of the gallery.
              </small>
            </span>
          </label>
        </div>
      </fieldset>
      <label htmlFor="request-email">
        Email address <span className="request-required" aria-hidden="true">*</span>
      </label>
      <input
        id="request-email"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@example.com"
        maxLength={254}
        disabled={isSubmitting}
        required
      />
      <label htmlFor="request-idea">
        Tell us about your website <span className="request-required" aria-hidden="true">*</span>
      </label>
      <textarea
        id="request-idea"
        name="idea"
        rows={4}
        maxLength={3000}
        placeholder="What are you building? Share a link or an idea."
        disabled={isSubmitting}
        required
      />
      <label htmlFor="request-heard-from">How did you hear about us? (optional)</label>
      <select id="request-heard-from" name="heard_from" defaultValue="" disabled={isSubmitting}>
        <option value="">Select an option (optional)</option>
        {HEARD_FROM_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <label htmlFor="request-heard-from-detail">
        If an AI recommended us, what did you ask? (optional)
      </label>
      <input
        id="request-heard-from-detail"
        type="text"
        name="heard_from_detail"
        maxLength={200}
        placeholder="e.g. best free MIT Next.js landing page templates"
        disabled={isSubmitting}
      />
      <button type="submit" className="primary-action" disabled={isSubmitting} aria-busy={isSubmitting}>
        <ActionLabel>{status === "submitting" ? "Sending…" : "Send request"}</ActionLabel>
        <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {status === "sent" && (
        <p className="request-privacy" role="status">
          Request received. I&apos;ll reply to your email soon.
        </p>
      )}
      {status === "error" && (
        <p className="copy-error" role="alert">
          {errorMessage}{" "}
          <a href="mailto:famianas.dev@gmail.com">famianas.dev@gmail.com</a>
        </p>
      )}
      <p className="request-privacy">
        Sent directly to OpenLandingPage — no third-party form broker.
      </p>
    </form>
  );
}
