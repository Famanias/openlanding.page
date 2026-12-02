"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react/dist/ssr";

export interface CopySnippetProps {
  value: string;
  label?: string;
  copyLabel?: string;
  copiedLabel?: string;
  compact?: boolean;
}

export function CopySnippet({
  value,
  label,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  compact = false,
}: CopySnippetProps) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("error");
    }
  };

  if (compact) {
    return (
      <div className="tool-copy-inline">
        <code className="tool-copy-inline-code">{value}</code>
        <button
          type="button"
          className="tool-copy-btn"
          onClick={handleCopy}
          data-copied={state === "copied"}
          aria-label={label ? `Copy ${label}` : copyLabel}
        >
          {state === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span aria-live="polite">{state === "copied" ? copiedLabel : copyLabel}</span>
        </button>
        {state === "error" && (
          <p className="copy-error" role="alert">
            Couldn&apos;t copy. Select and copy manually.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="tool-code-block">
      <div className="tool-code-head">
        <span className="tool-code-label">{label ?? "Snippet"}</span>
        <button
          type="button"
          className="tool-copy-btn"
          onClick={handleCopy}
          data-copied={state === "copied"}
        >
          {state === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span aria-live="polite">{state === "copied" ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <pre className="tool-code-pre">
        <code>{value}</code>
      </pre>
      {state === "error" && (
        <p className="copy-error tool-code-error" role="alert">
          Couldn&apos;t copy. Select and copy manually.
        </p>
      )}
    </div>
  );
}
