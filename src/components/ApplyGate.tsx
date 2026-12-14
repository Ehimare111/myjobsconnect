"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cleanPhone, NG_STATES } from "@/lib/jobs";
import { joinTalent } from "@/app/talentActions";
import WhatsAppFollow, { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";
import { trackPixel } from "@/components/MetaPixel";
import { visitSource } from "@/lib/visitSource";

const PROMO_KEY = "mjc-recruit-promo";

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
  // After someone continues to a job on another site, offer the WhatsApp channel when they come back.
  const [toast, setToast] = useState(false);
  // After the details form, once per browser session, offer MJC Recruitment's services before carrying on.
  const [promo, setPromo] = useState<HTMLElement | null>(null);
  const [promoClicked, setPromoClicked] = useState(false);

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

  function proceed(el: HTMLElement, joined = false) {
    if (!joined && WHATSAPP_CHANNEL && el.matches("a[target=_blank]")) setToast(true);
    // Carry on with the original click while the browser still counts it as the visitor's own,
    // so a link that opens in a new tab isn't blocked as a popup.
    passing.current = true;
    try { el.click(); } finally { passing.current = false; }
  }

  // After the details form, once per job per browser session, invite the visitor to follow the WhatsApp channel.
  if (promo) {
    const done = () => { const el = promo; const joined = promoClicked; setPromo(null); setPromoClicked(false); proceed(el, joined); };
    return (
      <div className="gate-bg">
        <div className="gate" role="dialog" aria-modal="true" aria-labelledby="promo-h">
          <h2 id="promo-h">Don&apos;t miss the next job like this</h2>
          <p className="co" style={{ margin: "6px 0 10px" }}>
            Good jobs get hundreds of applicants, and the people who apply in the first day or two are the ones most likely to be seen.
            {" "}<strong>Hearing about a job a week late can cost you the chance.</strong>
          </p>
          <p className="co" style={{ margin: "0 0 10px" }}>Follow the <strong>myjobsconnect WhatsApp channel</strong> and get:</p>
          <ul style={{ margin: "0 0 14px", paddingLeft: 20 }}>
            <li><strong>New jobs the moment they&apos;re posted</strong>, straight to your WhatsApp</li>
            <li><strong>Graduate trainee programmes, scholarships and recruitment exercises</strong> as soon as they open</li>
          </ul>
          <p className="co" style={{ margin: "0 0 12px", fontWeight: 600 }}>It&apos;s free, takes one tap, and no one sees your phone number.</p>
          <div style={{ display: "grid", gap: 8 }}>
            {promoClicked ? (
              <button type="button" className="btn blue" onClick={done}>Continue to apply</button>
            ) : (
              <>
                <a className="btn wa" style={{ justifyContent: "center", textAlign: "center" }} href={WHATSAPP_CHANNEL} target="_blank" rel="noopener" onClick={() => setPromoClicked(true)}>Join our WhatsApp channel</a>
                <button type="button" className="btn ghost" onClick={done}>No thanks, continue to apply</button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!target) return toast ? (
    <div className="wa-toast" role="status">
      <button type="button" className="gate-x" aria-label="Close" onClick={() => setToast(false)}>×</button>
      <WhatsAppFollow card text="Good luck with your application! Follow myjobsconnect on WhatsApp to get new jobs the moment they're posted." />
    </div>
  ) : null;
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
    // The offer shows for every job applied for (once per job, so it does not repeat on the same job).
    const key = `${PROMO_KEY}-${el.dataset.job || job}`;
    let seen = true;
    try { seen = !!sessionStorage.getItem(key); sessionStorage.setItem(key, "1"); } catch {}
    if (!seen) return setPromo(el);
    proceed(el);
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
          {WHATSAPP_CHANNEL && (
            <a className="wa-inline" href={WHATSAPP_CHANNEL} target="_blank" rel="noopener">
              <span aria-hidden="true">💬</span> Get jobs like this first on WhatsApp. <strong>Follow our channel</strong>
            </a>
          )}
        </form>
      </div>
    </div>
  );
}
