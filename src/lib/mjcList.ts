import type { SupabaseClient } from "@supabase/supabase-js";
import { allRows } from "@/lib/allRows";
import { isMjcJob } from "@/lib/mjc";

export type MjcPerson = { name: string; email: string; phone: string; profession: string; state: string | null; first: string; last: string; jobs: { id: string; title: string; when: string }[] };
type Raw = { created_at: string; job_id: string; talent: { name: string; email: string; phone: string; profession: string; state?: string | null } | null };

/** Everyone who left their details when applying for an MJC Recruitment job, one entry per person, most recent first. */
export async function mjcList(supabase: SupabaseClient): Promise<{ people: MjcPerson[]; jobCount: number }> {
  const { data: jobs } = await allRows<{ id: string; title: string; company: string; industry: string; city: string; state: string | null }>((f, t) => supabase.from("jobs").select("id, title, company, industry, city, state").order("id").range(f, t));
  const mjcJobs = new Map(jobs.filter((j) => isMjcJob(j)).map((j) => [j.id as string, `${j.title} at ${j.company}`]));
  if (!mjcJobs.size) return { people: [], jobCount: 0 };
  const ids = [...mjcJobs.keys()];
  const rows: Raw[] = [];
  for (let i = 0; i < ids.length; i += 100) {
    const q = (cols: string) => allRows<Raw>((f, t) => supabase.from("talent_applies").select(`created_at, job_id, talent(${cols})`).in("job_id", ids.slice(i, i + 100)).order("created_at", { ascending: false }).order("id").range(f, t) as unknown as PromiseLike<{ data: Raw[] | null; error: unknown }>);
    let res = await q("name, email, phone, profession, state");
    if (res.error) res = await q("name, email, phone, profession");
    rows.push(...res.data);
  }
  rows.sort((a, b) => b.created_at.localeCompare(a.created_at));
  const byEmail = new Map<string, MjcPerson>();
  for (const r of rows) {
    if (!r.talent) continue;
    const key = r.talent.email.toLowerCase();
    const job = { id: r.job_id, title: mjcJobs.get(r.job_id) ?? "", when: r.created_at };
    const seen = byEmail.get(key);
    if (seen) { seen.first = r.created_at; if (!seen.jobs.some((j) => j.id === job.id)) seen.jobs.push(job); continue; }
    byEmail.set(key, { ...r.talent, state: r.talent.state ?? null, first: r.created_at, last: r.created_at, jobs: [job] });
  }
  return { people: [...byEmail.values()], jobCount: mjcJobs.size };
}
