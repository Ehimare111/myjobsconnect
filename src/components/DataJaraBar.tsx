"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { logCvOffer } from "@/lib/cvOffer";
import { DATA_FROM, DATAJARA_URL, dataJaraLink } from "@/lib/dataJara";

const CLOSED_KEY = "mjc-djbar-closed";
/** Only on a single job, blog post (which includes scholarships), or past questions page. */
const SHOW_ON = /^\/(jobs|blog|past-questions)\/[^/]+/;

/**
 * A bar advertising DataJara, our sister site that sells mobile data. It slides up from the bottom of the screen 2 seconds
 * after a visitor opens a job, a blog post or scholarship, or a past questions page (never on the home page or lists).
 * It's a bar, not a full-screen popup, so it doesn't hide the page (Google penalises intrusive mobile popups).
 * Closing it, or tapping the button, hides it for the rest of the visit.
 */
export default function DataJaraBar() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const skip = !DATAJARA_URL || !SHOW_ON.test(path);

  useEffect(() => {
    if (skip) return;
    try { if (sessionStorage.getItem(CLOSED_KEY)) return; } catch {}
    const t = setTimeout(() => { setShow(true); logCvOffer("shown", "data-banner"); }, 2000);
    return () => clearTimeout(t);
  }, [skip]);

  useEffect(() => {
    document.body.classList.toggle("has-djbar", show && !skip);
    return () => document.body.classList.remove("has-djbar");
  }, [show, skip]);

  if (!show || skip) return null;
  const close = () => { setShow(false); try { sessionStorage.setItem(CLOSED_KEY, "1"); } catch {} };

  return (
    <aside className="djbar" aria-label="Buy cheap data on DataJara">
      <span className="djbar-icon" aria-hidden="true">📶</span>
      <div className="djbar-text">
        <strong>Need cheap data? 1GB from {DATA_FROM}</strong>
        <span>Buy MTN, Airtel, Glo or 9mobile data on DataJara. No account needed.</span>
      </div>
      <a className="djbar-btn" href={dataJaraLink("data-banner")} target="_blank" rel="noopener" onClick={() => { logCvOffer("tap", "data-banner"); close(); }}>
        Buy data →
      </a>
      <button type="button" className="djbar-x" aria-label="Close" onClick={close}>×</button>
    </aside>
  );
}
