"use client";
import { logCvOffer, type DataPlace } from "@/lib/cvOffer";
import { DATA_FROM, DATAJARA_URL, dataJaraLink } from "@/lib/dataJara";

/** What the card says in each place, so the advert fits what the visitor is doing there. */
const COPY = {
  "data-apply-form": {
    title: "Don't run out of data before you hit send",
    text: `Top up in minutes on DataJara. 1GB from ${DATA_FROM}, and this form stays open while you buy.`,
  },
  "data-applied": {
    title: "Keep your data on for the next application",
    text: `Get MTN, Airtel, Glo or 9mobile data on DataJara. 1GB from ${DATA_FROM}.`,
  },
  "data-download-card": {
    title: "Need data for more past questions?",
    text: `Buy cheap data for any network on DataJara. 1GB from ${DATA_FROM}.`,
  },
} satisfies Partial<Record<DataPlace, { title: string; text: string }>>;

/** A small DataJara advert inside a page, with a button that counts taps. Opens in a new tab, so nothing typed is lost. */
export default function DataJaraCard({ place }: { place: keyof typeof COPY }) {
  if (!DATAJARA_URL) return null;
  const c = COPY[place];
  return (
    <div className="chc chc-compact djc">
      <div>
        <strong>{c.title}</strong>
        <p>{c.text}</p>
        <p className="chc-free">No account needed.</p>
      </div>
      <a className="btn dj-btn small" href={dataJaraLink(place)} target="_blank" rel="noopener" onClick={() => logCvOffer("tap", place)}>Buy cheap data</a>
    </div>
  );
}
