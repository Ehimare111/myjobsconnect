"use client";
import { useState, useTransition } from "react";
import JobForm from "@/components/JobForm";
import { endOfLagosDay, type Job } from "@/lib/jobs";
import type { JobDraft } from "@/lib/jobExtract";
import { readAdvert, readAdvertLink, saveJob } from "../../actions";

// Used when a pasted advert names no company or application email.
const DEFAULT_COMPANY = "Medal consult";
const DEFAULT_EMAIL = "medalconsulting.ng@gmail.com";

export default function NewJobForm({ industries, email }: { industries: string[]; email: string }) {
  const [advert, setAdvert] = useState("");
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState<"" | "text" | "link">("");
  const [job, setJob] = useState<Partial<Job>>({});
  const [version, setVersion] = useState(0);
  const [msg, setMsg] = useState<{ error?: string; ok?: string }>({});
  const [pending, start] = useTransition();
  // Two ways to publish: applications by email, or straight to the employer's own application page.
  const [mode, setMode] = useState<"email" | "link">("email");

  // Puts what the AI read into the form. sourceUrl is the page it came from, used as the application link.
  const applyDraft = (d: JobDraft, sourceUrl?: string) => {
    const applyUrl = d.apply_url || sourceUrl || "";
    setJob({
      title: d.title, company: d.company || DEFAULT_COMPANY, contact_email: d.contact_email || DEFAULT_EMAIL, contact_phone: d.contact_phone || null, apply_url: applyUrl || null,
      industry: d.industry, city: d.city, street_address: d.street_address || null, town: d.town || null, state: d.state || null, job_type: d.job_type, level: d.level,
      salary_min: d.salary_min, salary_max: d.salary_max, description: d.description, requirements: d.requirements,
      ...(d.closing_date ? { expires_at: endOfLagosDay(d.closing_date) } : {}),
    });
    if (applyUrl) setMode("link");
    setVersion((v) => v + 1);
    const missing = [!d.company && `company name (set to ${DEFAULT_COMPANY})`, !d.contact_email && !applyUrl && `contact email (set to ${DEFAULT_EMAIL})`, !d.contact_phone && "phone number", !applyUrl && mode === "link" && "application link", !d.closing_date && "closing date (set to 30 days)"].filter(Boolean);
    setMsg({ ok: `Form filled in${sourceUrl ? " from the link" : ""}. Check it before publishing.${missing.length ? ` Not in the advert: ${missing.join(", ")}.` : ""}` });
  };

  const fill = () => start(async () => {
    setMsg({}); setBusy("text");
    const res = await readAdvert(advert);
    setBusy("");
    if (!res.draft) return setMsg({ error: res.error });
    applyDraft(res.draft);
  });

  const fillFromLink = () => start(async () => {
    setMsg({}); setBusy("link");
    const res = await readAdvertLink(link);
    setBusy("");
    if (!res.draft) return setMsg({ error: res.error });
    applyDraft(res.draft, res.url);
  });

  return (
    <>
      <div className="modes" role="radiogroup" aria-label="How applicants apply">
        <button type="button" role="radio" aria-checked={mode === "email"} className={mode === "email" ? "on" : ""} onClick={() => setMode("email")}>
          <strong>Email applications</strong><span>Applicants send their CV to the contact email.</span>
        </button>
        <button type="button" role="radio" aria-checked={mode === "link"} className={mode === "link" ? "on" : ""} onClick={() => setMode("link")}>
          <strong>Application link only</strong><span>Apply opens the employer&apos;s application page. No form or email on this site.</span>
        </button>
      </div>
      <div className="statsbox">
        <h2>Paste a link</h2>
        <p className="co">Paste the link to a job advert on a company careers page, government portal or job site, and the form fills itself in. The link becomes the application link. (LinkedIn and Indeed block this: copy and paste their text below instead.)</p>
        <div className="linkrow">
          <input type="url" inputMode="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://company.com/careers/accountant" aria-label="Job advert link" />
          <button className="btn blue" type="button" onClick={fillFromLink} disabled={pending || !/^https?:\/\/\S+\.\S+/i.test(link.trim())}>{busy === "link" ? "Reading the page…" : "Read the link"}</button>
        </div>
        <h2 style={{ marginTop: 22 }}>Or paste the advert text</h2>
        <p className="co">Paste an advert from WhatsApp, email, a newspaper or a website, and the form below fills itself in.</p>
        <textarea value={advert} onChange={(e) => setAdvert(e.target.value)} rows={8} maxLength={12000} aria-label="Job advert"
          placeholder="e.g. VACANCY: Accountant needed at ABC Ltd, Lagos. Salary ₦250,000 monthly. Requirements: B.Sc Accounting, ICAN... Send CV to jobs@abc.com before 20th December." style={{ width: "100%", minHeight: 160 }} />
        <div className="acts" style={{ marginTop: 10 }}>
          <button className="btn blue" type="button" onClick={fill} disabled={pending || advert.trim().length < 40}>{busy === "text" ? "Reading the advert…" : "Fill the form"}</button>
          {advert && !pending && <button className="btn ghost" type="button" onClick={() => setAdvert("")}>Clear</button>}
        </div>
        {msg.error && <p className="err" role="alert">{msg.error}</p>}
        {msg.ok && <div className="ok" role="status" style={{ marginTop: 10 }}>{msg.ok}</div>}
      </div>
      <JobForm admin key={version} action={saveJob} industries={industries} job={job} email={email} submitLabel="Publish job" pendingLabel="Publishing…" link={mode === "link" ? "required" : undefined} salaryOptional />
    </>
  );
}
