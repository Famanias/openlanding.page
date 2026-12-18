"use client";

import { useState } from "react";
import { CheckIcon } from "../brand/Icons";
import { validateContactInquiry } from "./validation";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Team Registration");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = validateContactInquiry({ name, email, topic, message });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        data-testid="contact-confirmation"
        className="mc-card-dark rounded-2xl p-6 space-y-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-2 text-[var(--mc-orange)]">
          <CheckIcon className="w-6 h-6" />
          <span className="mc-mono text-xs uppercase">INQUIRY RECEIVED</span>
        </div>
        <p className="text-sm text-[var(--mc-muted-dark)]">
          Thanks, <strong>{name}</strong>. Your <strong>{topic}</strong> message is logged.
          Interactive demo preview — no external request is sent.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mc-btn mc-btn-secondary-dark"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mc-card-dark rounded-2xl p-6 sm:p-8 space-y-4">
      <h3 className="mc-display text-2xl text-[var(--mc-white)]">DIRECT TOURNAMENT DESK</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="mc-ct-name" className="block mc-mono text-xs mb-1">
            YOUR NAME *
          </label>
          <input
            id="mc-ct-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] px-3 text-sm text-[var(--mc-white)]"
          />
          {errors.name && <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="mc-ct-email" className="block mc-mono text-xs mb-1">
            EMAIL *
          </label>
          <input
            id="mc-ct-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] px-3 text-sm text-[var(--mc-white)]"
          />
          {errors.email && <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.email}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="mc-ct-topic" className="block mc-mono text-xs mb-1">
            TOPIC
          </label>
          <select
            id="mc-ct-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] px-3 text-sm text-[var(--mc-white)]"
          >
            <option value="Team Registration">Team Registration</option>
            <option value="Scheduling & Brackets">Scheduling &amp; Brackets</option>
            <option value="Sponsorships">Sponsorships</option>
            <option value="Vendor Booths">Vendor Booths</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="mc-ct-msg" className="block mc-mono text-xs mb-1">
            MESSAGE *
          </label>
          <textarea
            id="mc-ct-msg"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mc-focus w-full rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] p-3 text-sm text-[var(--mc-white)]"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.message}</p>
          )}
        </div>
      </div>

      <button type="submit" className="mc-btn mc-btn-primary">
        Send Inquiry
      </button>
    </form>
  );
}
