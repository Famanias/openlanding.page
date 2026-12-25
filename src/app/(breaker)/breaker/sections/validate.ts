export type RepoHost = "github" | "gitlab" | "linear";

export interface ConnectPayload {
  host: RepoHost;
  email: string;
}

export interface ConnectValidation {
  ok: boolean;
  error?: string;
  ticketCode?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateConnect(payload: ConnectPayload): ConnectValidation {
  const email = payload.email.trim();
  if (!email) {
    return { ok: false, error: "Enter a work email." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "That doesn't look like an email address." };
  }
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = (hash * 31 + email.charCodeAt(i)) % 9000;
  }
  const suffix = String(1000 + hash).slice(0, 4);
  const hostCode = payload.host === "github" ? "GH" : payload.host === "gitlab" ? "GL" : "LN";
  return {
    ok: true,
    ticketCode: `BK-${hostCode}-${suffix}`,
  };
}
