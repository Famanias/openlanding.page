"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAudit } from "./AuditContext";
import { ITEMS, type ItemChoice } from "./options";
import { formatPhone, validateContact, type Contact, type ContactErrors } from "./quizState";

type TextField = "name" | "email" | "phone";

const FIELDS: { id: TextField; label: string; type: string; autoComplete: string; inputMode?: "email" | "tel" }[] = [
  { id: "name", label: "First name", type: "text", autoComplete: "given-name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email", inputMode: "email" },
  { id: "phone", label: "Mobile number (optional)", type: "tel", autoComplete: "tel-national", inputMode: "tel" },
];

const LIST = new Intl.ListFormat("en-US", { type: "conjunction" });
/** Labels written in the visitor's voice, reworded for ours. */
const PHRASES: Partial<Record<ItemChoice, string>> = { inquiry: "inquiries you didn't make", identity: "name and address errors" };

export function ContactStep() {
  const { quiz, dispatch } = useAudit();
  const [contact, setContact] = useState<Contact>({ name: "", email: "", phone: "", sms: false });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [attempt, setAttempt] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (quiz.submitted) done.current?.focus({ preventScroll: true });
  }, [quiz.submitted]);

  function update(patch: Partial<Contact>) {
    const next = { ...contact, ...patch };
    setContact(next);
    // After a failed submit, clear each message as soon as it's fixed.
    if (attempt > 0) setErrors(validateContact(next));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(contact);
    setErrors(found);
    setAttempt((n) => n + 1);
    const first = FIELDS.find((f) => found[f.id]);
    if (first) {
      event.currentTarget.querySelector<HTMLInputElement>(`#crd-${first.id}`)?.focus();
      return;
    }
    setStatus("sending");
    // Replace with your own endpoint. Record the consent text alongside the SMS choice.
    timer.current = setTimeout(() => dispatch({ type: "submitted" }), 900);
  }

  if (quiz.submitted) {
    const picked = ITEMS.filter((i) => i.id !== "unsure" && quiz.items.includes(i.id));
    return (
      <div ref={done} tabIndex={-1} role="status" className="crd-load mt-5 outline-none">
        <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
          <rect width="48" height="48" rx="8" fill="var(--color-emerald)" />
          <path className="crd-draw" d="M13 25l8 8 15-17" fill="none" stroke="var(--color-surface)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="mt-4 text-lg font-[640]">You&apos;re set, {contact.name.trim()}.</p>
        <p className="mt-1.5 text-slate">
          {picked.length > 0
            ? `We'd start with ${LIST.format(picked.map((i) => PHRASES[i.id] ?? i.label.toLowerCase()))} across all three reports.`
            : "We'd start by comparing all three reports for lines that don't match."}
        </p>
        <a href="#cost" className="crd-btn mt-5 w-full">
          See what your score costs <ArrowRight aria-hidden="true" className="crd-arrow h-4 w-4" />
        </a>
        <p className="mt-4 text-sm text-slate">This is a template preview, so nothing you typed was sent or saved.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="mt-4 grid gap-3">
      {FIELDS.map((f) => (
        <div key={f.id} className="crd-field">
          <label htmlFor={`crd-${f.id}`} className="mb-1 block text-[0.9375rem] font-[560]">
            {f.label}
          </label>
          {/* Two identical animations take turns, so each failed attempt replays the shake without losing focus. */}
          <div className={errors[f.id] ? `crd-shake-${attempt % 2}` : undefined}>
            <input
              id={`crd-${f.id}`}
              name={f.id}
              type={f.type}
              autoComplete={f.autoComplete}
              inputMode={f.inputMode}
              value={contact[f.id]}
              onChange={(e) => update({ [f.id]: f.id === "phone" ? formatPhone(e.target.value) : e.target.value })}
              aria-invalid={Boolean(errors[f.id])}
              aria-describedby={`crd-${f.id}-error`}
            />
          </div>
          <p id={`crd-${f.id}-error`} className="crd-error" data-show={Boolean(errors[f.id])}>
            <span className={errors[f.id] ? "pt-1.5" : undefined}>{errors[f.id]}</span>
          </p>
        </div>
      ))}

      <label className="flex cursor-pointer items-start gap-3 text-[0.8125rem] leading-snug text-slate has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-emerald">
        <input type="checkbox" className="sr-only" checked={contact.sms} onChange={(e) => update({ sms: e.target.checked })} />
        <span className="crd-check mt-0.5" aria-hidden="true">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
            <path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>
          <span className="font-[620] text-navy">Text me updates about my audit.</span> Optional, and not a condition of service. Message
          frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.
        </span>
      </label>

      <button type="submit" className="crd-btn w-full" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <LoaderCircle aria-hidden="true" className="crd-spin h-5 w-5" /> Checking your answers
          </>
        ) : (
          <>
            Get my free audit <ArrowRight aria-hidden="true" className="crd-arrow h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
