"use client";
import { useEffect } from "react";
import { logCvOffer } from "@/lib/cvOffer";
import { DATA_FROM, DATAJARA_URL, dataJaraLink } from "@/lib/dataJara";

/** One-line DataJara advert at the foot of the "Before you apply" form. */
export default function DataJaraLine() {
  useEffect(() => { if (DATAJARA_URL) logCvOffer("shown", "data-gate"); }, []);
  if (!DATAJARA_URL) return null;
  return (
    <a className="dj-line" href={dataJaraLink("data-gate")} target="_blank" rel="noopener" onClick={() => logCvOffer("tap", "data-gate")}>
      <span><strong>Data running low?</strong> Get 1GB from {DATA_FROM} on DataJara.</span> <b>Buy data →</b>
    </a>
  );
}
