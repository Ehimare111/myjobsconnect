"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cleanPhone, NG_STATES } from "@/lib/jobs";
import { joinTalent } from "@/app/talentActions";
import WhatsAppFollow, { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";
import { SUPPORT_PHONE } from "@/lib/support";
import { trackPixel } from "@/components/MetaPixel";

const PROMO_KEY = "mjc-recruit-promo";
const PROMO_WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello MJC Recruitment, I'm interested in your services for job seekers.")}`;
const vipWa = (job: string) => `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello MJC Recruitment, I'm interested in your services, including VIP job placement. I just applied for: ${job}`)}`;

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

  function proceed(el: HTMLElement) {
    if (WHATSAPP_CHANNEL && el.matches("a[target=_blank]")) setToast(true);
    // Carry on with the original click while the browser still counts it as the visitor's own,
    // so a link that opens in a new tab isn't blocked as a popup.
    passing.current = true;
    try { el.click(); } finally { passing.current = false; }
  }

  if (promo) {
    const done = () => { const el = promo; setPromo(null); setPromoClicked(false); proceed(el); };
    // Jobs in MJC Recruitment's niche get a special offer that adds VIP job placement.
    // VIP job placement is paused for now: MJC jobs get the same offer as every other job.
    const VIP_ON = false;
    const vip = VIP_ON && promo.dataset.mjc === "1";
    return (
      <div className="gate-bg">
        <div className="gate" role="dialog" aria-modal="true" aria-labelledby="promo-h">
          <h2 id="promo-h">{vip ? "Get placed faster with MJC Recruitment" : "Wait: will your CV even get read?"}</h2>
          <p className="co" style={{ margin: "6px 0 10px" }}>
            Hundreds of people apply for jobs like this. Most CVs are skimmed in seconds, and many are filtered out by screening software before a person ever sees them.
            {" "}<strong>If yours looks like everyone else&apos;s, you could miss this job without ever knowing why.</strong>
          </p>
          <p className="co" style={{ margin: "0 0 10px" }}>
            We are <strong>MJC Recruitment</strong>, a Nigerian recruitment agency. We know what employers look for, and we can fix it for you:
          </p>
          <ul style={{ margin: "0 0 14px", paddingLeft: 20 }}>
            {vip && <li><strong>VIP job placement</strong>: we put you forward directly to employers hiring for roles like this, and support you until you&apos;re placed</li>}
            <li><strong>CV revamp</strong>: a professional, ATS-friendly CV written to recruitment standards, so it gets past the screening and onto the shortlist</li>
            <li><strong>LinkedIn optimisation</strong>: recruiters search LinkedIn before they call. We make sure they find you, and like what they see</li>
          </ul>
          <p className="co" style={{ margin: "0 0 12px", fontWeight: 600 }}>Don&apos;t let a weak CV cost you another opportunity. Fix it before you apply.</p>
          <div style={{ display: "grid", gap: 8 }}>
            {promoClicked ? (
              <button type="button" className="btn blue" onClick={done}>Continue to apply</button>
            ) : (
              <>
                <a className="btn wa" style={{ justifyContent: "center", textAlign: "center" }} href={vip ? vipWa(promo.dataset.gate || document.title) : PROMO_WA} target="_blank" rel="noopener" onClick={() => setPromoClicked(true)}>Yes, fix my CV: chat on WhatsApp</a>
                <button type="button" className="btn ghost" onClick={done}>No thanks, I&apos;ll take my chances</button>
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
    joinTalent({ ...t, job, jobId: el.dataset.job }).catch(() => {});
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
