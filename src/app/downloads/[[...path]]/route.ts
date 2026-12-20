import { connection, NextResponse, type NextRequest } from "next/server";

const LEGACY_DOWNLOAD_404_HEADERS = {
  "cache-control": "private, no-store",
  "x-robots-tag": "noindex, nofollow",
  "x-content-type-options": "nosniff",
} as const;

export async function GET(_request: NextRequest) {
  await connection();
  return NextResponse.json(
    { error: "Not found." },
    { status: 404, headers: LEGACY_DOWNLOAD_404_HEADERS },
  );
}

export async function HEAD(_request: NextRequest) {
  await connection();
  return new NextResponse(null, {
    status: 404,
    headers: LEGACY_DOWNLOAD_404_HEADERS,
  });
}
