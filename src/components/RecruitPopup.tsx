"use client";
import { useState } from "react";
import { SUPPORT_PHONE } from "@/lib/support";

const WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello MJC Recruitment, I'd like help sourcing candidates for a job.")}`;

/** Shown once to a new employer account: offers MJC Recruitment's candidate sourcing. */
export default function RecruitPopup() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  const close = () => setOpen(false);
  return (
    <div className="gate-bg" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="gate" role="dialog" aria-modal="true" aria-labelledby="recruit-h">
        <button type="button" className="gate-x" aria-label="Close" onClick={close}>×</button>
        <h2 id="recruit-h">Need help finding the right candidates?</h2>
        <p className="co" style={{ margin: "6px 0 12px" }}>
          Welcome to myjobsconnect! We also run <strong>MJC Recruitment</strong>, a recruitment agency that can source,
          screen and shortlist candidates for your roles, so you only meet the best fits.
        </p>
        <p style={{ margin: "0 0 14px" }}>Interested? Message us directly on WhatsApp or call <a href={`tel:${SUPPORT_PHONE.replace(/\s/g, "")}`}>{SUPPORT_PHONE}</a>.</p>
        <div style={{ display: "grid", gap: 8 }}>
          <a className="btn wa" style={{ justifyContent: "center", textAlign: "center" }} href={WA} target="_blank" rel="noopener" onClick={close}>Message us on WhatsApp</a>
          <button type="button" className="btn ghost" onClick={close}>No thanks, I&apos;ll post my job</button>
        </div>
      </div>
    </div>
  );
}
