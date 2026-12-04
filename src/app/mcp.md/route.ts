import { buildMcpMarkdown, markdownResponse } from "../../lib/agent-docs";

export function GET() {
  return markdownResponse(buildMcpMarkdown());
}
