import { createSign } from "node:crypto";
import { after } from "next/server";
import { isLiveSite } from "@/lib/host";

const SITE = "https://myjobsconnect.co";
type Key = { client_email: string; private_key: string };

function readKey(): Key | null {
  let raw = process.env.GOOGLE_INDEXING_KEY?.trim();
  if (!raw) return null;
  // Accept the JSON file as pasted, wrapped in quotes, or base64-encoded.
  if (/^['"]/.test(raw) && raw.endsWith(raw[0])) raw = raw.slice(1, -1);
  if (!raw.includes("{")) { try { raw = Buffer.from(raw, "base64").toString("utf8"); } catch {} }
  // Pull out the two fields we need directly, so line breaks added while pasting don't matter.
  const email = raw.match(/"?client_email"?\s*:\s*"([^"\s]+@[^"\s]+)"/)?.[1];
  const pem = raw.match(/-----BEGIN PRIVATE KEY-----[\s\S]+?-----END PRIVATE KEY-----/)?.[0];
  if (!email || !pem) {
    console.error(`GOOGLE_INDEXING_KEY is missing ${!email ? "client_email" : ""}${!email && !pem ? " and " : ""}${!pem ? "the private key" : ""}`);
    return null;
  }
  const body = pem.replace(/\\n/g, "\n").replace(/-----(BEGIN|END) PRIVATE KEY-----/g, "").replace(/[^A-Za-z0-9+/=]/g, "");
  const lines = body.match(/.{1,64}/g) ?? [];
  return { client_email: email, private_key: `-----BEGIN PRIVATE KEY-----\n${lines.join("\n")}\n-----END PRIVATE KEY-----\n` };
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

/** Asks Google when it last received each job page from us. Read-only, and doesn't use up the daily sending limit. */
export async function googleReceived(jobIds: string[]): Promise<{ received: Record<string, string | null>; error?: string }> {
  const key = readKey();
  if (!key) return { received: {}, error: "GOOGLE_INDEXING_KEY isn't set in Vercel." };
  let token: string;
  try { token = await accessToken(key); } catch (e) { return { received: {}, error: e instanceof Error ? e.message : String(e) }; }
  const received: Record<string, string | null> = {};
  const errors = await Promise.all(jobIds.map(async (id) => {
    const page = encodeURIComponent(`${SITE}/jobs/${id}`);
    const res = await fetch(`https://indexing.googleapis.com/v3/urlNotifications/metadata?url=${page}`, {
      headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(8000),
    }).catch((e) => String(e));
    if (typeof res === "string") return res;
    // 404 means Google has no record of us sending this page.
    if (res.status === 404) { received[id] = null; return; }
    const body = await res.json().catch(() => ({}));
    if (!res.ok) return `${res.status}: ${body?.error?.message ?? ""}`;
    received[id] = body?.latestUpdate?.notifyTime ?? null;
  }));
  return { received, error: errors.find(Boolean) };
}

/** Fire-and-forget after the response, on the live site only. */
export function announceJobToGoogle(id: string, type: "URL_UPDATED" | "URL_DELETED" = "URL_UPDATED") {
  if (!isLiveSite() || !process.env.GOOGLE_INDEXING_KEY) return;
  after(() => sendToGoogle([id], type).then(() => {}));
}
