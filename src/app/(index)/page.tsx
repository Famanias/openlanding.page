import { LocalTemplateIndex } from "./components/LocalTemplateIndex";
import { toGalleryTemplate } from "./data/categories";
import { TEMPLATES } from "./data/templates";
import { IMPORTED_HTML_SLUGS } from "../../lib/imported-html";

export default function IndexPage() {
  const galleryTemplates = TEMPLATES.map(toGalleryTemplate);
  return (
    <LocalTemplateIndex
      templates={galleryTemplates}
      importedSlugs={IMPORTED_HTML_SLUGS}
    />
  );
}
