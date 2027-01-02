import Link from "next/link";
import { notFound } from "next/navigation";
import JobForm from "@/components/JobForm";
import { closingDate, daysAgo, isFeatured, shareSummary, type Job } from "@/lib/jobs";
import { SITE_URL } from "@/lib/jobPosting";
import AdminShare from "../../AdminShare";
import { requireAdmin } from "@/lib/admin";
import { featureJob, saveJob } from "../../actions";
import StatusButtons from "../../StatusButtons";
import { getIndustries } from "@/lib/industries";
import { jobApplicants } from "@/lib/jobApplicants";

type Application = { id: string; name: string; email: string; phone: string | null; note: string | null; cv_path: string; created_at: string };

export default async function EditJob({ params, searchParams }: PageProps<"/admin/jobs/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from("jobs").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const job = data as Job;
  const { data: appsData } = await supabase.from("applications").select("*").eq("job_id", id).order("created_at", { ascending: false });
  const apps = (appsData ?? []) as Application[];
  const { count: clickCount } = await supabase.from("talent_applies").select("id", { count: "exact", head: true }).eq("job_id", id);
  const people = await jobApplicants(supabase, id);
  const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { timeZone: "Africa/Lagos", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const signed = apps.length ? (await supabase.storage.from("cvs").createSignedUrls(apps.map((a) => a.cv_path), 3600)).data ?? [] : [];
  const cvUrl = new Map(signed.map((s) => [s.path, s.signedUrl]));
  const created = (await searchParams).created;
  const share = shareSummary(job);
  const shareProps = { url: `${SITE_URL}/jobs/${job.id}`, title: `${job.title} at ${job.company}, ${job.city}`, summary: share.long, short: share.short };

  return (
    <div className="admin2">
      <div>
        <Link prefetch={false} className="back" href="/admin">← All jobs</Link>
        <h1>Edit job</h1>
        {created && (
          <div className="ok" style={{ marginBottom: 14, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
            <span>Job published. <Link prefetch={false} href={`/jobs/${job.id}`}>View it on the site</Link></span>
            <AdminShare {...shareProps} />
          </div>
        )}
        <JobForm admin action={saveJob} industries={await getIndustries()} job={job} submitLabel="Save changes" link="optional" salaryOptional />
      </div>
      <aside className="box" style={{ position: "static" }}>
        <p style={{ marginTop: 0 }}><span className={`status ${job.status === "live" ? "live" : ""}`}>{job.status[0].toUpperCase() + job.status.slice(1)}</span> · posted {daysAgo(job.created_at).toLowerCase()} · closes {closingDate(job.expires_at)}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", margin: "0 0 14px" }}>
          {job.status === "live" && new Date(job.expires_at) > new Date() && <Link prefetch={false} href={`/jobs/${job.id}`}>View on the site</Link>}
          <AdminShare {...shareProps} />
        </div>
        <StatusButtons job={job} back />
        <div style={{ borderTop: "1px solid var(--line)", margin: "14px 0", paddingTop: 12 }}>
          <h2 style={{ fontSize: 18, margin: "0 0 4px" }}>Featured</h2>
          <p className="co" style={{ margin: "0 0 8px" }}>
            {isFeatured(job)
              ? <>★ Pinned to the top of the job lists until {closingDate(job.featured_until!)}.</>
              : "Pin this job to the top of the home page and matching job pages, with a Featured badge."}
          </p>
          <div className="acts" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {[7, 14, 30].map((d) => (
              <form key={d} action={featureJob}><input type="hidden" name="id" value={job.id} /><input type="hidden" name="days" value={d} />
                <button className="btn ghost small" type="submit">{isFeatured(job) ? `Feature ${d} days from today` : `Feature for ${d} days`}</button></form>
            ))}
            {isFeatured(job) && (
              <form action={featureJob}><input type="hidden" name="id" value={job.id} /><input type="hidden" name="days" value={0} />
                <button className="btn ghost small" type="submit">Stop featuring</button></form>
            )}
          </div>
        </div>
        <h2 style={{ fontSize: 18, marginBottom: 6 }}>Data submissions ({people.length})</h2>
        <p className="co" style={{ margin: "0 0 6px" }}>
          People who left their details when clicking Apply on this job, newest first ({clickCount ?? 0} click{clickCount === 1 ? "" : "s"} in total).
          {people.length > 0 && <> <a href={`/admin/jobs/${job.id}/applicants`}>Download CSV</a></>}
        </p>
        {!people.length && <p className="co">No one yet.</p>}
        {people.length > 0 && (
          <div style={{ maxHeight: 480, overflowY: "auto", marginBottom: 18 }}>
            {people.map((p) => (
              <div key={p.email} style={{ borderTop: "1px solid var(--line)", padding: "8px 0" }}>
                <strong>{p.name}</strong> <span className="co">· {p.profession}{p.state ? ` · ${p.state}` : ""}</span>
                <div><a href={`mailto:${p.email}`}>{p.email}</a> · <a href={`tel:${p.phone.replace(/[^\d+]/g, "")}`}>{p.phone}</a></div>
                <div className="co" style={{ fontSize: 13 }}>{when(p.last)}{p.times > 1 ? ` · clicked Apply ${p.times} times` : ""}</div>
              </div>
            ))}
          </div>
        )}
        <h2 style={{ fontSize: 18, marginBottom: 6 }}>Email applications ({apps.length})</h2>
        {!apps.length && <p className="co">{job.apply_url ? "This job is link-only: people apply on the employer's website, so applications aren't sent here. Data submissions above show the interest." : "No applications yet."}</p>}
        {apps.map((a) => (
          <div key={a.id} style={{ borderTop: "1px solid var(--line)", padding: "10px 0" }}>
            <strong>{a.name}</strong> <span className="co">· {daysAgo(a.created_at)}</span>
            <div><a href={`mailto:${a.email}`}>{a.email}</a>{a.phone && ` · ${a.phone}`}</div>
            {a.note && <div className="co" style={{ whiteSpace: "pre-line" }}>{a.note}</div>}
            {cvUrl.get(a.cv_path) && <a href={cvUrl.get(a.cv_path) ?? undefined} target="_blank" rel="noreferrer">Download CV</a>}
          </div>
        ))}
      </aside>
    </div>
  );
}
