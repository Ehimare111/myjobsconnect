"use client";
import { useState } from "react";
import { MANUAL_PLACES, withUtm } from "@/lib/utm";

/** Builds a tagged copy of any site link for a place the owner posts by hand. */
export default function LinkTagger({ site }: { site: string }) {
  const [url, setUrl] = useState(`${site}/`);
  const [place, setPlace] = useState(0);
  const [campaign, setCampaign] = useState("");
  const [copied, setCopied] = useState(false);
  const p = MANUAL_PLACES[place];
  const slug = campaign.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  const ok = /^https?:\/\//i.test(url.trim());
  const tagged = ok ? withUtm(url.trim(), { source: p.source, medium: p.medium, campaign: slug || "manual_post" }) : "";

  const copy = async () => {
    try { await navigator.clipboard.writeText(tagged); setCopied(true); setTimeout(() => setCopied(false), 3000); }
    catch { window.prompt("Copy this:", tagged); }
  };

  return (
    <section className="box" style={{ marginTop: 16 }}>
      <div className="grid2">
        <div className="fld full"><label htmlFor="tl-url">Link to share</label>
          <input id="tl-url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={`${site}/jobs/…`} />
        </div>
        <div className="fld"><label htmlFor="tl-place">Where you&apos;ll post it</label>
          <select id="tl-place" value={place} onChange={(e) => setPlace(Number(e.target.value))}>
            {MANUAL_PLACES.map((m, i) => <option key={m.label} value={i}>{m.label}</option>)}
          </select>
        </div>
        <div className="fld"><label htmlFor="tl-campaign">Campaign name (optional)</label>
          <input id="tl-campaign" value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="e.g. drivers lagos" />
        </div>
      </div>
      {tagged ? (
        <>
          <p style={{ wordBreak: "break-all" }}><code>{tagged}</code></p>
          <button type="button" className="btn blue small" onClick={copy}>{copied ? "Copied ✓" : "Copy tagged link"}</button>
        </>
      ) : <p className="err">Paste a full link starting with https://</p>}
    </section>
  );
}
