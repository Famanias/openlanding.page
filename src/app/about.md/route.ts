import { buildAboutMarkdown, markdownResponse } from "../../lib/agent-docs";

export function GET() {
  return markdownResponse(buildAboutMarkdown());
}
