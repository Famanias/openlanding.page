"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react/dist/ssr";
import { copyTextAndTrack } from "../../../../lib/analytics/ai-attribution";
import { fetchPromptText } from "./CopyPromptButton";
import { webflowPromptPath } from "./detail-content";

export async function fetchWebflowPrompt(slug: string): Promise<string> {
  return fetchPromptText(webflowPromptPath(slug));
}

/** Small client island to copy the Webflow MCP prompt for a template. */
export function CopyWebflowPromptButton({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await copyTextAndTrack(
        () => fetchWebflowPrompt(slug),
        "webflow_prompt_copy",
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
        <span aria-live="polite">{state === "copied" ? "Copied Webflow prompt" : "Copy Webflow prompt"}</span>
      </button>
      {state === "error" && (
        <p className="copy-error" role="alert">
          Couldn&apos;t copy. Open the Webflow Markdown prompt instead.
        </p>
      )}
    </>
  );
}
