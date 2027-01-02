import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | OpenLandingPage",
  description: "The requested template or page could not be found.",
};

export default function NotFound() {
  return (
    <main className="local-not-found">
      <div className="local-not-found-card">
        <p className="local-summary">404 · Not found</p>
        <h1>Page not found</h1>
        <p>That template or route does not exist in this local checkout.</p>
        <div>
          <Link href="/" className="local-link local-link-accent">
            Back to local template index
          </Link>
        </div>
      </div>
    </main>
  );
}
