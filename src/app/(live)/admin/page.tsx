import { allRows } from "@/lib/allRows";
import Link from "next/link";
import Form from "next/form";
import { daysAgo, isFeatured, shareSummary, type Job } from "@/lib/jobs";
import { requireAdmin } from "@/lib/admin";
import StatusButtons from "./StatusButtons";
import AdminShare from "./AdminShare";
import { SITE_URL } from "@/lib/jobPosting";
import SiteStatsForm from "./SiteStatsForm";
import GoogleIndexButton from "./GoogleIndexButton";
import { googleIndexingReady } from "@/lib/googleIndexing";

const PER = 50;

export default async function AdminJobs({ searchParams }: PageProps<"/admin">) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const q = (typeof sp.q === "string" ? sp.q : "").slice(0, 80);
  const status = typeof sp.status === "string" && ["live", "closed", "hidden"].includes(sp.status) ? sp.status : "";
  const page = Math.max(1, parseInt(typeof sp.page === "string" ? sp.page : "") || 1);

  let query = supabase.from("jobs").select("*, applications(count)", { count: "exact" }).order("created_at", { ascending: false });
  const safeQ = q.replace(/[%_,().*\\]/g, " ").trim();
  if (safeQ) query = query.or(`title.ilike.%${safeQ}%,company.ilike.%${safeQ}%,contact_email.ilike.%${safeQ}%`);
  if (status) query = query.eq("status", status);
  // From Accounts: only the jobs one employer account posted.
  const employer = typeof sp.employer === "string" && /^[0-9a-f-]{36}$/i.test(sp.employer) ? sp.employer : "";
  if (employer) query = query.eq("employer_id", employer);
  const who = typeof sp.who === "string" ? sp.who.slice(0, 120) : "";
  // From Industries: only the jobs in one industry.
  const industry = typeof sp.industry === "string" ? sp.industry.trim().slice(0, 60) : "";
  if (industry) query = query.eq("industry", industry);
  const now = new Date().toISOString();
  const [{ data, count }, live, apps, users, stats, facets, clicksTotal, bySource, cvOffer] = await Promise.all([
    query.range((page - 1) * PER, page * PER - 1),
    supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "live"),
    supabase.from("applications").select("id", { count: "exact", head: true }),
    supabase.rpc("admin_list_users"),
    supabase.from("site_stats").select("*").eq("id", 1).maybeSingle(),
    supabase.from("jobs").select("company, created_at").eq("status", "live").gt("expires_at", now),
    supabase.from("talent_applies").select("id", { count: "exact", head: true }),
    supabase.rpc("admin_applies_by_source"),
    supabase.rpc("admin_cv_offer_stats"),
  ]);
  // Apply clicks and CV applications by where the visitor came from (empty until the 0023 SQL is run).
  const sources = (bySource.data ?? []) as { source: string | null; clicks: number; applications: number }[];
  // WhatsApp Channel invites: times seen and button taps per placement, under places starting "channel-".
  // The other places are the old CV revamp offers, which are no longer shown.
  const offerRows = (cvOffer.data ?? []) as { place: string; shown: number; taps: number; shown_7d: number; taps_7d: number }[];
  const cvRows = offerRows.filter((r) => !r.place.startsWith("channel-"));
  const channelRows = offerRows.filter((r) => r.place.startsWith("channel-"));
  const CV_PLACES: Record<string, string> = { "apply-popup": "Popup after the Apply details form (old)", "apply-gate": "Link in the Apply details form", "job-page": "Job page card", "apply-form": "Email apply form", "past-questions": "Past questions pages", home: "Home page", download: "After a PDF download", banner: "Red bar on job, blog and past questions pages" };
  const CHANNEL_PLACES: Record<string, string> = { "channel-apply": "Popup after the Apply details form", "channel-application": "Popup after sending a CV application", "channel-download": "Popup after a PDF download", "channel-banner": "Green bar on job, blog and past questions pages", "channel-gate": "Link in the Apply details form", "channel-home": "Home page card", "channel-job-page": "Job page card", "channel-apply-form": "Card in the email apply form", "channel-applied": "Card after sending a CV application", "channel-past-questions": "Past questions pages card", "channel-download-card": "Card after a PDF download" };
  const liveJobs = facets.data ?? [];
  const dayAgo = new Date(now).getTime() - 86_400_000;
  const actual = {
    open_jobs: liveJobs.length,
    employers: new Set(liveJobs.map((j) => j.company)).size,
    added_today: liveJobs.filter((j) => new Date(j.created_at).getTime() > dayAgo).length,
  };
  const jobs = (data ?? []) as (Job & { applications: { count: number }[] })[];
  const total = count ?? 0;
  // Apply clicks per job (from the "Before you apply" form). Link-only jobs get no on-site
  // applications, so clicks are the only measure of interest for them.
  const { data: clickRows } = jobs.length
    ? await allRows<{ job_id: string }>((f, t) => supabase.from("talent_applies").select("job_id").in("job_id", jobs.map((j) => j.id)).order("id").range(f, t))
    : { data: [] };
  const clicks = new Map<string, number>();
  for (const r of clickRows ?? []) clicks.set(r.job_id, (clicks.get(r.job_id) ?? 0) + 1);
  // Clicks on API (partner) jobs: they have no job of ours, so group them by the job's name.
  const { data: apiRows } = await allRows<{ job: string | null }>((f, t) => supabase.from("talent_applies").select("job").like("job", "%(partner)").order("id", { ascending: false }).range(f, t));
  const apiClicks = new Map<string, number>();
  for (const r of apiRows ?? []) { const name = String(r.job ?? "").replace(/ \(partner\)$/, ""); apiClicks.set(name, (apiClicks.get(name) ?? 0) + 1); }
  const apiTop = [...apiClicks].sort((a, b) => b[1] - a[1]).slice(0, 30);
  const link = (p: number) => `/admin?${new URLSearchParams({ ...(q && { q }), ...(status && { status }), ...(employer && { employer, who }), ...(industry && { industry }), ...(p > 1 && { page: String(p) }) })}`;

  return (
    <>
      <div className="figs">
        <div><strong>{live.count ?? 0}</strong>live jobs</div>
        <div><strong>{apps.count ?? 0}</strong>email applications</div>
        <div><strong>{clicksTotal.count ?? 0}</strong>Data submissions</div>
        <div><strong>{apiRows?.length ?? 0}</strong>API data submissions</div>
        <div><strong>{users.data?.length ?? 0}</strong>accounts</div>
      </div>
      {page === 1 && !q && !status && !employer && !industry && <SiteStatsForm stats={stats.data} actual={actual} />}
      {page === 1 && !q && !status && !employer && !industry && <GoogleIndexButton ready={googleIndexingReady()} />}
      {page === 1 && !q && !status && !employer && !industry && !bySource.error && (
        <section style={{ margin: "20px 0" }}>
          <h2 style={{ fontSize: 20, marginBottom: 4 }}>Where applicants come from</h2>
          <p className="co" style={{ marginTop: 0 }}>The site or link each visitor arrived from. A later direct visit keeps their earlier source. &ldquo;Before tracking&rdquo; is everything recorded before source tracking began.</p>
          {sources.length ? (
            <table className="table stack">
              <thead><tr><th>Source</th><th>Data submissions (Apply clicks)</th><th>Email applications</th></tr></thead>
              <tbody>{sources.map((r) => {
                const name = r.source === null ? "Before tracking" : r.source === "x" ? "X (Twitter)" : r.source[0].toUpperCase() + r.source.slice(1);
                return <tr key={r.source ?? ""}><td data-l="Source">{name}</td><td data-l="Data submissions">{r.clicks}</td><td data-l="Email applications">{r.applications}</td></tr>;
              })}</tbody>
            </table>
          ) : <p className="co">No applications yet.</p>}
        </section>
      )}
      {page === 1 && !q && !status && !employer && !industry && !cvOffer.error && (<>
        <section style={{ margin: "20px 0" }}>
          <h2 style={{ fontSize: 20, marginBottom: 4 }}>WhatsApp Channel invites</h2>
          <p className="co" style={{ marginTop: 0 }}>How many people tapped to join your WhatsApp Channel, by where they saw the invite. Only the popups and the green bar count how often they were seen, so only they have a tap rate. Your own browser isn&apos;t counted.</p>
          <OfferTable rows={channelRows} names={CHANNEL_PLACES} empty="No views yet." />
        </section>
        <section style={{ margin: "20px 0" }}>
          <h2 style={{ fontSize: 20, marginBottom: 4 }}>Old CV revamp offer taps</h2>
          <p className="co" style={{ marginTop: 0 }}>Taps on the ₦1,000 CV revamp offers before WhatsApp Channel invites replaced them. Kept for your records.</p>
          <OfferTable rows={cvRows} names={CV_PLACES} empty="No taps yet." />
        </section>
      </>)}
      {employer && (
        <div className="ok" style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
          <span>Showing only the jobs posted by <strong>{who || "this employer"}</strong>.</span>
          <span><Link href="/admin/accounts">← Back to accounts</Link> · <Link href="/admin">Show all jobs</Link></span>
        </div>
      )}
      {industry && (
        <div className="ok" style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
          <span>Showing only jobs in <strong>{industry}</strong>.</span>
          <span><Link href="/admin/industries">← Back to industries</Link> · <Link href="/admin">Show all jobs</Link></span>
        </div>
      )}
      <Form action="/admin" className="toolbar">
        {employer && <><input type="hidden" name="employer" value={employer} /><input type="hidden" name="who" value={who} /></>}
        {industry && <input type="hidden" name="industry" value={industry} />}
        <input name="q" type="search" defaultValue={q} placeholder="Search title, company or email" aria-label="Search jobs" />
        <select name="status" defaultValue={status} aria-label="Status">
          <option value="">All statuses</option><option value="live">Live</option><option value="closed">Closed</option><option value="hidden">Hidden</option>
        </select>
        <button className="btn blue" type="submit">Search</button>
      </Form>
      <p className="co">{total} {total === 1 ? "job" : "jobs"}</p>
      <div className="scroll">
        <table className="table stack">
          <thead><tr><th>Job</th><th>Status</th><th>Applicants</th><th>Data submissions</th><th>Posted</th><th>Actions</th></tr></thead>
          <tbody>
            {jobs.map((j) => {
              const expired = j.status === "live" && new Date(j.expires_at) < new Date();
              return (
                <tr key={j.id}>
                  <td data-l="Job"><Link href={`/admin/jobs/${j.id}`}><strong>{j.title}</strong></Link><div className="co">{j.company} · {j.city} · {j.contact_email}</div></td>
                  <td data-l="Status"><span className={`status ${j.status === "live" && !expired ? "live" : ""}`}>{expired ? "Expired" : j.status[0].toUpperCase() + j.status.slice(1)}</span>{isFeatured(j) && !expired && <> <span className="tag feat">★ Featured</span></>}</td>
                  <td data-l="Applicants">{j.apply_url ? <span className="co" title="Applicants apply on the employer's website">On employer site</span> : j.applications?.[0]?.count ?? 0}</td>
                  <td data-l="Data submissions">{clicks.get(j.id) ?? 0}</td>
                  <td data-l="Posted" style={{ whiteSpace: "nowrap" }}>{daysAgo(j.created_at)}</td>
                  <td data-l="Actions"><div className="acts"><Link className="btn ghost small" href={`/admin/jobs/${j.id}`}>Edit</Link><StatusButtons job={j} /><AdminShare url={`${SITE_URL}/jobs/${j.id}`} title={`${j.title} at ${j.company}, ${j.city}`} summary={shareSummary(j).long} short={shareSummary(j).short} /></div></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {!jobs.length && <div className="empty">No jobs match.</div>}
      {page === 1 && !q && !status && !employer && !industry && (
        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, marginBottom: 4 }}>API data submissions ({apiRows?.length ?? 0})</h2>
          <p className="co" style={{ marginTop: 0 }}>Clicks on jobs from Jooble, Careerjet, JSearch and Active Jobs DB. People apply on the job site itself. See who in <Link href="/admin/talent">Applicants list</Link>.</p>
          {apiTop.length ? (
            <table className="table stack">
              <thead><tr><th>API job</th><th>Data submissions</th></tr></thead>
              <tbody>{apiTop.map(([name, n]) => <tr key={name}><td data-l="API job">{name}</td><td data-l="Data submissions">{n}</td></tr>)}</tbody>
            </table>
          ) : <p className="co">No clicks on API jobs yet.</p>}
        </section>
      )}
      {total > PER && (
        <div className="pager">
          {page > 1 && <Link className="btn ghost" href={link(page - 1)}>Previous</Link>}
          <span style={{ alignSelf: "center" }}>Page {page} of {Math.ceil(total / PER)}</span>
          {page * PER < total && <Link className="btn ghost" href={link(page + 1)}>Next</Link>}
        </div>
      )}
    </>
  );
}

/** Views and taps per placement, for the WhatsApp Channel invites and the old CV revamp offers. */
function OfferTable({ rows, names, empty }: { rows: { place: string; shown: number; taps: number; taps_7d: number }[]; names: Record<string, string>; empty: string }) {
  if (!rows.length) return <p className="co">{empty}</p>;
  return (
    <table className="table stack">
      <thead><tr><th>Where</th><th>Taps, last 7 days</th><th>Taps, all time</th><th>Seen, all time</th><th>Tap rate</th></tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r.place}>
          <td data-l="Where">{names[r.place] ?? r.place}</td>
          <td data-l="Taps, last 7 days">{r.taps_7d}</td>
          <td data-l="Taps, all time">{r.taps}</td>
          <td data-l="Seen, all time">{r.shown || "–"}</td>
          <td data-l="Tap rate">{r.shown ? `${Math.round((r.taps / r.shown) * 100)}%` : "–"}</td>
        </tr>
      ))}</tbody>
    </table>
  );
}
