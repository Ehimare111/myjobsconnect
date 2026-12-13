/**
 * Campaign tags (UTM parameters) for links to the site.
 *
 * WhatsApp, Telegram, Instagram and most in-app browsers don't pass on where a visitor came from,
 * so those visits show up as "direct" in analytics. A link carrying utm_source tells
 * Google Analytics (and Vercel Web Analytics, on plans with UTM reports) where it was shared.
 */
export type Utm = { source: string; medium: string; campaign: string; content?: string };

/** Adds campaign tags to a link, keeping anything already in it. Links that can't be parsed come back unchanged. */
export function withUtm(url: string, { source, medium, campaign, content }: Utm): string {
  try {
    const u = new URL(url);
    u.searchParams.set("utm_source", source);
    u.searchParams.set("utm_medium", medium);
    u.searchParams.set("utm_campaign", campaign);
    if (content) u.searchParams.set("utm_content", content);
    else u.searchParams.delete("utm_content");
    return u.toString();
  } catch {
    return url;
  }
}

/** Places the owner posts links by hand, for the admin link tagger. */
export const MANUAL_PLACES: { label: string; source: string; medium: string }[] = [
  { label: "WhatsApp status", source: "whatsapp", medium: "status" },
  { label: "WhatsApp group", source: "whatsapp", medium: "group" },
  { label: "WhatsApp channel", source: "whatsapp", medium: "channel" },
  { label: "WhatsApp chat (one person)", source: "whatsapp", medium: "chat" },
  { label: "Facebook group", source: "facebook", medium: "group" },
  { label: "Facebook page post", source: "facebook", medium: "page" },
  { label: "X (Twitter)", source: "x", medium: "social" },
  { label: "Telegram", source: "telegram", medium: "social" },
  { label: "Instagram bio or story", source: "instagram", medium: "social" },
  { label: "LinkedIn", source: "linkedin", medium: "social" },
  { label: "TikTok", source: "tiktok", medium: "social" },
  { label: "Email", source: "email", medium: "email" },
  { label: "SMS", source: "sms", medium: "sms" },
];
