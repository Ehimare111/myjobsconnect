"use client";
import { useEffect, useState } from "react";
import { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";
import { DataJaraCard } from "@/components/DataJaraAd";
import { logCvOffer } from "@/lib/cvOffer";

const DATA_AD = { "channel-apply": "data-apply", "channel-application": "data-application", "channel-download": "data-download" } as const;

/**
 * Shown after every form a job seeker submits: invites them to follow our WhatsApp Channel,
 * with an advert for DataJara, our sister site, underneath.
 * Counts each time it's seen and each tap of the join button (see the admin page).
 * `onDone` runs when they close it, whether or not they joined.
 */
export default function ChannelPopup({ place, onDone, doneLabel = "Continue" }: { place: keyof typeof DATA_AD; onDone: () => void; doneLabel?: string }) {
  const [joined, setJoined] = useState(false);
  useEffect(() => { if (WHATSAPP_CHANNEL) logCvOffer("shown", place); }, [place]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onDone(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onDone]);
  if (!WHATSAPP_CHANNEL) return null;

  return (
    <div className="gate-bg">
      <div className="gate ch-pop" role="dialog" aria-modal="true" aria-labelledby="ch-h">
        <span className="ch-badge">✅ Done! One last thing…</span>
        <h2 id="ch-h">Don&apos;t miss the next job. Good jobs fill up fast.</h2>
        <p className="co" style={{ margin: "6px 0 10px" }}>
          The best openings get flooded with CVs within days, and many employers shortlist from the first applications they get.
          The people who get interviews are usually the ones who <strong>applied first</strong>.
        </p>
        <p className="co" style={{ margin: "0 0 8px" }}>
          Join the <strong>myjobsconnect WhatsApp Channel</strong> and new jobs come straight to your phone the moment they&apos;re posted:
        </p>
        <ul className="ch-list">
          <li>🔔 <strong>Be first to apply</strong>: fresh jobs every day, before they fill up</li>
          <li>🏢 Graduate trainee, government, banking, NGO, oil &amp; gas and entry-level jobs across Nigeria</li>
          <li>📝 Recruitment test past questions and interview tips</li>
          <li>🔒 <strong>Free and private</strong>: no one sees your number, no group chat noise, leave anytime</li>
        </ul>
        <p className="ch-proof">Join other Nigerian job seekers who get their job alerts here first.</p>
        <div style={{ display: "grid", gap: 8 }}>
          {joined ? (
            <>
              <p className="ok" role="status" style={{ margin: 0 }}>Welcome aboard! Tap <strong>Follow</strong> in WhatsApp if you haven&apos;t yet, then turn on the 🔔 bell so you never miss a job.</p>
              <button type="button" className="btn blue" onClick={onDone} autoFocus>{doneLabel}</button>
            </>
          ) : (
            <>
              <a className="btn wa ch-join" href={WHATSAPP_CHANNEL} target="_blank" rel="noopener" autoFocus onClick={() => { setJoined(true); logCvOffer("tap", place); }}>
                Yes, send me new jobs on WhatsApp (free)
              </a>
              <button type="button" className="btn ghost" onClick={onDone}>No thanks, I&apos;ll check back myself</button>
            </>
          )}
        </div>
        <DataJaraCard place={DATA_AD[place]} />
      </div>
    </div>
  );
}
