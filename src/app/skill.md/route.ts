import { buildSkillMarkdown, markdownResponse } from "../../lib/agent-docs";

export function GET() {
  return markdownResponse(buildSkillMarkdown());
}
