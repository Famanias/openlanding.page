import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  parseDownloadAction,
  sanitizeNextPath,
} from "../../../lib/auth/redirect";
import { CatalogChrome } from "../landing-page-templates/CatalogChrome";
import { TEMPLATES } from "../data/templates";
import { LoginCard } from "./LoginCard";

export const metadata: Metadata = {
  title: "Sign in — openlandingpage",
  robots: { index: false, follow: false },
};

const KNOWN_SLUGS = new Set(TEMPLATES.map((t) => t.slug));
const TITLE_BY_SLUG = new Map<string, string>(TEMPLATES.map((t) => [t.slug, t.title]));

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; dl?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = sanitizeNextPath(params.next, "/");
  const parsedAction = parseDownloadAction(params.dl, KNOWN_SLUGS);
  const action = parsedAction
    ? {
        ...parsedAction,
        title: TITLE_BY_SLUG.get(parsedAction.id) ?? parsedAction.id,
      }
    : null;
  const error = typeof params.error === "string" ? params.error : null;

  return (
    <>
      <LoginCard next={next} action={action} error={error} />
      <Link href={next} className="auth-login-back">
        ← Back to gallery
      </Link>
    </>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; dl?: string; error?: string }>;
}) {
  return (
    <CatalogChrome>
      <main className="auth-login-main">
        <div className="auth-login-eyebrow">FREE MIT DOWNLOADS</div>
        <Suspense fallback={null}>
          <LoginContent searchParams={searchParams} />
        </Suspense>
      </main>
    </CatalogChrome>
  );
}
