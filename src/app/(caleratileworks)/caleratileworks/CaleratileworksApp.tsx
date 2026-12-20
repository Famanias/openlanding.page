'use client';

import { CaleraStorefront } from './components/calera-tileworks/CaleraStorefront';

export default function CaleratileworksApp({
  mediaMap,
}: {
  mediaMap: Record<string, string>;
}) {
  return <CaleraStorefront mediaMap={mediaMap} />;
}
