"use client";
import { useActionState, useEffect, useState } from "react";
import { whatsappNumber } from "@/lib/jobs";
import { apply, type ApplyState } from "./actions";

export default function ApplyForm({ jobId, hasLink = false }: { jobId: string; hasLink?: boolean }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<ApplyState, FormData>(apply, {});
  // After a successful application, send the applicant on to the employer's own application page.
  useEffect(() => {
    if (!state.ok || !state.applyUrl) return;
    const t = setTimeout(() => window.location.assign(state.applyUrl!), 4000);
    return () => clearTimeout(t);
  }, [state.ok, state.applyUrl]);

  if (state.ok) return (
    <div className="ok">
      Thanks, {state.name}. Your application has been sent to the employer.
      {state.applyUrl && (
        <p style={{ margin: "10px 0 0" }}>
          <strong>One more step:</strong> this employer also wants you to apply on their website. Taking you there now…<br />
          <a className="btn blue small" style={{ marginTop: 8 }} href={state.applyUrl} rel="noopener nofollow">Continue to the application page →</a>
        </p>
      )}
      {state.phone && (
        <p style={{ margin: "10px 0 0" }}>
          <strong>The employer insists you contact them on {state.phone}.</strong>{" "}
          <a href={`tel:${state.phone.replace(/[^\d+]/g, "")}`}>Call</a> · <a href={`https://wa.me/${whatsappNumber(state.phone)}`} target="_blank" rel="noopener nofollow">WhatsApp</a>
        </p>
      )}
    </div>
  );
  if (!open) return (
    <>
      <button className="btn blue" type="button" onClick={() => setOpen(true)}>Apply for this job</button>
      {hasLink && <p className="note" style={{ marginTop: 8 }}>After you send your CV, you&apos;ll be taken to the employer&apos;s website to finish applying.</p>}
    </>
  );
  return (
    <form action={action} className="applyf">
      <input type="hidden" name="job_id" value={jobId} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <div className="fld"><label htmlFor="a-name">Full name</label><input id="a-name" name="name" autoComplete="name" required autoFocus /></div>
      <div className="fld"><label htmlFor="a-email">Email</label><input id="a-email" name="email" type="email" autoComplete="email" required /></div>
      <div className="fld"><label htmlFor="a-phone">Phone (optional)</label><input id="a-phone" name="phone" type="tel" autoComplete="tel" maxLength={20} /></div>
      <div className="fld"><label htmlFor="a-cv">CV (PDF or Word, up to 5 MB)</label><input id="a-cv" name="cv" type="file" accept=".pdf,.doc,.docx" required /></div>
      <div className="fld"><label htmlFor="a-note">Short note (optional)</label><textarea id="a-note" name="note" maxLength={2000} /></div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <button className="btn blue" type="submit" disabled={pending}>{pending ? "Sending…" : "Send application"}</button>
    </form>
  );
}
