import { LANG_COOKIE } from "@/lib/i18n";

// Pages that are private, change something, or already have saved copies. Keep the saved ones in step with src/proxy.ts.
const NOT_SHARED = /^\/(?:login|post|dashboard|admin|auth|api|_next|blog|scholarships|past-questions|about|contact|cv-writing|employers|terms|privacy|jobs)(?:\/|$)|\./;
/** Marks in links from ads and apps. The browser reads them; the page itself doesn't change with them. */
const TRACKING = /^(?:utm_\w+|fbclid|gclid|gbraid|wbraid|msclkid|ttclid|igshid)$/;

/**
 * For a page that every signed-out visitor sees the same way: the request with everything personal taken out.
 * Null for anything else, which must be built for the visitor. Used on Cloudflare only.
 */
export function visitorPage(request: Request): Request | null {
  const url = new URL(request.url);
  if (request.method !== "GET" || NOT_SHARED.test(url.pathname) || url.hostname.startsWith("www.")) return null;
  const h = request.headers;
  if (h.has("next-action") || h.has("authorization")) return null;
  const cookies = h.get("cookie") ?? "";
  if (/(?:^|;\s*)sb-[^=;]+=/.test(cookies)) return null;
  const lang = cookies.match(new RegExp(`(?:^|;\\s*)${LANG_COOKIE}=([^;]*)`))?.[1];
  if (lang && lang !== "en") return null;
  url.searchParams.delete("_rsc");
  for (const k of [...url.searchParams.keys()]) if (TRACKING.test(k)) url.searchParams.delete(k);
  return new Request(url, { headers: { accept: "text/html", host: url.host, "user-agent": "Mozilla/5.0 (myjobsconnect shared page)" } });
}

/** Following a link inside the site asks for page data instead of a whole page. */
export const asksForData = (request: Request) => request.headers.has("rsc") || new URL(request.url).searchParams.has("_rsc");
