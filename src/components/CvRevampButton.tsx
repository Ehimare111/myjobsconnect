"use client";
import { logCvOffer, type CvOfferPlace } from "@/lib/cvOffer";

/** The CV revamp offer's WhatsApp button: counts each tap, then opens WhatsApp as usual. */
export default function CvRevampButton({ href, place, children }: { href: string; place: CvOfferPlace; children: React.ReactNode }) {
  return <a className="btn wa small" href={href} target="_blank" rel="noopener" onClick={() => logCvOffer("tap", place)}>{children}</a>;
}
