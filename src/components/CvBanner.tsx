"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CV_REVAMP_PRICE } from "@/components/CvRevamp";
import { logCvOffer } from "@/lib/cvOffer";

/** The WhatsApp number the CV revamp banner opens a chat with. */
const BANNER_PHONE = "2348123576183"; // 0812 357 6183
const BANNER_WA = `https://wa.me/${BANNER_PHONE}?text=${encodeURIComponent(`Hello, I'd like my CV revamped for ${CV_REVAMP_PRICE}.`)}`;
const CLOSED_KEY = "mjc-cvbar-closed";
/** Only on a single job, blog post (which includes scholarships), or past questions page. */
const SHOW_ON = /^\/(jobs|blog|past-questions)\/[^/]+/;

/**
 * A red CV revamp bar that slides up from the bottom of the screen 2 seconds after a visitor
 * opens a job, a blog post or scholarship, or a past questions page (never on the home page or lists). It's a bar, not a full-screen popup, so it doesn't hide the page (Google penalises
 * intrusive mobile popups). Closing it hides it for the rest of the visit.
 */
export default function CvBanner() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const skip = !SHOW_ON.test(path);

  useEffect(() => {
    if (skip) return;
    try { if (sessionStorage.getItem(CLOSED_KEY)) return; } catch {}
    const t = setTimeout(() => { setShow(true); logCvOffer("shown", "banner"); }, 2000);
    return () => clearTimeout(t);
  }, [skip]);

  useEffect(() => {
    document.body.classList.toggle("has-cvbar", show && !skip);
    return () => document.body.classList.remove("has-cvbar");
  }, [show, skip]);

  if (!show || skip) return null;
  const close = () => { setShow(false); try { sessionStorage.setItem(CLOSED_KEY, "1"); } catch {} };

  return (
    <aside className="cvbar" aria-label="CV revamp offer">
      <span className="cvbar-icon" aria-hidden="true">🔥</span>
      <div className="cvbar-text">
        <strong>Is your CV costing you interviews?</strong>
        <span>Get a professional, ATS-friendly CV revamp for just <b>{CV_REVAMP_PRICE}</b>. Stand out from hundreds of applicants.</span>
      </div>
      <a className="cvbar-btn" href={BANNER_WA} target="_blank" rel="noopener" onClick={() => logCvOffer("tap", "banner")}>
        Revamp my CV now →
      </a>
      <button type="button" className="cvbar-x" aria-label="Close" onClick={close}>×</button>
    </aside>
  );
}
