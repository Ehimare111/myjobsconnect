"use client";
import { useActionState, useEffect, useState } from "react";
import { whatsappNumber } from "@/lib/jobs";
import { apply, type ApplyState } from "./actions";
import { TAILORED_EVENT, type TailoredDetail } from "./CvTailor";
import { savedTalent } from "@/components/ApplyGate";
import WhatsAppFollow from "@/components/WhatsAppFollow";

export default function ApplyForm({ jobId, hasLink = false, mjc = false, onApplied }: { jobId: string; hasLink?: boolean; mjc?: boolean; onApplied?: () => void }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<ApplyState, FormData>(apply, {});
  const [tailored, setTailored] = useState<TailoredDetail | null>(null);
  // "Apply with this CV" from the CV tailor opens the form with the tailored PDF and cover letter.
  useEffect(() => {
    const on = (e: Event) => { setTailored((e as CustomEvent<TailoredDetail>).detail); setOpen(true); };
    window.addEventListener(TAILORED_EVENT, on);
    return () => window.removeEventListener(TAILORED_EVENT, on);
  }, []);
  function send(fd: FormData) {
    const f = fd.get("cv");
    if (tailored && !(f instanceof File && f.size > 0)) fd.set("cv", tailored.file);
    action(fd);
  }
  // Lets a page record the application, e.g. as a Meta pixel Lead on an ad landing page.
  useEffect(() => { if (state.ok) onApplied?.(); }, [state.ok]); // eslint-disable-line react-hooks/exhaustive-deps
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
      <WhatsAppFollow card text="Want more jobs like this? Follow myjobsconnect on WhatsApp and get new jobs the moment they're posted." />
    </div>
  );
  const me = open ? savedTalent() : null;
  if (!open) return (
    <>
      <button className="btn blue" type="button" data-gate="" data-job={jobId} data-mjc={mjc ? "1" : undefined} onClick={() => setOpen(true)}>Apply for this job</button>
      {hasLink && <p className="note" style={{ marginTop: 8 }}>After you send your CV, you&apos;ll be taken to the employer&apos;s website to finish applying.</p>}
    </>
  );
  return (
    <form action={send} className="applyf" key={tailored ? tailored.file.name + tailored.note.length : "plain"}>
      <input type="hidden" name="job_id" value={jobId} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <div className="fld"><label htmlFor="a-name">Full name</label><input id="a-name" name="name" autoComplete="name" required autoFocus defaultValue={me?.name} /></div>
      <div className="fld"><label htmlFor="a-email">Email</label><input id="a-email" name="email" type="email" autoComplete="email" required defaultValue={me?.email} /></div>
      <div className="fld"><label htmlFor="a-phone">Phone (optional)</label><input id="a-phone" name="phone" type="tel" autoComplete="tel" maxLength={20} defaultValue={me?.phone} /></div>
      {tailored ? (
        <div className="fld">
          <label>CV</label>
          <p className="tailored-cv">✓ Your tailored CV: <strong>{tailored.file.name}</strong> <button type="button" className="linkbtn" onClick={() => setTailored(null)}>Use a different file</button></p>
        </div>
      ) : (
        <div className="fld"><label htmlFor="a-cv">CV (PDF or Word, up to 5 MB)</label><input id="a-cv" name="cv" type="file" accept=".pdf,.doc,.docx" required /></div>
      )}
      <div className="fld">
        <label htmlFor="a-note">{tailored?.note ? "Cover letter (optional, you can edit it)" : "Cover letter (optional)"}</label>
        <textarea id="a-note" name="note" maxLength={5000} defaultValue={tailored?.note ?? ""} rows={8} placeholder="Dear Hiring Manager, …" />
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <button className="btn blue" type="submit" disabled={pending}>{pending ? "Sending…" : "Send application"}</button>
    </form>
  );
}
