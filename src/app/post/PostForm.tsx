"use client";
import { useActionState } from "react";
import { CITIES, INDUSTRIES, JOB_TYPES, LEVELS } from "@/lib/jobs";
import { postJob, type PostState } from "./actions";

export default function PostForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<PostState, FormData>(postJob, {});
  return (
    <form action={action}>
      <div className="grid2">
        <div className="fld full"><label htmlFor="title">Job title *</label><input id="title" name="title" required maxLength={90} placeholder="e.g. Sales Manager" /></div>
        <div className="fld"><label htmlFor="company">Company name *</label><input id="company" name="company" required maxLength={70} /></div>
        <div className="fld"><label htmlFor="contact_email">Contact email *</label><input id="contact_email" name="contact_email" type="email" required defaultValue={email} /></div>
        <div className="fld"><label htmlFor="industry">Industry *</label><select id="industry" name="industry" required defaultValue=""><option value="" disabled>Choose…</option>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</select></div>
        <div className="fld"><label htmlFor="city">Location *</label><select id="city" name="city" required defaultValue=""><option value="" disabled>Choose…</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div className="fld"><label htmlFor="job_type">Job type</label><select id="job_type" name="job_type">{JOB_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="fld"><label htmlFor="level">Experience</label><select id="level" name="level" defaultValue="Mid level">{LEVELS.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="fld"><label htmlFor="salary_min">Monthly salary from (₦)</label><input id="salary_min" name="salary_min" inputMode="numeric" placeholder="200000" /></div>
        <div className="fld"><label htmlFor="salary_max">Monthly salary to (₦)</label><input id="salary_max" name="salary_max" inputMode="numeric" placeholder="300000" /></div>
        <div className="fld full"><label htmlFor="description">Job description *</label><textarea id="description" name="description" required minLength={30} maxLength={5000} placeholder="What the role involves and who you're looking for." /></div>
        <div className="fld full"><label htmlFor="requirements">Requirements (one per line)</label><textarea id="requirements" name="requirements" maxLength={2000} style={{ minHeight: 100 }} /></div>
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <p className="note">Jobs stay up for 30 days. Candidates apply on myjobsconnect and you see their CVs under My jobs. Asking candidates for money is not allowed.</p>
      <button className="btn green" type="submit" disabled={pending}>{pending ? "Publishing…" : "Publish job"}</button>
    </form>
  );
}
