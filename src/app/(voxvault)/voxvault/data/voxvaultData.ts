export const TICKER_ITEMS = [
  ".TXT / .ENV / .MD IMPORT",
  "FLAG_SECURE SCREEN SHIELD",
  "ZERO INTERNET PERMISSION",
  "SIMULTANEOUS FACE + HAND + VOICE",
  "AES-256-GCM + AAD ENVELOPE",
  "BIP-39 12-WORD RECOVERY",
  "ZERO PLAINTEXT METADATA",
] as const;

export const GATE_NODES = [
  {
    title: "01 · Face + Lip Liveness",
    sub: "YuNet + SFace ONNX",
  },
  {
    title: "02 · Hand Gesture Lock",
    sub: "MediaPipe Offline",
  },
  {
    title: "03 · Live Voice Match",
    sub: "Parakeet 110M · Auto-Verify",
  },
] as const;

export const SCORE_ROWS = [
  { label: "Face → SFace Cosine", value: "0.94", width: "94%" },
  { label: "Gesture → Peace Lock", value: "0.98", width: "98%" },
  { label: "Voice → 4/4 Words", value: "0.91", width: "91%" },
] as const;

export const IMPORT_FORMATS = [
  { file: "passwords.txt", meta: "14 parsed · 0 duplicates" },
  { file: ".env.production", meta: "9 Dev Secrets · 1 skipped" },
  { file: "vault.md", meta: "18 entries · masked preview" },
] as const;

export const CIPHER_JSON = `{
  "alg": "AES-256-GCM",
  "iv": "9f2a4c88e1d0b731c41b",
  "aad": "voxvault:item:v1:8a3f",
  "plaintextColumns": 0
}`;

export const PLAIN_SAMPLE = `# Decrypted in volatile RAM only — wiped on lock
Facebook=MyStrongPass#2
STRIPE_SECRET_KEY=sk_live_94af2c8d10
DB_URL=postgres://vault@127.0.0.1:5432/prod`;

export const AUDIT_CHECKS = [
  {
    title: "android.permission.INTERNET",
    sub: 'Stripped from final merged manifest via tools:node="remove"',
    finalLabel: "STRIPPED",
  },
  {
    title: "ACCESS_NETWORK_STATE",
    sub: "Zero telemetry, zero analytics, zero socket listeners",
    finalLabel: "STRIPPED",
  },
  {
    title: "Cloud Backup & D2D Transfer",
    sub: 'allowBackup="false" & Android 12+ extraction rules blocked',
    finalLabel: "BLOCKED",
  },
  {
    title: "Window FLAG_SECURE",
    sub: "Blocks screenshots, screen recorders, and Recents thumbnails",
    finalLabel: "ACTIVE",
  },
  {
    title: "SQLite Envelope Metadata",
    sub: "All titles, logins, and secrets sealed in AES-256-GCM + AAD",
    finalLabel: "ZERO LEAK",
  },
  {
    title: "Offline BIP-39 & RAM Wipe",
    sub: "310k PBKDF2-SHA256 slots · DEK zeroized instantly on lock",
    finalLabel: "VERIFIED",
  },
] as const;

export const TIMELINE_STEPS = [
  {
    num: "STEP 01",
    pill: "100% LOCAL",
    label: "ENROLL OFFLINE",
    title: "Enroll Offline",
    desc: "Capture your face, voiceprint, PIN, and 12-word recovery phrase strictly on your device.",
  },
  {
    num: "STEP 02",
    pill: "SAF PICKER",
    label: "IMPORT FILES",
    title: "Import Files",
    desc: "Bring in .txt, .env, or .md password lists with masked preview and automatic sorting.",
  },
  {
    num: "STEP 03",
    pill: "3-IN-1 GATE",
    label: "UNLOCK LIVE",
    title: "Unlock Live",
    desc: "Hold your gesture, look at the camera, and speak 4 challenge words—unlocks automatically.",
  },
  {
    num: "STEP 04",
    pill: "FLAG_SECURE",
    label: "ZERO TRACE",
    title: "Zero Trace",
    desc: "Instant encryption-key wipe in RAM on lock, blocked screenshots, and auto-cleared clipboard.",
  },
] as const;

export const PASSWORD_ALPHABET =
  "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*";

export function generatePassword(length = 18): { password: string; bits: string } {
  const arr = new Uint32Array(length);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < length; i++) arr[i] = Math.floor(Math.random() * 0xffffffff);
  }
  const password = Array.from(arr, (n) => PASSWORD_ALPHABET[n % PASSWORD_ALPHABET.length]).join("");
  const bits = (length * Math.log2(PASSWORD_ALPHABET.length)).toFixed(1);
  return { password, bits };
}
