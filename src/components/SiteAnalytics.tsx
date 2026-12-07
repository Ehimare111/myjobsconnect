"use client";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";

const KEY = "mjc-no-track";

/** Vercel Web Analytics and Google Analytics, skipping any browser where the admin has opened the admin pages. */
export default function SiteAnalytics() {
  return <Analytics beforeSend={(e) => { try { if (localStorage.getItem(KEY)) return null; } catch {} return e; }} />;
}

/** Rendered in the admin area: marks this browser so the owner's own visits aren't counted. */
export function MarkOwnerBrowser() {
  useEffect(() => { try { localStorage.setItem(KEY, "1"); } catch {} }, []);
  return null;
}
