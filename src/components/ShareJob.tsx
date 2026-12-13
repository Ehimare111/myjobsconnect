"use client";
import { useState, useSyncExternalStore } from "react";
import { withUtm } from "@/lib/utm";

const enc = encodeURIComponent;
const noop = () => () => {};

/**
 * Share buttons for a job or an article: the phone's own share sheet where available, plus direct links and copy.
 * Every link carries campaign tags naming where it was shared, so visits from WhatsApp and other apps
 * that hide where people came from don't all show up as "direct". `by` tells the admin's own shares apart from visitors'.
 */
export default function ShareJob({ url, title, summary, short, kind = "job", by = "visitor" }: { url: string; title: string; summary?: string; short?: string; kind?: "job" | "article"; by?: "visitor" | "admin" }) {
  const words = kind === "job"
    ? { heading: "Share this job", copy: "Copy job & link", copied: "Job details", fallback: "apply on myjobsconnect" }
    : { heading: "Share this article", copy: "Copy summary & link", copied: "Article summary", fallback: "read on myjobsconnect" };
  const [copied, setCopied] = useState("");
  // Only phones and some browsers have a built-in share sheet; false during server rendering.
  const canShare = useSyncExternalStore(noop, () => "share" in navigator, () => false);
  const text = summary || `${title}: ${words.fallback}`;
  const campaign = `${kind}_share`;
  const tag = (source: string, medium = "social") => withUtm(url, { source, medium, campaign, content: by });
  const fullFor = (source: string, medium?: string) => `${text}\n${tag(source, medium)}`;
  const copyText = fullFor("copy", "share");
  // Facebook and LinkedIn only accept a link, so the write-up is copied first for the user to paste.
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${enc(fullFor("whatsapp"))}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(tag("facebook"))}`, paste: fullFor("facebook") },
    { name: "X", href: `https://x.com/intent/post?text=${enc(short || text)}&url=${enc(tag("x"))}` },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(tag("linkedin"))}`, paste: fullFor("linkedin") },
    { name: "Telegram", href: `https://t.me/share/url?url=${enc(tag("telegram"))}&text=${enc(text)}` },
  ];

  const flash = (m: string) => { setCopied(m); setTimeout(() => setCopied(""), 4000); };
  const put = async (s: string) => { try { await navigator.clipboard.writeText(s); return true; } catch { return false; } };

  const copy = async () => {
    if (await put(copyText)) flash(`${words.copied} and link copied ✓`);
    else window.prompt("Copy this:", copyText);
  };

  const share = async () => {
    try { await navigator.share({ title, text, url: tag("share_sheet", "share") }); } catch { /* closed by the user */ }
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
            onClick={l.paste && summary ? () => { void put(l.paste).then((ok) => ok && flash(`${words.copied} copied. Paste them into your ${l.name} post.`)); } : undefined}>{l.name}</a>
        ))}
        <button type="button" className="btn ghost small" onClick={copy}>{words.copy}</button>
      </div>
      {copied && <p className="note" role="status" style={{ marginTop: 8 }}>{copied}</p>}
    </div>
  );
}
