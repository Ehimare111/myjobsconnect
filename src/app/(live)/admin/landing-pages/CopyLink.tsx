"use client";
import { useState } from "react";

/** Copies a page's full address so it can be pasted into an ad, a post or WhatsApp. */
export default function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };
  return <button type="button" className="btn ghost small" onClick={copy}>{copied ? "Copied ✓" : "Copy link"}</button>;
}
