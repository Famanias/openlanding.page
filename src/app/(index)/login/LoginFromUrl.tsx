"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { parseDownloadAction, sanitizeNextPath } from "../../../lib/auth/redirect";
import { LoginCard, type LoginCardProps } from "./LoginCard";

export function loginPropsFromSearch(search: string, titles: Record<string, string>): LoginCardProps {
  const params = new URLSearchParams(search);
  const parsed = parseDownloadAction(params.get("dl"), new Set(Object.keys(titles)));
  return {
    next: sanitizeNextPath(params.get("next"), "/"),
    action: parsed ? { ...parsed, title: titles[parsed.id] ?? parsed.id } : null,
    error: params.get("error"),
  };
}

// Not useSearchParams: that leaves a hole only a server can fill, and this page must be a finished file.
export function LoginFromUrl({ titles }: { titles: Record<string, string> }) {
  const [search, setSearch] = useState("");
  useEffect(() => setSearch(window.location.search), []);
  const props = loginPropsFromSearch(search, titles);

  return (
    <>
      <LoginCard {...props} />
      <Link href={props.next} className="auth-login-back">
        ← Back to gallery
      </Link>
    </>
  );
}
