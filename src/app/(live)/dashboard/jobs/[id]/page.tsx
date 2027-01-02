import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import JobForm from "@/components/JobForm";
import { getIndustries } from "@/lib/industries";
import type { Job } from "@/lib/jobs";
import { createClient } from "@/lib/supabase/server";
import { updateMyJob } from "../../actions";

export const metadata: Metadata = { title: "Edit your job", robots: { index: false } };

export default async function EditMyJob({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=/dashboard/jobs/${id}`);
  const { data } = await supabase.from("jobs").select("*").eq("id", id).eq("employer_id", user.id).maybeSingle();
  if (!data) notFound();
  const job = data as Job;
  const saved = (await searchParams).saved;
  if (job.status === "hidden") {
    return (
      <div className="wrap form">
        <Link prefetch={false} className="back" href="/dashboard">← My jobs</Link>
        <h1>Edit your job</h1>
        <p className="err">This job was removed by our moderators, so it can&apos;t be edited. Please contact us if you think this is a mistake.</p>
      </div>
    );
  }
  return (
    <div className="wrap form">
      <Link prefetch={false} className="back" href="/dashboard">← My jobs</Link>
      <h1>Edit and repost your job</h1>
      {saved && <div className="ok" style={{ marginBottom: 14 }}>Saved. <Link prefetch={false} href={`/jobs/${job.id}`}>View your job</Link></div>}
      <p style={{ marginTop: 0 }}>Change anything below, choose a new closing date if it has expired, then save. Your job goes live again straight away.</p>
      <JobForm action={updateMyJob} job={job} industries={await getIndustries()} submitLabel="Save and repost" pendingLabel="Saving…"
        note={
          <label className="note" style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <input type="checkbox" name="repost" defaultChecked style={{ marginTop: 3 }} />
            <span>Repost as a new job, so it shows near the top of the job list again. (Works once every 3 days per job.)</span>
          </label>
        } />
    </div>
  );
}
