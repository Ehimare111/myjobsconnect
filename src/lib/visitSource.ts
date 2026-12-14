/**
 * Where a visitor came from, saved in their browser so an Apply click or CV application can be
 * credited to it later. A visit from a search engine, social site or ad link (utm_source) replaces
 * the saved source; a direct visit keeps the last one, so someone who found a job on Google and
 * comes back by typing the address is still counted as Google.
 */
const KEY = "mjc-source";
const SEEN = "mjc-source-checked";

/** Turns a referrer hostname or utm_source into a short, steady name: google, x, facebook, ... */
export function sourceName(raw: string): string {
  const s = raw.trim().toLowerCase().replace(/^www\./, "").slice(0, 60);
  if (!s) return "";
  if (s === "mail.google.com" || s === "com.google.android.gm" || /(^|\.)(mail\.yahoo|outlook\.live|outlook\.office)\./.test(s) || s === "email") return "email";
  if (s === "gemini.google.com") return "gemini";
  if (/^(google|com\.google\.android\.googlequicksearchbox)$/.test(s) || /(^|\.)google\.[a-z.]+$/.test(s)) return "google";
  if (/^(x|twitter|t\.co|x\.com|twitter\.com|mobile\.twitter\.com|com\.twitter\.android)$/.test(s)) return "x";
  if (/^(fb|facebook|ig_fb)$/.test(s) || /(^|\.)facebook\.com$/.test(s) || s === "fb.me" || s === "com.facebook.katana") return "facebook";
  if (/^(ig|instagram)$/.test(s) || /(^|\.)instagram\.com$/.test(s)) return "instagram";
  if (s === "linkedin" || /(^|\.)linkedin\.com$/.test(s) || s === "lnkd.in" || s === "com.linkedin.android") return "linkedin";
  if (s === "whatsapp" || /(^|\.)whatsapp\.com$/.test(s) || s === "wa.me") return "whatsapp";
  if (s === "tiktok" || /(^|\.)tiktok\.com$/.test(s)) return "tiktok";
  if (s === "bing" || /(^|\.)bing\.com$/.test(s)) return "bing";
  if (s === "chatgpt" || s === "chatgpt.com" || s === "chat.openai.com") return "chatgpt";
  return s.replace(/[^a-z0-9._-]/g, "").slice(0, 40);
}

/** Call once per page load: records the source if this visit started somewhere new. */
export function rememberSource() {
  try {
    if (sessionStorage.getItem(SEEN)) return;
    sessionStorage.setItem(SEEN, "1");
    const utm = new URLSearchParams(location.search).get("utm_source") || "";
    let ref = "";
    try { const h = new URL(document.referrer).hostname; if (h && h !== location.hostname && !h.endsWith("myjobsconnect.co")) ref = h; } catch {}
    // Android apps send android-app://com.example as the referrer.
    if (!ref && document.referrer.startsWith("android-app://")) ref = document.referrer.slice(14).split("/")[0];
    const found = sourceName(utm || ref);
    if (found) localStorage.setItem(KEY, found);
    else if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, "direct");
  } catch {}
}

/** The visitor's saved source, or "" if none could be read. */
export function visitSource(): string {
  try { return localStorage.getItem(KEY) || ""; } catch { return ""; }
}

/** Server side: keep only a short, safe source name. */
export function cleanSource(v: unknown): string | null {
  const s = String(v ?? "").trim().toLowerCase();
  return /^[a-z0-9._-]{1,40}$/.test(s) ? s : null;
}
