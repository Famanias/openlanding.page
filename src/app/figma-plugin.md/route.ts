import { buildFigmaPluginMarkdown, markdownResponse } from "../../lib/agent-docs";

export function GET() {
  return markdownResponse(buildFigmaPluginMarkdown());
}
