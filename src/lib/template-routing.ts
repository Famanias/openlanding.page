type TemplateRedirect = { source: string; destination: string; permanent: true };
type TemplateRewrite = { source: string; destination: string };

const TEMPLATE_PATH_OVERRIDES: Record<string, string> = {
  lylyalder: "/loyly-and-alder",
  megacityhero: "/mega-city",
};

/** Public page URL; template source directories and media paths are independent. */
export function templatePath(slug: string): string {
  return TEMPLATE_PATH_OVERRIDES[slug] ?? `/templates/${slug}`;
}

/** Explicit mounts keep unrelated routes outside the migration. */
export function createTemplateRouting(slugs: readonly string[]): {
  redirects: TemplateRedirect[];
  rewrites: TemplateRewrite[];
} {
  const uniqueSlugs = [...new Set(slugs)];
  // Emit exact root redirects before /:path* wildcards so empty :path* never adds a trailing slash hop.
  const redirects: TemplateRedirect[] = [];
  for (const slug of uniqueSlugs) {
    const publicPath = templatePath(slug);
    redirects.push(
      { source: `/${slug}`, destination: publicPath, permanent: true },
      { source: `/${slug}/:path*`, destination: `${publicPath}/:path*`, permanent: true },
    );
    if (publicPath !== `/templates/${slug}`) {
      redirects.push({ source: `/templates/${slug}`, destination: publicPath, permanent: true });
    }
  }
  for (const [alias, slug] of [["kinetix", "synapxe"], ["cyberpunk", "synapxe"], ["cairn", "keytu"]]) {
    // A real template slug takes precedence over a legacy alias with the same name.
    if (uniqueSlugs.includes(alias)) continue;
    for (const prefix of ["", "/templates"]) {
      redirects.push(
        { source: `${prefix}/${alias}`, destination: templatePath(slug), permanent: true },
        { source: `${prefix}/${alias}/:path*`, destination: `${templatePath(slug)}/:path*`, permanent: true },
      );
    }
  }
  return {
    redirects,
    rewrites: uniqueSlugs
      .filter(slug => templatePath(slug) === `/templates/${slug}`)
      .map(slug => ({ source: `${templatePath(slug)}/:path*`, destination: `/${slug}/:path*` })),
  };
}
