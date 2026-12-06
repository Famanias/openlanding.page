import { notFound } from "next/navigation";
import { detailBreadcrumbs, TemplateDetailView } from "../../components/detail/TemplateDetailView";
import { findTemplate } from "../../components/detail/detail-content";
import { PUBLIC_TEMPLATES } from "../../../../lib/seo";
import { CatalogBreadcrumb } from "../CatalogChrome";

export async function TemplateDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = findTemplate(PUBLIC_TEMPLATES, slug);
  if (!template) notFound();
  return (
    <>
      <CatalogBreadcrumb breadcrumbs={detailBreadcrumbs(template)} />
      <TemplateDetailView template={template} templates={PUBLIC_TEMPLATES} />
    </>
  );
}
