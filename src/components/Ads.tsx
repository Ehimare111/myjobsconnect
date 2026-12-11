"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const NATIVE_ID = "76b359e7f12c3122ee7f6c17d816ff4c";
const NATIVE_SRC = `https://bauval.org/21/${NATIVE_ID}`;
const SITEWIDE_SRC = "https://bauval.org/14/ae4da302bb8d6fd48ec5d70ca7f3a60f";

/** Pages where no ads load: admin, posting a job, sign-in, the employer dashboard and paid-ad landing pages. */
const NO_ADS = /^\/(admin|post|login|auth|dashboard|hiring)(\/|$)/;

function addScript(src: string, parent: HTMLElement, attrs: Record<string, string> = {}) {
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  s.setAttribute("data-cfasync", "false");
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  parent.appendChild(s);
  return s;
}

/** Adsterra native banner. Use once per page, below the main content. */
export function NativeAd() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const s = addScript(NATIVE_SRC, el.parentElement ?? document.body, { fetchpriority: "low" });
    return () => { s.remove(); el.innerHTML = ""; };
  }, []);
  return (
    <aside className="ad-native" aria-label="Advertisement">
      <small className="co">Advertisement</small>
      <div id={`container-${NATIVE_ID}`} ref={box} />
    </aside>
  );
}

/** The site-wide Adsterra script, loaded once, kept off admin, posting and sign-in pages. */
export function SitewideAds() {
  const path = usePathname();
  const allowed = !NO_ADS.test(path ?? "/");
  useEffect(() => {
    if (!allowed || document.querySelector(`script[src="${SITEWIDE_SRC}"]`)) return;
    addScript(SITEWIDE_SRC, document.body);
  }, [allowed]);
  return null;
}
