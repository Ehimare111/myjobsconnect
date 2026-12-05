"use client";
import { useState, useSyncExternalStore } from "react";

const enc = encodeURIComponent;
const noop = () => () => {};

/** Share buttons for a job: the phone's own share sheet where available, plus direct links and copy. */
export default function ShareJob({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  // Only phones and some browsers have a built-in share sheet; false during server rendering.
  const canShare = useSyncExternalStore(noop, () => "share" in navigator, () => false);
  const text = `${title}: apply on myjobsconnect`;
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${enc(`${text}\n${url}`)}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { name: "X", href: `https://x.com/intent/post?text=${enc(text)}&url=${enc(url)}` },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { name: "Telegram", href: `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this link:", url);
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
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
          <a key={l.name} className="btn ghost small" href={l.href} target="_blank" rel="noopener noreferrer">{l.name}</a>
        ))}
        <button type="button" className="btn ghost small" onClick={copy} aria-live="polite">{copied ? "Link copied ✓" : "Copy link"}</button>
      </div>
    </div>
  );
}
