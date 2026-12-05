"use client";
import { useState, useSyncExternalStore } from "react";

const enc = encodeURIComponent;
const noop = () => () => {};

/** Share buttons for a job: the phone's own share sheet where available, plus direct links and copy. */
export default function ShareJob({ url, title, summary, short }: { url: string; title: string; summary?: string; short?: string }) {
  const [copied, setCopied] = useState("");
  // Only phones and some browsers have a built-in share sheet; false during server rendering.
  const canShare = useSyncExternalStore(noop, () => "share" in navigator, () => false);
  const text = summary || `${title}: apply on myjobsconnect`;
  const full = `${text}\n${url}`;
  // Facebook and LinkedIn only accept a link, so the write-up is copied first for the user to paste.
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${enc(full)}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, paste: true },
    { name: "X", href: `https://x.com/intent/post?text=${enc(short || text)}&url=${enc(url)}` },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, paste: true },
    { name: "Telegram", href: `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}` },
  ];

  const flash = (m: string) => { setCopied(m); setTimeout(() => setCopied(""), 4000); };
  const put = async (s: string) => { try { await navigator.clipboard.writeText(s); return true; } catch { return false; } };

  const copy = async () => {
    if (await put(full)) flash("Job details and link copied ✓");
    else window.prompt("Copy this:", full);
  };

  const share = async () => {
    try { await navigator.share({ title, text, url }); } catch { /* closed by the user */ }
  };

  return (
    <div className="share">
      <div className="share-h">Share this job</div>
      <div className="share-b">
        {canShare && (
          <button type="button" className="btn ghost small" onClick={share}>Share…</button>
        )}
        {links.map((l) => (
          <a key={l.name} className="btn ghost small" href={l.href} target="_blank" rel="noopener noreferrer"
            onClick={l.paste && summary ? () => { void put(full).then((ok) => ok && flash(`Job details copied. Paste them into your ${l.name} post.`)); } : undefined}>{l.name}</a>
        ))}
        <button type="button" className="btn ghost small" onClick={copy}>Copy job &amp; link</button>
      </div>
      {copied && <p className="note" role="status" style={{ marginTop: 8 }}>{copied}</p>}
    </div>
  );
}
