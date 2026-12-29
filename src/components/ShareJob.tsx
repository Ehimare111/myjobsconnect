"use client";
import { useState, useSyncExternalStore } from "react";

const enc = encodeURIComponent;
const noop = () => () => {};

/** Added under the job link whenever a job write-up is copied, to promote the paid CV and portfolio services. */
const CV_PROMO = "Need a stronger CV, or a portfolio that shows off your work? Click the link below and we'll revamp your CV or build your portfolio for you:";

/** Share buttons for a job or an article: the phone's own share sheet where available, plus direct links and copy. */
export default function ShareJob({ url, title, summary, short, kind = "job" }: { url: string; title: string; summary?: string; short?: string; kind?: "job" | "article" }) {
  const words = kind === "job"
    ? { heading: "Share this job", copy: "Copy job & link", copied: "Job details", fallback: "apply on myjobsconnect" }
    : { heading: "Share this article", copy: "Copy summary & link", copied: "Article summary", fallback: "read on myjobsconnect" };
  const [copied, setCopied] = useState("");
  // Only phones and some browsers have a built-in share sheet; false during server rendering.
  const canShare = useSyncExternalStore(noop, () => "share" in navigator, () => false);
  const text = summary || `${title}: ${words.fallback}`;
  const full = `${text}\n${url}`;
  const copyText = kind === "job" ? `${full}\n\n${CV_PROMO}\n${new URL("/cv-writing", url).href}` : full;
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
    if (await put(copyText)) flash(`${words.copied} and link copied ✓`);
    else window.prompt("Copy this:", copyText);
  };

  const share = async () => {
    try { await navigator.share({ title, text, url }); } catch { /* closed by the user */ }
  };

  return (
    <div className="share">
      <div className="share-h">{words.heading}</div>
      <div className="share-b">
        {canShare && (
          <button type="button" className="btn ghost small" onClick={share}>Share…</button>
        )}
        {links.map((l) => (
          <a key={l.name} className="btn ghost small" href={l.href} target="_blank" rel="noopener noreferrer"
            onClick={l.paste && summary ? () => { void put(copyText).then((ok) => ok && flash(`${words.copied} copied. Paste them into your ${l.name} post.`)); } : undefined}>{l.name}</a>
        ))}
        <button type="button" className="btn ghost small" onClick={copy}>{words.copy}</button>
      </div>
      {copied && <p className="note" role="status" style={{ marginTop: 8 }}>{copied}</p>}
    </div>
  );
}
