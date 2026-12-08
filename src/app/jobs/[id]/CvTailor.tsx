"use client";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import { useState, useTransition } from "react";
import type { TailoredCv } from "@/lib/cvTailor";
import { tailor } from "./actions";

export const TAILORED_EVENT = "mjc:tailored-cv";
export type TailoredDetail = { file: File; note: string };

async function makePdf(cv: TailoredCv) {
  const { buildCvPdf, cvFileName } = await import("@/lib/cvPdf");
  const bytes = await buildCvPdf(cv);
  return new File([bytes as BlobPart], cvFileName(cv), { type: "application/pdf" });
}

export default function CvTailor({ jobId, jobTitle, canApply, mjc = false }: { jobId: string; jobTitle: string; canApply: boolean; mjc?: boolean }) {
  const [cv, setCv] = useState<TailoredCv | null>(null);
  const [letter, setLetter] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  const [busy, setBusy] = useState(false);

  function run(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError(""); setMsg("");
    start(async () => {
      const r = await tailor(fd);
      if (r.error || !r.cv) { setError(r.error ?? "Something went wrong. Please try again."); return; }
      setCv(r.cv);
      setLetter(r.cv.cover_letter);
      document.getElementById("tailor")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  async function download() {
    if (!cv) return;
    setBusy(true);
    try {
      const file = await makePdf(cv);
      const url = URL.createObjectURL(file);
      const a = Object.assign(document.createElement("a"), { href: url, download: file.name });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch { setError("Couldn't make the PDF. Please try again."); }
    setBusy(false);
  }

  async function useToApply() {
    if (!cv) return;
    setBusy(true);
    try {
      const file = await makePdf(cv);
      window.dispatchEvent(new CustomEvent<TailoredDetail>(TAILORED_EVENT, { detail: { file, note: letter.slice(0, 2000) } }));
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch { setError("Couldn't make the PDF. Please try again."); }
    setBusy(false);
  }

  async function copyLetter() {
    try { await navigator.clipboard.writeText(letter); setMsg("Cover letter copied."); } catch { setMsg("Select the text and copy it."); }
  }

  return (
    <section className="tailor" id="tailor">
      <div className="tailor-head">
        <h2>Tailor your CV for this job <span className="ai">AI</span></h2>
        <p>Upload your CV and our AI rewrites it to match <strong>{jobTitle}</strong>: the right keywords, your most relevant experience first, and a short cover letter. It only uses what&apos;s already in your CV.</p>
      </div>

      {!cv && (
        <form className="tailor-form" onSubmit={run}>
          <input type="hidden" name="job_id" value={jobId} />
          <label className="tailor-file">
            <span>Your CV (PDF or Word .docx, up to 5 MB)</span>
            <input name="cv" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required disabled={pending} />
          </label>
          <button className="btn sun" type="submit" disabled={pending}>{pending ? "Tailoring your CV…" : "Tailor my CV"}</button>
          {pending && <p className="note" role="status">Reading your CV and matching it to the job. This usually takes 20 to 40 seconds.</p>}
          {error && <p className="err" role="alert">{error}</p>}
          <p className="note">Your CV is read once to create your tailored version and is not saved on our site.</p>
        </form>
      )}

      {cv && (
        <div className="tailor-out">
          <div className="tailor-side">
            {cv.matched.length > 0 && (<><h3>What already matches</h3><ul className="ticks">{cv.matched.map((m, i) => <li key={i}>{m}</li>)}</ul></>)}
            {cv.missing.length > 0 && (<><h3>Worth adding, if true</h3><ul className="gaps">{cv.missing.map((m, i) => <li key={i}>{m}</li>)}</ul></>)}
            {cv.tips.length > 0 && (<><h3>Tips</h3><ul>{cv.tips.map((m, i) => <li key={i}>{m}</li>)}</ul></>)}
            <div className="tailor-actions">
              <button className="btn blue" type="button" onClick={download} disabled={busy}>Download PDF</button>
              {canApply && <button className="btn sun" type="button" data-gate="" data-job={jobId} data-mjc={mjc ? "1" : undefined} onClick={useToApply} disabled={busy}>Apply with this CV</button>}
              <button className="btn ghost small" type="button" onClick={() => { setCv(null); setError(""); }}>Start again</button>
            </div>
            {error && <p className="err" role="alert">{error}</p>}
            <p className="note">Check every detail before you send it. The AI can make mistakes.</p>
            <WhatsAppFollow card text="Your CV is ready for more jobs like this. Follow myjobsconnect on WhatsApp to get them the moment they're posted." />
          </div>

          <div>
            <article className="cvprev" aria-label="Your tailored CV">
              <h3 className="cv-name">{cv.name}</h3>
              {cv.headline && <p className="cv-head">{cv.headline}</p>}
              {cv.contact.length > 0 && <p className="cv-contact">{cv.contact.join("  |  ")}</p>}
              {cv.summary && (<><h4>Profile</h4><p>{cv.summary}</p></>)}
              {cv.skills.length > 0 && (<><h4>Key skills</h4><p>{cv.skills.join("  •  ")}</p></>)}
              {cv.experience.length > 0 && (<><h4>Experience</h4>{cv.experience.map((e, i) => (
                <div className="cv-item" key={i}>
                  <div className="cv-row"><strong>{e.role}</strong><span>{e.dates}</span></div>
                  <div className="cv-sub">{[e.organisation, e.location].filter(Boolean).join(", ")}</div>
                  <ul>{e.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
                </div>
              ))}</>)}
              {cv.education.length > 0 && (<><h4>Education</h4>{cv.education.map((e, i) => (
                <div className="cv-item" key={i}>
                  <div className="cv-row"><strong>{e.qualification}</strong><span>{e.dates}</span></div>
                  <div className="cv-sub">{e.institution}</div>
                </div>
              ))}</>)}
              {cv.certifications.length > 0 && (<><h4>Certifications</h4><ul>{cv.certifications.map((c, i) => <li key={i}>{c}</li>)}</ul></>)}
              {cv.extras.map((x, i) => (<div key={i}><h4>{x.heading}</h4><ul>{x.items.map((it, j) => <li key={j}>{it}</li>)}</ul></div>))}
            </article>

            <h3 style={{ marginTop: 20 }}>Cover letter</h3>
            <textarea className="cv-letter" value={letter} onChange={(e) => setLetter(e.target.value)} rows={12} maxLength={2000} aria-label="Cover letter" />
            <div className="tailor-actions">
              <button className="btn ghost small" type="button" onClick={copyLetter}>Copy cover letter</button>
              {msg && <span className="note" role="status" style={{ margin: 0 }}>{msg}</span>}
            </div>
            {canApply && <p className="note">“Apply with this CV” attaches the PDF and adds this letter as your note.</p>}
          </div>
        </div>
      )}
    </section>
  );
}
