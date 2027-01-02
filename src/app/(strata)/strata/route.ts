import { serveImportedTemplateHtml } from "../../../lib/imported-html";

export function GET() {
  return serveImportedTemplateHtml("strata");
}
