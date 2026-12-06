import { createSign } from "node:crypto";
import { after } from "next/server";

const SITE = "https://myjobsconnect.co";
type Key = { client_email: string; private_key: string };

function readKey(): Key | null {
  const raw = process.env.GOOGLE_INDEXING_KEY;
  if (!raw) return null;
  try {
    const k = JSON.parse(raw);
    return k.client_email && k.private_key ? { client_email: k.client_email, private_key: String(k.private_key).replace(/\\n/g, "\n") } : null;
  } catch {
    console.error("GOOGLE_INDEXING_KEY is not valid JSON");
    return null;
  }
}

export const googleIndexingReady = () => readKey() !== null;

const b64 = (s: string | Buffer) => Buffer.from(s).toString("base64url");

let cached: { token: string; until: number } | null = null;
async function accessToken(key: Key): Promise<string> {
  if (cached && cached.until > Date.now() + 60_000) return cached.token;
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${b64(JSON.stringify({
    iss: key.client_email, scope: "https://www.googleapis.com/auth/indexing",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  }))}`;
  const sig = createSign("RSA-SHA256").update(unsigned).sign(key.private_key);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${b64(sig)}` }),
    signal: AbortSignal.timeout(8000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error(`token ${res.status}: ${data.error_description || data.error || ""}`);
  cached = { token: data.access_token, until: Date.now() + (data.expires_in ?? 3600) * 1000 };
  return cached.token;
}

/** Sends job page changes to Google's Indexing API. Returns how many Google accepted. */
export async function sendToGoogle(jobIds: string[], type: "URL_UPDATED" | "URL_DELETED" = "URL_UPDATED"): Promise<{ ok: number; error?: string }> {
  const key = readKey();
  if (!key) return { ok: 0, error: "GOOGLE_INDEXING_KEY isn't set in Vercel." };
  let token: string;
  try { token = await accessToken(key); } catch (e) { return { ok: 0, error: e instanceof Error ? e.message : String(e) }; }
  let ok = 0, error: string | undefined;
  for (const id of jobIds) {
    const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ url: `${SITE}/jobs/${id}`, type }),
      signal: AbortSignal.timeout(8000),
    }).catch((e) => { error = String(e); return null; });
    if (res?.ok) ok++;
    else if (res) {
      const body = await res.json().catch(() => ({}));
      error = `${res.status}: ${body?.error?.message ?? ""}`;
      if (res.status === 403 || res.status === 429) break; // not an owner / out of quota: stop
    }
  }
  if (error) console.error("Google Indexing API:", error);
  return { ok, error };
}

/** Fire-and-forget after the response, on the live site only. */
export function announceJobToGoogle(id: string, type: "URL_UPDATED" | "URL_DELETED" = "URL_UPDATED") {
  if (process.env.VERCEL_ENV !== "production" || !process.env.GOOGLE_INDEXING_KEY) return;
  after(() => sendToGoogle([id], type).then(() => {}));
}
