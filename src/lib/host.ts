/** The site can run on Vercel or on Cloudflare Workers. These helpers hide the differences. */

const onCloudflare = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";

/**
 * True only on the live site, never on test copies: it decides whether search engines are told about changes.
 * Vercel says so itself. On Cloudflare, set LIVE_SITE=1 on the Worker when the domain is switched to it.
 */
export const isLiveSite = () => process.env.VERCEL_ENV === "production" || (onCloudflare && process.env.LIVE_SITE === "1");

/** The visitor's IP address, or null. CF-Connecting-IP is only trusted on Cloudflare, because elsewhere a visitor could fake it. */
export function visitorIp(h: Headers): string | null {
  if (onCloudflare) return h.get("cf-connecting-ip");
  return (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip");
}
