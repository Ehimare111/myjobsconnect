"use client";
import { createClient } from "@/lib/supabase/browser";
import { visitSource } from "@/lib/visitSource";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|lighthouse|pingdom/i;

/**
 * Where a WhatsApp Channel invite appears, as shown in the admin page. Stored in cv_offer_events with a
 * "channel-" prefix; rows without it are taps on the old CV revamp offers.
 */
export type ChannelPlace =
  | "channel-apply" | "channel-application" | "channel-download" // popups
  | "channel-banner" | "channel-gate"
  | "channel-home" | "channel-job-page" | "channel-apply-form" | "channel-applied" | "channel-past-questions" | "channel-download-card";

/**
 * Records that a WhatsApp Channel invite was seen ("shown") or its button tapped ("tap"),
 * skipping bots and the owner's own browser. Never throws and never delays the tap.
 */
export function logCvOffer(kind: "shown" | "tap", place: ChannelPlace) {
  try {
    if (localStorage.getItem("mjc-no-track") || navigator.webdriver || BOT.test(navigator.userAgent)) return;
    createClient().rpc("log_cv_offer", { p_kind: kind, p_place: place, p_source: visitSource() || null })
      .then(({ error }) => { if (error) console.error("log_cv_offer:", error.message); });
  } catch {}
}
