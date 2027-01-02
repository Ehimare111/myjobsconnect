import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SetupNotice from "@/components/SetupNotice";
import { daysAgo, type Job } from "@/lib/jobs";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import { signOut } from "../login/actions";
import { setStatus } from "./actions";

export const metadata: Metadata = { title: "My jobs" };

type Application = { id: string; job_id: string; name: string; email: string; phone: string | null; note: string | null; cv_path: string; created_at: string };

export default async function Dashboard() {
  if (!supabaseConfigured) return <SetupNotice />;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard");

  const { data: jobsData } = await supabase.from("jobs").select("*").eq("employer_id", user.id).order("created_at", { ascending: false });
  const jobs = (jobsData ?? []) as Job[];
  const { data: appsData } = jobs.length
    ? await supabase.from("applications").select("*").in("job_id", jobs.map((j) => j.id)).order("created_at", { ascending: false })
    : { data: [] };
  const apps = (appsData ?? []) as Application[];
  const signed = apps.length ? (await supabase.storage.from("cvs").createSignedUrls(apps.map((a) => a.cv_path), 3600)).data ?? [] : [];
  const cvUrl = new Map(signed.map((s) => [s.path, s.signedUrl]));

  return (
    <div className="wrap page" style={{ maxWidth: 1000 }}>
      <div className="bar">
        <h1 style={{ margin: 0 }}>My jobs</h1>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link prefetch={false} className="btn blue" href="/post">Post a new job</Link>
          <form action={signOut}><button className="btn ghost">Sign out</button></form>
        </div>
      </div>
      <p className="co">Signed in as {user.email}</p>
      {!jobs.length && <div className="empty">You haven&apos;t posted any jobs yet.<br /><br /><Link prefetch={false} className="btn blue" href="/post">Post your first job</Link></div>}
      {jobs.map((j) => {
        const mine = apps.filter((a) => a.job_id === j.id);
        const expired = new Date(j.expires_at) < new Date();
        const label = j.status === "hidden" ? "Removed by moderators" : j.status === "closed" ? "Closed" : expired ? "Expired" : "Live";
        return (
          <section className="dash-job" key={j.id}>
            <header>
              <div>
                <h3>{label === "Live" ? <Link prefetch={false} href={`/jobs/${j.id}`}>{j.title}</Link> : j.title}</h3>
                <div className="co">{j.city} · posted {daysAgo(j.created_at).toLowerCase()} · {mine.length} {mine.length === 1 ? "applicant" : "applicants"}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <span className={`status ${label === "Live" ? "live" : ""}`}>{label}</span>
                {j.status !== "hidden" && <Link prefetch={false} className="btn blue small" href={`/dashboard/jobs/${j.id}`}>Edit / repost</Link>}
                {j.status !== "hidden" && (
                  <form action={setStatus}>
                    <input type="hidden" name="id" value={j.id} />
                    <input type="hidden" name="status" value={label === "Live" ? "closed" : "live"} />
                    <button className="btn ghost small">{label === "Live" ? "Close job" : "Re-open for 30 days"}</button>
                  </form>
                )}
              </div>
            </header>
            {mine.length > 0 && (
              <div className="scroll" style={{ marginTop: 10 }}>
                <table className="table">
                  <thead><tr><th>Applicant</th><th>Contact</th><th>Applied</th><th>CV</th></tr></thead>
                  <tbody>
                    {mine.map((a) => (
                      <tr key={a.id}>
                        <td><strong>{a.name}</strong>{a.note && <div className="co" style={{ whiteSpace: "pre-line" }}>{a.note}</div>}</td>
                        <td><a href={`mailto:${a.email}`}>{a.email}</a>{a.phone && <div>{a.phone}</div>}</td>
                        <td style={{ whiteSpace: "nowrap" }}>{daysAgo(a.created_at)}</td>
                        <td>{cvUrl.get(a.cv_path) ? <a href={cvUrl.get(a.cv_path) ?? undefined} target="_blank" rel="noreferrer">Download</a> : "Unavailable"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
