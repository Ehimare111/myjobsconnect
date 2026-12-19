"use client";
import { createClient } from "@/lib/supabase/browser";
import { visitSource } from "@/lib/visitSource";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|lighthouse|pingdom/i;

/** Where the offer appears, as shown in the admin page. */
export type CvOfferPlace = "apply-popup" | "job-page" | "apply-form" | "past-questions" | "apply-gate" | "home" | "download" | "banner";
/** Where the WhatsApp Channel popup appears. Stored in the same table, with a "channel-" prefix. */
export type ChannelPlace = "channel-apply" | "channel-application" | "channel-download";

/**
 * Records that the CV revamp offer or the WhatsApp Channel popup was seen ("shown") or its WhatsApp button tapped ("tap"),
 * skipping bots and the owner's own browser. Never throws and never delays the tap.
 */
export function logCvOffer(kind: "shown" | "tap", place: CvOfferPlace | ChannelPlace) {
  try {
    if (localStorage.getItem("mjc-no-track") || navigator.webdriver || BOT.test(navigator.userAgent)) return;
    createClient().rpc("log_cv_offer", { p_kind: kind, p_place: place, p_source: visitSource() || null })
      .then(({ error }) => { if (error) console.error("log_cv_offer:", error.message); });
  } catch {}
}
