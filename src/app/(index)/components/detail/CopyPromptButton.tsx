"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react/dist/ssr";
import { copyTextAndTrack } from "../../../../lib/analytics/ai-attribution";
import { promptPath } from "./detail-content";

export async function fetchPromptText(path: string): Promise<string> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to fetch prompt (${res.status})`);
  const text = await res.text();
  if (text.trim().length === 0) throw new Error("Prompt is empty");
  return text;
}

export type PromptButtonEventName =
  | "prompt_copy"
  | "wordpress_prompt_copy"
  | "elementor_prompt_copy"
  | "shopify_prompt_copy";

export interface CopyPromptButtonProps {
  slug: string;
  href?: string;
  label?: string;
  copiedLabel?: string;
  errorMessage?: string;
  eventName?: PromptButtonEventName;
  className?: string;
}

/** Small client island; its label is server-rendered, so the action is visible in the initial HTML. */
export function CopyPromptButton({
  slug,
  href,
  label = "Copy prompt",
  copiedLabel = "Copied prompt",
  errorMessage = "Couldn't copy. Open the Markdown prompt instead.",
  eventName = "prompt_copy",
  className = "",
}: CopyPromptButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await copyTextAndTrack(
        () => fetchPromptText(href ?? promptPath(slug)),
        eventName,
        { slug },
      );
      setState("copied");
    } catch {
      setState("error");
    }
  };

  return (
    <>
      <button type="button" onClick={copy} data-copied={state === "copied"} className={className}>
        {state === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        <span aria-live="polite">{state === "copied" ? copiedLabel : label}</span>
      </button>
      {state === "error" && <p className="copy-error" role="alert">{errorMessage}</p>}
    </>
  );
}
