import type { SupabaseClient } from "@supabase/supabase-js";
import { allRows } from "@/lib/allRows";

export type JobApplicant = { name: string; email: string; phone: string; profession: string; state: string | null; first: string; last: string; times: number };
type Raw = { created_at: string; talent: { name: string; email: string; phone: string; profession: string; state?: string | null } | null };

/** People who left their details when clicking Apply on one job: one entry per person, most recent first. */
export async function jobApplicants(supabase: SupabaseClient, jobId: string): Promise<JobApplicant[]> {
  const q = (cols: string) => allRows<Raw>((f, t) => supabase.from("talent_applies").select(`created_at, talent(${cols})`).eq("job_id", jobId).order("created_at", { ascending: false }).order("id").range(f, t) as unknown as PromiseLike<{ data: Raw[] | null; error: unknown }>);
  let res = await q("name, email, phone, profession, state");
  if (res.error) res = await q("name, email, phone, profession");
  const byEmail = new Map<string, JobApplicant>();
  for (const r of res.data) {
    if (!r.talent) continue;
    const key = r.talent.email.toLowerCase();
    const seen = byEmail.get(key);
    if (seen) { seen.times++; seen.first = r.created_at; continue; }
    byEmail.set(key, { ...r.talent, state: r.talent.state ?? null, first: r.created_at, last: r.created_at, times: 1 });
  }
  return [...byEmail.values()];
}
