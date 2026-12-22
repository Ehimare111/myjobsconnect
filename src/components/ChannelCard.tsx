"use client";
import { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";
import { logCvOffer, type ChannelPlace } from "@/lib/cvOffer";

/** What the card says in each place, so the invite fits what the visitor is doing there. */
const COPY = {
  "channel-home": {
    title: "Good jobs fill up fast. Hear about them first.",
    text: "Get new Nigerian jobs on WhatsApp as we post them, so you can apply before the crowd does.",
    button: "Get job alerts on WhatsApp",
  },
  "channel-job-page": {
    title: "Not the right job? The next one could be.",
    text: "Many employers shortlist from the first applications they get. Follow our WhatsApp Channel and see new jobs early enough to be one of them.",
    button: "Send me new jobs on WhatsApp",
  },
  "channel-apply-form": {
    title: "Don't stop at one application",
    text: "The more good jobs you see early, the better your chances. We share new openings on our WhatsApp Channel.",
    button: "Get more jobs on WhatsApp",
  },
  "channel-applied": {
    title: "One application sent. Line up the next one.",
    text: "Don't wait on one employer. Follow our WhatsApp Channel and keep applying while the jobs are still fresh.",
    button: "Send me the next jobs",
  },
  "channel-past-questions": {
    title: "Preparing for the test? Don't miss the job.",
    text: "Practice only pays off if you hear about the recruitment in time. Get new openings, past questions and interview tips on our WhatsApp Channel.",
    button: "Get recruitment updates",
  },
  "channel-download-card": {
    title: "You have the PDF. Now catch the recruitment.",
    text: "Get new openings, past questions and interview tips on our WhatsApp Channel, so you hear before applications close.",
    button: "Get recruitment updates",
  },
} satisfies Partial<Record<ChannelPlace, { title: string; text: string; button: string }>>;

/** A card inviting job seekers to follow our WhatsApp Channel, with a button that counts taps. */
export default function ChannelCard({ place, compact = false }: { place: keyof typeof COPY; compact?: boolean }) {
  if (!WHATSAPP_CHANNEL) return null;
  const c = COPY[place];
  return (
    <div className={compact ? "chc chc-compact" : "chc"}>
      <div>
        <strong>{c.title}</strong>
        <p>{c.text}</p>
        <p className="chc-free">Free to follow. No group chat, and other followers can&apos;t see your number.</p>
      </div>
      <a className="btn wa small" href={WHATSAPP_CHANNEL} target="_blank" rel="noopener" onClick={() => logCvOffer("tap", place)}>{c.button}</a>
    </div>
  );
}
