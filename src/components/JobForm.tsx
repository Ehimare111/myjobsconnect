"use client";
import { useActionState } from "react";
import { CITIES, INDUSTRIES, JOB_TYPES, LEVELS, type Job } from "@/lib/jobs";

export type FormState = { error?: string; ok?: string };
type Props = {
  action: (s: FormState, f: FormData) => Promise<FormState>;
  job?: Partial<Job>;
  email?: string;
  submitLabel: string;
  pendingLabel?: string;
  note?: React.ReactNode;
};

export default function JobForm({ action, job = {}, email = "", submitLabel, pendingLabel = "Saving…", note }: Props) {
  const [state, run, pending] = useActionState<FormState, FormData>(action, {});
  return (
    <form action={run}>
      {job.id && <input type="hidden" name="id" value={job.id} />}
      <div className="grid2">
        <div className="fld full"><label htmlFor="title">Job title *</label><input id="title" name="title" required maxLength={90} defaultValue={job.title} placeholder="e.g. Sales Manager" /></div>
        <div className="fld"><label htmlFor="company">Company name *</label><input id="company" name="company" required maxLength={70} defaultValue={job.company} /></div>
        <div className="fld"><label htmlFor="contact_email">Contact email *</label><input id="contact_email" name="contact_email" type="email" required defaultValue={job.contact_email ?? email} /></div>
        <div className="fld"><label htmlFor="industry">Industry *</label><select id="industry" name="industry" required defaultValue={job.industry ?? ""}><option value="" disabled>Choose…</option>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</select></div>
        <div className="fld"><label htmlFor="city">Location *</label><select id="city" name="city" required defaultValue={job.city ?? ""}><option value="" disabled>Choose…</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div className="fld"><label htmlFor="job_type">Job type</label><select id="job_type" name="job_type" defaultValue={job.job_type ?? "Full-time"}>{JOB_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="fld"><label htmlFor="level">Experience</label><select id="level" name="level" defaultValue={job.level ?? "Mid level"}>{LEVELS.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="fld"><label htmlFor="salary_min">Monthly salary from (₦)</label><input id="salary_min" name="salary_min" inputMode="numeric" placeholder="200000" defaultValue={job.salary_min ?? ""} /></div>
        <div className="fld"><label htmlFor="salary_max">Monthly salary to (₦)</label><input id="salary_max" name="salary_max" inputMode="numeric" placeholder="300000" defaultValue={job.salary_max ?? ""} /></div>
        <div className="fld full"><label htmlFor="description">Job description *</label><textarea id="description" name="description" required minLength={30} maxLength={5000} defaultValue={job.description} placeholder="What the role involves and who you're looking for." /></div>
        <div className="fld full"><label htmlFor="requirements">Requirements (one per line)</label><textarea id="requirements" name="requirements" maxLength={2000} style={{ minHeight: 100 }} defaultValue={(job.requirements ?? []).join("\n")} /></div>
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      {state.ok && <div className="ok" role="status">{state.ok}</div>}
      {note}
      <button className="btn green" type="submit" disabled={pending} style={{ marginTop: 12 }}>{pending ? pendingLabel : submitLabel}</button>
    </form>
  );
}
