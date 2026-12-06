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

export function ContributeForm({ defaultProjectType = "free" }: { defaultProjectType?: "free" | "private" } = {}) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    try {
      const formData = new FormData(event.currentTarget);
      const heardFrom = String(formData.get("heard_from") ?? "");
      const projectType = String(formData.get("project_type") ?? "");
      trackAiEvent(
        "template_request_submit",
        resolveRequestAttribution(heardFrom, projectType, getSessionAiSource()),
      );
    } catch {
      // Telemetry must never block FormSubmit submission.
    }
  };

  return (
    <form
      className="request-form"
      action="https://formsubmit.co/famianas.dev@gmail.com"
      method="POST"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="_subject" value="New OpenLanding.page template request" />
      <fieldset className="request-options">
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
              <strong>Paid private commission</strong>
              <small>You own the code, and your design stays out of the gallery.</small>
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
        required
      />
      <label htmlFor="request-heard-from">How did you hear about us? (optional)</label>
      <select id="request-heard-from" name="heard_from" defaultValue="">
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
      />
      <button type="submit" className="primary-action">
        <ActionLabel>Send request</ActionLabel>
        <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      <p className="request-privacy">
        Your request is sent through{" "}
        <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer">
          FormSubmit
        </a>{" "}
        to our inbox.
      </p>
    </form>
  );
}
