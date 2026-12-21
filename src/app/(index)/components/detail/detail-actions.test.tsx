import React from "react";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { copyTextAndTrack } from "../../../../lib/analytics/ai-attribution";
import { CopySnippet } from "../CopySnippet";
import { McpSetupDialog, OPENLANDING_MCP_CONFIG_JSON, PROMPT_COPY_EVENT } from "../McpSetupDialog";
import { CopyPromptButton } from "./CopyPromptButton";
import { CopyWebflowPromptButton } from "./CopyWebflowPromptButton";
import { DownloadHtmlLink } from "./DownloadHtmlLink";
import { TrackedExportLink } from "./TrackedExportLink";

describe("detail, dialog, and snippet conversion actions", () => {
  it("tracks prompt, Webflow, WordPress, Elementor, MCP config, and snippet copies only after clipboard write succeeds", async () => {
    const writeText = vi.fn(async () => {});
    const track = vi.fn();

    await copyTextAndTrack(() => "# code prompt", PROMPT_COPY_EVENT.prompt, { slug: "calder" }, { writeText, track });
    await copyTextAndTrack(() => "# webflow", PROMPT_COPY_EVENT.webflow, { slug: "calder" }, { writeText, track });
    await copyTextAndTrack(() => "# wp", PROMPT_COPY_EVENT.wordpress, { slug: "calder" }, { writeText, track });
    await copyTextAndTrack(() => "# el", PROMPT_COPY_EVENT.elementor, { slug: "calder" }, { writeText, track });
    await copyTextAndTrack(() => "# shopify", PROMPT_COPY_EVENT.shopify, { slug: "calder" }, { writeText, track });
    await copyTextAndTrack(() => OPENLANDING_MCP_CONFIG_JSON, PROMPT_COPY_EVENT.mcp, { slug: "calder" }, { writeText, track });
    await copyTextAndTrack(() => "claude mcp add ...", "snippet_copy", undefined, { writeText, track });

    expect(writeText).toHaveBeenCalledTimes(7);
    expect(track.mock.calls).toEqual([
      ["prompt_copy", { slug: "calder" }],
      ["webflow_prompt_copy", { slug: "calder" }],
      ["wordpress_prompt_copy", { slug: "calder" }],
      ["elementor_prompt_copy", { slug: "calder" }],
      ["shopify_prompt_copy", { slug: "calder" }],
      ["mcp_config_copy", { slug: "calder" }],
      ["snippet_copy", undefined],
    ]);

    const failingTrack = vi.fn();
    await expect(
      copyTextAndTrack(
        () => "# fail",
        "prompt_copy",
        { slug: "calder" },
        { writeText: async () => { throw new Error("denied"); }, track: failingTrack },
      ),
    ).rejects.toThrow("denied");
    expect(failingTrack).not.toHaveBeenCalled();
  });

  it("server-renders CopyPromptButton, CopyWebflowPromptButton, TrackedExportLink, McpSetupDialog, and CopySnippet cleanly", () => {
    const promptHtml = renderToStaticMarkup(
      <CopyPromptButton slug="calder" eventName="wordpress_prompt_copy" label="Copy WordPress prompt" />,
    );
    expect(promptHtml).toContain("Copy WordPress prompt");

    const webflowHtml = renderToStaticMarkup(<CopyWebflowPromptButton slug="calder" />);
    expect(webflowHtml).toContain("Copy Webflow prompt");

    const exportHtml = renderToStaticMarkup(
      <TrackedExportLink
        slug="calder"
        href="/api/wordpress/calder/theme"
        download="openlanding-calder-wp-theme.zip"
        label="Download WordPress Theme (.zip)"
        eventName="wordpress_theme_download"
      />,
    );
    expect(exportHtml).toContain('href="/api/wordpress/calder/theme"');
    expect(exportHtml).toContain('rel="nofollow"');
    expect(exportHtml).toContain("Download WordPress Theme (.zip)");

    const dialogHtml = renderToStaticMarkup(
      <McpSetupDialog open onClose={() => {}} template={{ slug: "calder", title: "CALDER" }} />,
    );
    expect(dialogHtml).toContain("Copy CALDER prompt");
    expect(dialogHtml).toContain('href="/api/wordpress/calder/theme"');
    expect(dialogHtml).toContain('href="/api/wordpress/calder/elementor?download=1"');
    expect(dialogHtml).toContain("Copy Shopify prompt");
    expect(dialogHtml).toContain('href="/api/shopify/calder/bundle"');
    expect(dialogHtml).toContain('download="openlanding-calder-shopify.zip"');
    expect(dialogHtml).toContain('rel="nofollow"');
    expect(dialogHtml).toContain("Shopify OS 2.0 (.zip)");

    const snippetHtml = renderToStaticMarkup(<CopySnippet value="claude mcp add" label="Terminal" />);
    expect(snippetHtml).toContain("claude mcp add");

    const downloadHtml = renderToStaticMarkup(
      <DownloadHtmlLink slug="calder" href="/api/downloads/calder" />,
    );
    expect(downloadHtml).toContain('href="/api/downloads/calder"');
    expect(downloadHtml).toContain('rel="nofollow"');
    expect(downloadHtml).toContain('download="calder.html"');
  });
});
