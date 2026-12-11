"use client";
import { useActionState, useState } from "react";
import ExpandJob from "@/components/ExpandJob";
import { addDays, CITIES, CITY_INFO, cityLabel, JOB_TYPES, NG_STATES, lagosDay, LEVELS, MAX_OPEN_DAYS, type Job } from "@/lib/jobs";

export type FormState = { error?: string; ok?: string };
type Props = {
  action: (s: FormState, f: FormData) => Promise<FormState>;
  job?: Partial<Job>;
  industries: string[];
  email?: string;
  submitLabel: string;
  pendingLabel?: string;
  note?: React.ReactNode;
  /** Admin only: show an application link field, optional or required. */
  link?: "optional" | "required";
  /** Admin only: the salary may be left out. Employers must always give one. */
  salaryOptional?: boolean;
  /** Admin only: show the "Expand this job with AI" button. */
  admin?: boolean;
};

export default function JobForm({ action, industries, job = {}, email = "", submitLabel, pendingLabel = "Saving…", note, link, salaryOptional = false, admin }: Props) {
  const [state, run, pending] = useActionState<FormState, FormData>(action, {});
  const [city, setCity] = useState(job.city ?? "");
  // The postal code follows the location, but can be typed over.
  const [postcode, setPostcode] = useState(job.postal_code ?? CITY_INFO[job.city ?? ""]?.postcode ?? "");
  const today = lagosDay();
  const current = job.expires_at ? lagosDay(job.expires_at) : "";
  const closes = current && current >= today ? current : addDays(today, 30);
  return (
    <form action={run}>
      {job.id && <input type="hidden" name="id" value={job.id} />}
      <div className="grid2">
        <div className="fld full"><label htmlFor="title">Job title *</label><input id="title" name="title" required maxLength={90} defaultValue={job.title} placeholder="e.g. Sales Manager" /></div>
        <div className="fld"><label htmlFor="company">Company name *</label><input id="company" name="company" required maxLength={70} defaultValue={job.company} /></div>
        {link === "required" ? (
          // Link-only jobs take no applications on this site, so the email is kept only to satisfy the database.
          <input type="hidden" name="contact_email" value={job.contact_email || email || "medalconsulting.ng@gmail.com"} />
        ) : (
          <div className="fld"><label htmlFor="contact_email">Contact email *</label><input id="contact_email" name="contact_email" type="email" required defaultValue={job.contact_email ?? email} /></div>
        )}
        <div className="fld"><label htmlFor="contact_phone">Contact phone</label><input id="contact_phone" name="contact_phone" type="tel" inputMode="tel" maxLength={20} placeholder="e.g. 0803 123 4567" defaultValue={job.contact_phone ?? ""} /><small className="co">Optional. Shown to candidates only after they apply.</small>{job.contact_phone && <input type="hidden" name="had_phone" value="1" />}</div>
        {link && (
          <div className="fld full"><label htmlFor="apply_url">Application link{link === "required" ? " *" : " (optional)"}</label>
            <input id="apply_url" name="apply_url" type="url" inputMode="url" maxLength={500} required={link === "required"} placeholder="https://company.com/careers/apply" defaultValue={job.apply_url ?? ""} />
            <small className="co">{link === "required" ? "Clicking Apply on the job page opens this link." : "If set, clicking Apply opens this link instead of the application form."}</small>
            {link === "required" && <input type="hidden" name="link_required" value="1" />}
            {job.apply_url && <input type="hidden" name="had_link" value="1" />}
          </div>
        )}
        <div className="fld"><label htmlFor="industry">Industry *</label><select id="industry" name="industry" required defaultValue={job.industry ?? ""}><option value="" disabled>Choose…</option>{industries.map((i) => <option key={i}>{i}</option>)}</select></div>
        <div className="fld"><label htmlFor="city">Location *</label><select id="city" name="city" required value={city} onChange={(e) => { setCity(e.target.value); setPostcode(CITY_INFO[e.target.value]?.postcode ?? ""); }}><option value="" disabled>Choose…</option>{CITIES.map((c) => <option key={c} value={c}>{cityLabel(c)}</option>)}</select></div>
        {city !== "Remote" && (
          <div className="fld"><label htmlFor="postal_code">Postal code</label><input id="postal_code" name="postal_code" inputMode="numeric" pattern="\d{6}" maxLength={6} placeholder="e.g. 100001" value={postcode} onChange={(e) => setPostcode(e.target.value.replace(/\D/g, ""))} />
            <small className="co">Filled in from the location. Change it if the job is in a different area.</small>
            {job.postal_code && <input type="hidden" name="had_postcode" value="1" />}
          </div>
        )}
        <div className="fld full"><label htmlFor="street_address">Office address (optional)</label>
          <input id="street_address" name="street_address" maxLength={150} placeholder="e.g. 12 Allen Avenue, Ikeja" defaultValue={job.street_address ?? ""} />
          <small className="co">Where the job is based. Helps the job show up in Google job searches.</small>
          {(job.street_address || job.town || job.state) && <input type="hidden" name="had_address" value="1" />}
        </div>
        {city === "Other in Nigeria" && (
          <>
            <div className="fld"><label htmlFor="town">Town or city</label><input id="town" name="town" maxLength={60} placeholder="e.g. Asaba" defaultValue={job.town ?? ""} /></div>
            <div className="fld"><label htmlFor="state">State</label><select id="state" name="state" defaultValue={job.state ?? ""}><option value="">Choose…</option>{NG_STATES.map((st) => <option key={st}>{st}</option>)}</select></div>
          </>
        )}
        <div className="fld"><label htmlFor="job_type">Job type</label><select id="job_type" name="job_type" defaultValue={job.job_type ?? "Full-time"}>{JOB_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="fld"><label htmlFor="level">Experience</label><select id="level" name="level" defaultValue={job.level ?? "Mid level"}>{LEVELS.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="fld"><label htmlFor="salary_min">Monthly salary from (₦){salaryOptional ? " (optional)" : " *"}</label><input id="salary_min" name="salary_min" inputMode="numeric" required={!salaryOptional} placeholder="200000" defaultValue={job.salary_min ?? ""} /><small className="co">{salaryOptional ? "Admin posts may leave this out." : "Required. Jobs that show pay get more applicants."}</small></div>
        <div className="fld"><label htmlFor="salary_max">Monthly salary to (₦, optional)</label><input id="salary_max" name="salary_max" inputMode="numeric" placeholder="300000" defaultValue={job.salary_max ?? ""} /></div>
        <div className="fld"><label htmlFor="expires_on">Closing date *</label><input id="expires_on" name="expires_on" type="date" required min={today} max={addDays(today, MAX_OPEN_DAYS)} defaultValue={closes} /><small className="co">The last day to apply. The job comes down after this date.</small></div>
        {admin && <ExpandJob />}
        <div className="fld full"><label htmlFor="description">Job description *</label><textarea id="description" name="description" required minLength={30} maxLength={5000} defaultValue={job.description} placeholder="What the role involves and who you're looking for." /></div>
        <div className="fld full"><label htmlFor="requirements">Requirements (one per line)</label><textarea id="requirements" name="requirements" maxLength={2000} style={{ minHeight: 100 }} defaultValue={(job.requirements ?? []).join("\n")} /></div>
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      {state.ok && <div className="ok" role="status">{state.ok}</div>}
      {note}
      <button className="btn blue" type="submit" disabled={pending} style={{ marginTop: 12 }}>{pending ? pendingLabel : submitLabel}</button>
    </form>
  );
}
