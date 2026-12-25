import type { Metadata } from "next";
import Link from "next/link";

const DESCRIPTION =
  "How OpenLandingPage handles Google and GitHub OAuth sign-in, template download history, cookies, attribution, and storage providers.";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy policy | OpenLandingPage",
  description: DESCRIPTION,
  openGraph: {
    title: "Privacy policy | OpenLandingPage",
    description: DESCRIPTION,
    type: "website",
    siteName: "OpenLandingPage",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="community-legal-page">
      <div className="page-container community-legal-container">
        <nav aria-label="Breadcrumb" className="community-legal-nav">
          <Link href="/" className="community-credit-link">
            ← Back to gallery
          </Link>
        </nav>

        <header className="community-legal-header">
          <h1 className="community-legal-title">Privacy policy</h1>
          <p className="community-legal-lead">
            Browsing live templates, copying AI rebuild prompts, and calling our public MCP server
            require no account. Downloading template files uses free Google or GitHub sign-in, and
            this policy explains what we collect, store, and share.
          </p>
          <p className="community-snapshot-meta">Last updated: December 25, 2026</p>
        </header>

        <section className="community-legal-section" aria-labelledby="privacy-oauth-account-heading">
          <h2 id="privacy-oauth-account-heading">1. OAuth account and identity data</h2>
          <ul>
            <li>
              <strong>Google OAuth:</strong> Requests <code>openid email profile</code> scopes,
              ignores your email address if <code>email_verified</code> is false, and only stores
              avatar URLs served from <code>googleusercontent.com</code>.
            </li>
            <li>
              <strong>GitHub OAuth:</strong> Requests <code>read:user user:email</code> scopes,
              prefers your primary verified email from GitHub, and only stores avatar URLs served
              from <code>avatars.githubusercontent.com</code>.
            </li>
            <li>
              <strong>Stored account fields:</strong> Display <code>name</code>, verified{" "}
              <code>email</code> (normalized to lowercase for cross-provider account linking, or{" "}
              <code>null</code> if private or unverified), restricted <code>avatar_url</code>, OAuth{" "}
              <code>provider</code> (<code>google</code> or <code>github</code>), and{" "}
              <code>provider_user_id</code>.
            </li>
          </ul>
        </section>

        <section className="community-legal-section" aria-labelledby="privacy-downloads-heading">
          <h2 id="privacy-downloads-heading">2. Download history and attribution</h2>
          <ul>
            <li>
              <strong>Download events (<code>download_events</code>):</strong> Each authenticated
              file download records the <code>template_slug</code>, download <code>kind</code> (
              <code>html</code>, <code>wp-theme</code>, <code>elementor</code>, <code>shopify</code>
              , or <code>community</code>), and timestamp.
            </li>
            <li>
              <strong>Campaign &amp; referral attribution:</strong> Alongside download events we
              record available attribution parameters: <code>utm_source</code>,{" "}
              <code>utm_medium</code>, <code>utm_campaign</code>, <code>utm_content</code>,{" "}
              <code>utm_term</code>, <code>meta_campaign_id</code>, <code>fbclid</code>,{" "}
              <code>landing_path</code>, and <code>ai_source</code>.
            </li>
            <li>
              <strong>First-touch &amp; last-touch user columns:</strong> On the <code>users</code>{" "}
              table we persist atomic first-touch (<code>first_utm_*</code>,{" "}
              <code>first_meta_campaign_id</code>, <code>first_fbclid</code>,{" "}
              <code>first_landing_path</code>, <code>first_ai_source</code>) and last-touch (
              <code>last_utm_*</code>, <code>last_meta_campaign_id</code>,{" "}
              <code>last_fbclid</code>, <code>last_landing_path</code>, <code>last_ai_source</code>)
              attribution columns together with <code>created_at</code> and{" "}
              <code>last_seen_at</code>.
            </li>
          </ul>
        </section>

        <section className="community-legal-section" aria-labelledby="privacy-roas-heading">
          <h2 id="privacy-roas-heading">3. Optional marketing attribution forwarding</h2>
          <p>
            When configured via <code>ROAS_INGEST_URL</code> and <code>ROAS_INGEST_KEY</code>, we
            perform best-effort background forwarding (with a 2-second timeout) of your normalized{" "}
            <code>email</code>, download timestamp, <code>template_slug</code>, and UTM / campaign
            attribution (<code>utm_*</code>, <code>meta_campaign_id</code>, <code>fbclid</code>,{" "}
            <code>landing_path</code>) to our internal <code>whop-roas-tracker</code> service to
            measure campaign performance. Forwarding is skipped when unconfigured or when no verified
            email address is present on the account.
          </p>
        </section>

        <section className="community-legal-section" aria-labelledby="privacy-cookies-heading">
          <h2 id="privacy-cookies-heading">4. Cookies and browser storage</h2>
          <ul>
            <li>
              <strong><code>olp_session</code>:</strong> HttpOnly, <code>SameSite=Lax</code>,{" "}
              <code>Secure</code> (on HTTPS), HMAC-SHA256 signed, 30-day session cookie scoped to{" "}
              <code>/</code> for authenticated template downloads.
            </li>
            <li>
              <strong><code>olp_oauth_state</code>:</strong> HttpOnly, <code>SameSite=Lax</code>,{" "}
              <code>Secure</code> (on HTTPS), 10-minute CSRF/state cookie scoped to{" "}
              <code>/api/auth</code>, cleared automatically after the OAuth callback completes.
            </li>
            <li>
              <strong><code>olp_utm</code>:</strong> First-party, <code>SameSite=Lax</code>,{" "}
              <code>Secure</code> (on HTTPS), 30-day attribution cookie capped at 2 KB storing
              compact first-touch and last-touch UTM, Meta campaign, <code>fbclid</code>, landing
              path, and AI referral values.
            </li>
            <li>
              <strong><code>olp_vid</code>:</strong> HttpOnly, <code>SameSite=Lax</code>,{" "}
              <code>Secure</code>, 2-year random ID set when you vote, so your anonymous votes can
              be shown and changed later.
            </li>
            <li>
              <strong><code>olp_signed_in</code> and <code>olp_voted</code>:</strong> First-party,{" "}
              <code>SameSite=Lax</code>, <code>Secure</code> (on HTTPS), 30-day cookies readable by
              the page. They hold only <code>1</code> and tell it whether to load your session or
              votes.
            </li>
            <li>
              <strong>Browser storage:</strong> <code>olp:ai-source</code> in{" "}
              <code>localStorage</code> / <code>sessionStorage</code> (7-day AI referral
              classification), <code>olp:template-bar:dismissed</code> in{" "}
              <code>localStorage</code> (live-demo info bar dismissal),{" "}
              <code>olp:hire-popup-dismissed</code> in <code>sessionStorage</code> (popup
              dismissal), <code>olp-votes-v1</code> in <code>localStorage</code> (your votes), and{" "}
              <code>olp-fresh-votes</code> and <code>olp-fresh-downloads</code> in{" "}
              <code>localStorage</code> (only the time of your last vote or download, so your next
              visit loads up-to-date counts). Some live template demos also keep their own demo data
              in your browser.
            </li>
            <li>
              <strong>Visitor analytics:</strong> Every page except the live template demos and the
              general &ldquo;page not found&rdquo; page uses Cloudflare Web Analytics. It sets no
              cookies and stores nothing in your browser. For each page view, your browser sends
              Cloudflare the page address and the page you came from (both without search text or
              campaign tags), when and how you opened the page, a random ID for that page view, page
              speed and memory figures, and your browser and operating system versions. The speed
              figures name the page element or image that was measured and the type of interaction,
              such as a click or key press. Cloudflare also receives your IP address with the
              request. It says it discards the address at its nearest data center and does not store
              it in its core databases or logs.
            </li>
            <li>
              <strong>Rate limits:</strong> Rate limits in Redis use daily rotating keyed IP hashes,
              or your account ID for signed-in HTML downloads, and never store raw IP addresses.
            </li>
          </ul>
        </section>

        <section className="community-legal-section" aria-labelledby="privacy-providers-heading">
          <h2 id="privacy-providers-heading">5. Storage and infrastructure providers</h2>
          <ul>
            <li>
              <strong>Neon Serverless Postgres:</strong> Stores <code>users</code>,{" "}
              <code>user_identities</code>, and <code>download_events</code>.
            </li>
            <li>
              <strong>Cloudflare:</strong> Hosts this website and its API, delivers its pages and
              files, and provides cookieless visitor analytics (Cloudflare Web Analytics) and the
              Turnstile spam check on the community submission form. HTML downloads are kept in a
              private Cloudflare R2 storage bucket and sent to you after authentication checks.
            </li>
            <li>
              <strong>Upstash Redis:</strong> Stores rate-limit windows, community votes, and
              PII-free aggregate download and event counters.
            </li>
            <li>
              <strong>FormSubmit:</strong> Delivers optional footer template request and private
              commission inquiries submitted directly by you.
            </li>
          </ul>
        </section>

        <section className="community-legal-section" aria-labelledby="privacy-retention-heading">
          <h2 id="privacy-retention-heading">6. Retention, correction, and deletion requests</h2>
          <p>
            OAuth accounts (<code>users</code> and <code>user_identities</code>) and{" "}
            <code>download_events</code> are retained while your account remains active until you
            request deletion. <code>olp_session</code> and <code>olp_utm</code> expire after 30 days
            (signing out clears <code>olp_session</code> immediately). Rate-limit IP hashes rotate
            daily.
          </p>
          <p>
            To request access, correction, or permanent deletion of your account and download
            history, email{" "}
            <a href="mailto:famianas.dev@gmail.com" className="community-credit-link">
              famianas.dev@gmail.com
            </a>{" "}
            from your account email (or include your Google or GitHub username if your email is
            private). Permanent deletion cascades across <code>users</code>,{" "}
            <code>user_identities</code>, and <code>download_events</code>.
          </p>
          <p>
            For community gallery submissions (which do not require an account), see the{" "}
            <Link href="/community-privacy" className="community-credit-link">
              Community privacy notice
            </Link>
            . See also our{" "}
            <Link href="/terms" className="community-credit-link">
              Terms of use
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
