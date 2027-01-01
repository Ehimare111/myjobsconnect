"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";
import { DataJaraLine } from "@/components/DataJaraAd";
import { logCvOffer } from "@/lib/cvOffer";

const CLOSED_KEY = "mjc-chbar-closed";
/** Only on a single job, blog post (which includes scholarships), or past questions page. */
const SHOW_ON = /^\/(jobs|blog|past-questions)\/[^/]+/;

/**
 * A green "join our WhatsApp Channel" bar that slides up from the bottom of the screen 2 seconds after a
 * visitor opens a job, a blog post or scholarship, or a past questions page (never on the home page or lists).
 * It's a bar, not a full-screen popup, so it doesn't hide the page (Google penalises intrusive mobile popups).
 * A one-line advert for DataJara, our sister site, sits under the invite.
 * Closing it, or tapping the button, hides it for the rest of the visit.
 */
export default function ChannelBanner() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const skip = !WHATSAPP_CHANNEL || !SHOW_ON.test(path);

  useEffect(() => {
    if (skip) return;
    try { if (sessionStorage.getItem(CLOSED_KEY)) return; } catch {}
    const t = setTimeout(() => { setShow(true); logCvOffer("shown", "channel-banner"); }, 2000);
    return () => clearTimeout(t);
  }, [skip]);

  useEffect(() => {
    document.body.classList.toggle("has-chbar", show && !skip);
    return () => document.body.classList.remove("has-chbar");
  }, [show, skip]);

  if (!show || skip) return null;
  const close = () => { setShow(false); try { sessionStorage.setItem(CLOSED_KEY, "1"); } catch {} };

  return (
    <aside className="chbar" aria-label="Join our WhatsApp Channel">
      <span className="chbar-icon" aria-hidden="true">🔔</span>
      <div className="chbar-text">
        <strong>Still hearing about jobs too late?</strong>
        <span>Get new jobs, scholarships and past questions on WhatsApp as we post them. <b>It&apos;s free.</b></span>
      </div>
      <a className="chbar-btn" href={WHATSAPP_CHANNEL} target="_blank" rel="noopener" onClick={() => { logCvOffer("tap", "channel-banner"); close(); }}>
        Join the channel →
      </a>
      <button type="button" className="chbar-x" aria-label="Close" onClick={close}>×</button>
      <DataJaraLine place="data-banner" />
    </aside>
  );
}
