import { Suspense } from "react";
import { io } from "next/cache";
import CaleratileworksApp from "./CaleratileworksApp";
import { discoverUploadedMedia } from "./lib/mediaRegistry";

export default function CaleratileworksPage() {
  return (
    <Suspense fallback={null}>
      <CaleratileworksWithMedia />
    </Suspense>
  );
}

async function CaleratileworksWithMedia() {
  await io();
  const mediaMap = discoverUploadedMedia();
  return <CaleratileworksApp mediaMap={mediaMap} />;
}
