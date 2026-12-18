import { SESSION_COOKIE_NAME, signSessionToken } from "../../src/lib/auth/session";

const TEST_SECRET =
  process.env.AUTH_SESSION_SECRET ??
  "playwright-local-test-secret-32-bytes-min";

export async function createSessionCookie() {
  const token = await signSessionToken(
    {
      id: "google:e2e-user",
      provider: "google",
      name: "E2E Tester",
      email: "e2e@example.com",
      avatarUrl: null,
    },
    TEST_SECRET,
  );
  return {
    name: SESSION_COOKIE_NAME,
    value: token,
    domain: "localhost",
    path: "/",
    httpOnly: true,
    sameSite: "Lax" as const,
  };
}
