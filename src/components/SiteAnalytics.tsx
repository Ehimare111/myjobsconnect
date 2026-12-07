"use client";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";

const KEY = "mjc-no-track";

/** Google Analytics measurement ID (G-...), set in Vercel. Empty means Google Analytics is off. */
export const GA_ID = (process.env.NEXT_PUBLIC_GA_ID || "").trim();

/** Loads Google Analytics, unless this is the owner's browser. */
function GoogleAnalytics() {
  useEffect(() => {
    if (!/^G-[A-Z0-9]+$/i.test(GA_ID)) return;
    try { if (localStorage.getItem(KEY)) return; } catch {}
    if (document.getElementById("ga-src")) return;
    const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
    w.gtag("js", new Date());
    w.gtag("config", GA_ID);
    const s = document.createElement("script");
    s.id = "ga-src"; s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
  }, []);
  return null;
}

/** Vercel Web Analytics and Google Analytics, skipping any browser where the admin has opened the admin pages. */
export default function SiteAnalytics() {
  return (
    <>
      <Analytics beforeSend={(e) => { try { if (localStorage.getItem(KEY)) return null; } catch {} return e; }} />
      <GoogleAnalytics />
    </>
  );
}

/** Rendered in the admin area: marks this browser so the owner's own visits aren't counted. */
export function MarkOwnerBrowser() {
  useEffect(() => { try { localStorage.setItem(KEY, "1"); } catch {} }, []);
  return null;
}
