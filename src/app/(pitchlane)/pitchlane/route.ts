import { serveImportedTemplateHtml } from "../../../lib/downloads/imported-html";

export function GET() {
  return serveImportedTemplateHtml("pitchlane");
}
