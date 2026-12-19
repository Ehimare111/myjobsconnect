"use client";
import CvRevamp from "@/components/CvRevamp";
import { useActionState, useEffect, useRef, useState } from "react";
import { whatsappNumber } from "@/lib/jobs";
import { apply, coverLetter, type ApplyState } from "./actions";
import { savedTalent } from "@/components/ApplyGate";
import { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";
import ChannelPopup from "@/components/ChannelPopup";
import { visitSource } from "@/lib/visitSource";

export default function ApplyForm({ jobId, hasLink = false, mjc = false, onApplied }: { jobId: string; hasLink?: boolean; mjc?: boolean; onApplied?: () => void }) {
  const [open, setOpen] = useState(false);
  // After the application is sent, the WhatsApp Channel popup shows until they close it.
  const [popupDone, setPopupDone] = useState(!WHATSAPP_CHANNEL);
  const [state, action, pending] = useActionState<ApplyState, FormData>(apply, {});
  const cvRef = useRef<HTMLInputElement>(null);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const [cover, setCover] = useState<{ busy?: boolean; error?: string; done?: boolean }>({});
  // AI cover letter from the CV chosen above. The applicant can edit it before sending.
  async function writeLetter() {
    const file = cvRef.current?.files?.[0];
    if (!file) return setCover({ error: "Choose your CV first, then click the button." });
    if (noteRef.current?.value.trim() && !window.confirm("Replace what you've written with an AI cover letter?")) return;
    setCover({ busy: true });
    const fd = new FormData();
    fd.set("job_id", jobId);
    fd.set("cv", file);
    const res = await coverLetter(fd);
    if (res.error || !res.letter) return setCover({ error: res.error ?? "Couldn't write the letter. Please try again." });
    if (noteRef.current) noteRef.current.value = res.letter;
    setCover({ done: true });
  }
  // Lets a page record the application, e.g. as a Meta pixel Lead on an ad landing page.
  useEffect(() => { if (state.ok) onApplied?.(); }, [state.ok]); // eslint-disable-line react-hooks/exhaustive-deps
  // After a successful application (and the channel popup), send the applicant on to the employer's own application page.
  useEffect(() => {
    if (!state.ok || !state.applyUrl || !popupDone) return;
    const t = setTimeout(() => window.location.assign(state.applyUrl!), 4000);
    return () => clearTimeout(t);
  }, [state.ok, state.applyUrl, popupDone]);

  if (state.ok) return (
    <div className="ok">
      {!popupDone && <ChannelPopup place="channel-application" doneLabel={state.applyUrl ? "Continue to the employer's page" : "Continue"} onDone={() => setPopupDone(true)} />}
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
      <CvRevamp compact place="apply-form" text="Not hearing back from employers? Our team revamps CVs so yours gets past screening and gets you interviews." />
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
    <form action={action} className="applyf">
      <input type="hidden" name="job_id" value={jobId} />
      <input type="hidden" name="source" value={visitSource()} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <div className="fld"><label htmlFor="a-name">Full name</label><input id="a-name" name="name" autoComplete="name" required autoFocus defaultValue={me?.name} /></div>
      <div className="fld"><label htmlFor="a-email">Email</label><input id="a-email" name="email" type="email" autoComplete="email" required defaultValue={me?.email} /></div>
      <div className="fld"><label htmlFor="a-phone">Phone (optional)</label><input id="a-phone" name="phone" type="tel" autoComplete="tel" maxLength={20} defaultValue={me?.phone} /></div>
      <div className="fld"><label htmlFor="a-cv">CV (PDF or Word, up to 5 MB)</label><input ref={cvRef} id="a-cv" name="cv" type="file" accept=".pdf,.doc,.docx" required onChange={() => setCover({})} /></div>
      <div className="fld">
        <label htmlFor="a-note">Cover letter (optional)</label>
        <button type="button" className="btn ghost small cover-ai" onClick={writeLetter} disabled={cover.busy}>{cover.busy ? "Writing your cover letter… (about 10 seconds)" : "✨ Write my cover letter with AI"}</button>
        <small className="co">Reads the CV you chose above and writes a letter for this job, using only what&apos;s in your CV. Check and edit it before sending.</small>
        {cover.error && <p className="err" role="alert" style={{ margin: 0 }}>{cover.error}</p>}
        {cover.done && <p className="ok" role="status" style={{ margin: 0 }}>Done. Read it through and change anything that isn&apos;t right.</p>}
        <textarea ref={noteRef} id="a-note" name="note" maxLength={5000} rows={10} placeholder="Dear Hiring Manager, …" />
        <CvRevamp compact place="apply-form" />
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <button className="btn blue" type="submit" disabled={pending}>{pending ? "Sending…" : "Send application"}</button>
    </form>
  );
}
