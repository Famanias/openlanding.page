import { buildPricingMarkdown } from "../(index)/data/commercial-pages";
import { markdownResponse } from "../../lib/agent-docs";
import { PUBLIC_TEMPLATES } from "../../lib/seo";

export function GET() {
  return markdownResponse(buildPricingMarkdown(PUBLIC_TEMPLATES.length));
}
