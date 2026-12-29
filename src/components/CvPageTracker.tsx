"use client";
import { useEffect } from "react";
import { logCvOffer, type CvPageButton } from "@/lib/cvOffer";
import { rememberSource } from "@/lib/visitSource";

const VISITED = "mjc-cvpage-visited";

/**
 * Counts, for Admin > Analytics: visits to the CV and portfolio page (once per browser session), page views,
 * and how often each button marked data-cv-button comes on screen (once per page view) and is clicked.
 */
export default function CvPageTracker() {
  useEffect(() => {
    // Runs before SiteAnalytics notes the source, so note it here first.
    rememberSource();
    logCvOffer("shown", "cvpage-view");
    try {
      if (!sessionStorage.getItem(VISITED)) {
        sessionStorage.setItem(VISITED, "1");
        logCvOffer("shown", "cvpage-visit");
      }
    } catch {}

    const nameOf = (el: Element) => el.getAttribute("data-cv-button") as CvPageButton;
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        seen.unobserve(e.target);
        logCvOffer("shown", `cvpage-${nameOf(e.target)}`);
      }
    }, { threshold: 0.5 });
    document.querySelectorAll("[data-cv-button]").forEach((el) => seen.observe(el));

    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest("[data-cv-button]") : null;
      if (el) logCvOffer("tap", `cvpage-${nameOf(el)}`);
    };
    document.addEventListener("click", onClick);
    return () => { seen.disconnect(); document.removeEventListener("click", onClick); };
  }, []);
  return null;
}
