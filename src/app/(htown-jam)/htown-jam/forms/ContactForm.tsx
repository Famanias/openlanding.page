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
        className="hj-card-dark rounded-2xl p-6 space-y-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-2 text-[var(--hj-orange)]">
          <CheckIcon className="w-6 h-6" />
          <span className="hj-mono text-xs uppercase">INQUIRY RECEIVED</span>
        </div>
        <p className="text-sm text-[var(--hj-muted-dark)]">
          Thanks, <strong>{name}</strong>. Your <strong>{topic}</strong> message is logged.
          Interactive demo preview — no external request is sent.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="hj-btn hj-btn-secondary-dark"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="hj-card-dark rounded-2xl p-6 sm:p-8 space-y-4">
      <h3 className="hj-display text-2xl text-[var(--hj-white)]">DIRECT TOURNAMENT DESK</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hj-ct-name" className="block hj-mono text-xs mb-1">
            YOUR NAME *
          </label>
          <input
            id="hj-ct-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] px-3 text-sm text-[var(--hj-white)]"
          />
          {errors.name && <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="hj-ct-email" className="block hj-mono text-xs mb-1">
            EMAIL *
          </label>
          <input
            id="hj-ct-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] px-3 text-sm text-[var(--hj-white)]"
          />
          {errors.email && <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.email}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="hj-ct-topic" className="block hj-mono text-xs mb-1">
            TOPIC
          </label>
          <select
            id="hj-ct-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] px-3 text-sm text-[var(--hj-white)]"
          >
            <option value="Team Registration">Team Registration</option>
            <option value="Scheduling & Brackets">Scheduling &amp; Brackets</option>
            <option value="Sponsorships">Sponsorships</option>
            <option value="Vendor Booths">Vendor Booths</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="hj-ct-msg" className="block hj-mono text-xs mb-1">
            MESSAGE *
          </label>
          <textarea
            id="hj-ct-msg"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="hj-focus w-full rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] p-3 text-sm text-[var(--hj-white)]"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.message}</p>
          )}
        </div>
      </div>

      <button type="submit" className="hj-btn hj-btn-primary">
        Send Inquiry
      </button>
    </form>
  );
}
