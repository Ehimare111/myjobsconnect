"use client";
import { useEffect } from "react";
import { logCvOffer, type DataPlace } from "@/lib/cvOffer";
import { DATA_FROM, DATA_PRICES, DATAJARA_URL, dataJaraLink } from "@/lib/dataJara";

/** The headline and first line of the card in each popup, so the advert fits what the visitor just did. */
const CARD = {
  "data-apply": {
    title: "Don't let your data finish halfway through an application",
    text: "Top up in minutes on DataJara, our sister site, then come back and apply.",
  },
  "data-application": {
    title: "Application sent. Stay online for the reply.",
    text: "Employers reply by email, call and WhatsApp. Keep your data on with DataJara, our sister site.",
  },
  "data-download": {
    title: "Downloads finish data fast. Top up for cheap.",
    text: "Get data in minutes on DataJara, our sister site, and keep practising.",
  },
} satisfies Partial<Record<DataPlace, { title: string; text: string }>>;

/** The one-line adverts. */
const LINE = {
  "data-gate": { lead: "Data running low?", text: `Get 1GB from ${DATA_FROM} on DataJara, our sister site.` },
  "data-banner": { lead: "Need cheap data?", text: `1GB from ${DATA_FROM} on DataJara, our sister site.` },
} satisfies Partial<Record<DataPlace, { lead: string; text: string }>>;

function useSeen(place: DataPlace) {
  useEffect(() => { if (DATAJARA_URL) logCvOffer("shown", place); }, [place]);
}

/**
 * Card with prices, for the popups that appear after a form is sent. Opens in a new tab, so the popup stays put.
 * Its blue top strip stays in view at the bottom of the popup until the visitor scrolls down to the card,
 * because on phones the card starts below the screen. It must sit directly inside the scrolling popup box.
 */
export function DataJaraCard({ place }: { place: keyof typeof CARD }) {
  useSeen(place);
  if (!DATAJARA_URL) return null;
  const c = CARD[place];
  const link = { href: dataJaraLink(place), target: "_blank", rel: "noopener", onClick: () => logCvOffer("tap", place) };
  return (
    <>
    <a className="dj-top" {...link}><span><strong>Cheap data:</strong> 1GB from {DATA_FROM}</span> <b>Buy data →</b></a>
    <section className="dj" aria-label="Buy cheap data on DataJara">
      <strong className="dj-h">{c.title}</strong>
      <p>{c.text}</p>
      <ul className="dj-prices" aria-label="Price of 1GB for 7 days">
        {DATA_PRICES.map((p) => <li key={p.network}><span>{p.network} 1GB</span><b>{p.price}</b></li>)}
      </ul>
      <a className="btn dj-btn" {...link}>Buy cheap data now</a>
      <p className="dj-small">Prices are for 1GB lasting 7 days. 9mobile data is also available. No account needed, and a full refund if your data can&apos;t be delivered.</p>
    </section>
    </>
  );
}

/** One-line link, for the apply details form and the bar at the bottom of the screen. */
export function DataJaraLine({ place }: { place: keyof typeof LINE }) {
  useSeen(place);
  if (!DATAJARA_URL) return null;
  const c = LINE[place];
  return (
    <a className={`dj-line ${place}`} href={dataJaraLink(place)} target="_blank" rel="noopener" onClick={() => logCvOffer("tap", place)}>
      <span><strong>{c.lead}</strong> {c.text}</span> <b>Buy data →</b>
    </a>
  );
}
