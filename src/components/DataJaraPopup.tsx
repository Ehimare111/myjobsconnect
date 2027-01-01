"use client";
import { useEffect } from "react";
import { logCvOffer, type DataPlace } from "@/lib/cvOffer";
import { DATA_PRICES, dataJaraLink } from "@/lib/dataJara";

/** What the popup says after each form, so the advert fits what the visitor just did. */
const COPY = {
  "data-apply": {
    badge: "Almost there…",
    title: "Don't let your data finish halfway through an application",
    text: "Top up in minutes on DataJara, then come back and apply.",
  },
  "data-application": {
    badge: "✅ Application sent",
    title: "Stay online for the employer's reply",
    text: "Employers reply by email, call and WhatsApp. Keep your data on with DataJara.",
  },
  "data-download": {
    badge: "✅ Download started",
    title: "Downloads finish data fast. Top up for cheap.",
    text: "Get data in minutes on DataJara, and keep practising.",
  },
} satisfies Partial<Record<DataPlace, { badge: string; title: string; text: string }>>;

/**
 * Shown after every form a job seeker submits: an advert for DataJara, our sister site that sells mobile data.
 * Counts each time it's seen and each tap of the buy button (see Admin > Analytics). The button opens a new tab, so
 * the popup stays put. `onDone` runs when they close it. Callers skip the popup when DATAJARA_URL is empty.
 */
export default function DataJaraPopup({ place, onDone, doneLabel = "Continue" }: { place: keyof typeof COPY; onDone: () => void; doneLabel?: string }) {
  useEffect(() => { logCvOffer("shown", place); }, [place]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onDone(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onDone]);
  const c = COPY[place];

  return (
    <div className="gate-bg">
      <div className="gate dj" role="dialog" aria-modal="true" aria-labelledby="dj-h">
        <div className="dj-head">
          <span className="dj-badge">{c.badge}</span>
          <h2 id="dj-h">{c.title}</h2>
          <p>{c.text}</p>
        </div>
        <ul className="dj-prices" aria-label="Price of 1GB for 7 days">
          {DATA_PRICES.map((p) => <li key={p.network}><span>{p.network} 1GB</span><b>{p.price}</b></li>)}
        </ul>
        <div style={{ display: "grid", gap: 8 }}>
          <a className="btn dj-btn" href={dataJaraLink(place)} target="_blank" rel="noopener" autoFocus onClick={() => logCvOffer("tap", place)}>Buy cheap data now</a>
          <button type="button" className="btn ghost" onClick={onDone}>{doneLabel}</button>
        </div>
        <p className="dj-small">Prices are for 1GB lasting 7 days. 9mobile data is also available. No account needed, and a full refund if your data can&apos;t be delivered.</p>
      </div>
    </div>
  );
}
