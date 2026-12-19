"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cleanPhone, NG_STATES } from "@/lib/jobs";
import { joinTalent } from "@/app/talentActions";
import { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";
import ChannelPopup from "@/components/ChannelPopup";
import { trackPixel } from "@/components/MetaPixel";
import { visitSource } from "@/lib/visitSource";
import { SUPPORT_PHONE } from "@/lib/support";
import { CV_REVAMP_PRICE } from "@/components/CvRevamp";
import { logCvOffer } from "@/lib/cvOffer";

const PROMO_WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello MJC Recruitment, I'd like my CV revamped into a professional, ATS-friendly CV for ${CV_REVAMP_PRICE}.`)}`;

export const TALENT_KEY = "mjc-talent";
export type Talent = { name: string; email: string; phone: string; profession: string; state?: string };
const STATE_OPTIONS = [...NG_STATES, "Outside Nigeria"];

/** The details a job seeker gave the first time they clicked Apply, if any. */
export function savedTalent(): Talent | null {
  try { return JSON.parse(localStorage.getItem(TALENT_KEY) || "null"); } catch { return null; }
}

/**
 * Every time a visitor clicks an Apply button or link marked data-gate (our jobs and partner
 * jobs), ask for their name, email, phone, profession and state, save them, then carry on with the
 * click. Returning visitors see their last details filled in, so they just confirm or update.
 */
export default function ApplyGate() {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [error, setError] = useState("");
  const passing = useRef(false);
  // After the details form, invite them to the WhatsApp Channel before carrying on.
  const [promo, setPromo] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (passing.current) return;
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-gate]");
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      setError("");
      setTarget(el);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setTarget(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [target]);

  function proceed(el: HTMLElement) {
    // Carry on with the original click while the browser still counts it as the visitor's own,
    // so a link that opens in a new tab isn't blocked as a popup.
    passing.current = true;
    try { el.click(); } finally { passing.current = false; }
  }

  // After the details form, every time, invite them to the WhatsApp Channel before carrying on.
  if (promo) {
    const el = promo;
    return <ChannelPopup place="channel-apply" doneLabel="Continue to apply" onDone={() => { setPromo(null); proceed(el); }} />;
  }

  if (!target) return null;
  const me = savedTalent();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const t: Talent = { name: v("name"), email: v("email"), phone: v("phone"), profession: v("profession"), state: v("state") };
    if (t.name.length < 2) return setError("Please enter your full name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t.email)) return setError("Please enter a valid email address.");
    if (!cleanPhone(t.phone)) return setError("Please enter a valid phone number, e.g. 0803 123 4567.");
    if (t.profession.length < 2) return setError("Please enter your profession.");
    if (!STATE_OPTIONS.includes(t.state ?? "")) return setError("Please choose your state of residence.");
    try { localStorage.setItem(TALENT_KEY, JSON.stringify(t)); } catch {}
    const el = target!;
    const job = el.dataset.gate || document.title;
    joinTalent({ ...t, job, jobId: el.dataset.job, source: visitSource() }).catch(() => {});
    // On ad landing pages (where the Meta pixel is loaded) this counts as a lead; elsewhere it does nothing.
    trackPixel("Lead", { content_name: job, content_category: "Job application" });
    setTarget(null);
    // The WhatsApp Channel popup shows every time someone submits their details
    // (if the channel is switched off, carry straight on).
    if (WHATSAPP_CHANNEL) setPromo(el); else proceed(el);
  }

  return (
    <div className="gate-bg" onClick={(e) => { if (e.target === e.currentTarget) setTarget(null); }}>
      <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-h">
        <button type="button" className="gate-x" aria-label="Close" onClick={() => setTarget(null)}>×</button>
        <h2 id="gate-h">{me ? "Confirm your details" : "Before you apply"}</h2>
        <p className="co">{me ? "Check your details are still correct, then continue to the application." : "Tell us a little about yourself so we can send you jobs that fit."}</p>
        <form onSubmit={submit} noValidate>
          <div className="fld"><label htmlFor="g-name">Full name *</label><input id="g-name" name="name" required maxLength={80} autoComplete="name" autoFocus defaultValue={me?.name} /></div>
          <div className="fld"><label htmlFor="g-email">Email *</label><input id="g-email" name="email" type="email" required maxLength={120} autoComplete="email" defaultValue={me?.email} /></div>
          <div className="fld"><label htmlFor="g-phone">Phone / WhatsApp *</label><input id="g-phone" name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="0803 123 4567" defaultValue={me?.phone} /></div>
          <div className="fld"><label htmlFor="g-prof">Profession *</label><input id="g-prof" name="profession" required maxLength={80} placeholder="e.g. Pharmacist, Accountant, Teacher" autoComplete="organization-title" defaultValue={me?.profession} /></div>
          <div className="fld"><label htmlFor="g-state">State of residence *</label>
            <select id="g-state" name="state" required defaultValue={me?.state && STATE_OPTIONS.includes(me.state) ? me.state : ""}>
              <option value="" disabled>Choose your state</option>
              {STATE_OPTIONS.map((s) => <option key={s} value={s}>{s === "FCT" ? "FCT (Abuja)" : s}</option>)}
            </select>
          </div>
          {error && <p className="err" role="alert">{error}</p>}
          <button className="btn blue" type="submit">Continue to apply</button>
          <p className="note">We may contact you about jobs that match your profession. See our <Link href="/privacy">privacy policy</Link>.</p>
          <a className="cv-inline" href={PROMO_WA} target="_blank" rel="noopener" onClick={() => logCvOffer("tap", "apply-gate")}>
            <span aria-hidden="true">📄</span> Is your CV getting past screening software? <strong>Get it revamped for {CV_REVAMP_PRICE}</strong>
          </a>
        </form>
      </div>
    </div>
  );
}
