import { createClient } from "@/lib/supabase/browser";
import { visitSource } from "@/lib/visitSource";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|lighthouse|pingdom/i;

/**
 * Where a WhatsApp Channel invite appears, as shown in the admin page. Stored in cv_offer_events with a
 * "channel-" prefix; rows with no prefix are taps on the old CV revamp offers.
 */
export type ChannelPlace =
  | "channel-apply" | "channel-application" | "channel-download" // popups
  | "channel-banner" | "channel-gate"
  | "channel-home" | "channel-job-page" | "channel-apply-form" | "channel-applied" | "channel-past-questions" | "channel-download-card";

/** Where a DataJara (our sister site) advert appears. Stored in cv_offer_events too, with a "data-" prefix. */
export type DataPlace = "data-apply" | "data-application" | "data-download" | "data-gate" | "data-banner";

/**
 * Buttons and links on the CV and portfolio page (/cv-writing), with the names shown in Admin > Analytics.
 * Each is marked with data-cv-button in the page, and stored in cv_offer_events with a "cvpage-" prefix.
 */
export const CV_PAGE_BUTTONS = {
  "top-cv": "Top of page: Revamp my CV",
  "top-portfolio": "Top of page: Build my portfolio",
  "price-cv": "Prices: Revamp my CV",
  "price-portfolio": "Prices: Build my portfolio",
  "price-both": "Prices: Order both on WhatsApp",
  "price-ask": "Prices: Ask us for a price",
  "end-cv": "Bottom of page: Revamp my CV",
  "end-portfolio": "Bottom of page: Build my portfolio",
  "end-call": "Bottom of page: Phone number",
  "end-email": "Bottom of page: Email address",
} as const;
export type CvPageButton = keyof typeof CV_PAGE_BUTTONS;

/** "cvpage-visit" is counted once per browser session, "cvpage-view" every time the page opens. */
export type CvPagePlace = "cvpage-visit" | "cvpage-view" | `cvpage-${CvPageButton}`;

/**
 * Records that a WhatsApp Channel invite, a DataJara advert or a part of the CV page was seen ("shown") or tapped ("tap"),
 * skipping bots and the owner's own browser. Never throws and never delays the tap.
 */
export function logCvOffer(kind: "shown" | "tap", place: ChannelPlace | DataPlace | CvPagePlace) {
  try {
    if (localStorage.getItem("mjc-no-track") || navigator.webdriver || BOT.test(navigator.userAgent)) return;
    createClient().rpc("log_cv_offer", { p_kind: kind, p_place: place, p_source: visitSource() || null })
      .then(({ error }) => { if (error) console.error("log_cv_offer:", error.message); });
  } catch {}
}
