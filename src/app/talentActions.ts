"use server";
import { createClient } from "@/lib/supabase/server";
import { cleanPhone, NG_STATES } from "@/lib/jobs";
import { cleanSource } from "@/lib/visitSource";

/** Saves a job seeker's details to the talent pool (one row per email). */
export async function joinTalent(d: { name: string; email: string; phone: string; profession: string; state?: string; job: string; jobId?: string; source?: string }): Promise<boolean> {
  const name = d.name.trim(), email = d.email.trim(), profession = d.profession.trim();
  const phone = cleanPhone(d.phone);
  if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !phone || profession.length < 2) return false;
  const supabase = await createClient();
  const jobId = d.jobId && /^[0-9a-f-]{36}$/i.test(d.jobId) ? d.jobId : null;
  const state = [...NG_STATES, "Outside Nigeria"].includes(d.state ?? "") ? d.state! : null;
  let { error } = await supabase.rpc("join_talent", { p_name: name, p_email: email, p_phone: phone, p_profession: profession, p_job: d.job.slice(0, 160), p_job_id: jobId, p_state: state, p_source: cleanSource(d.source) });
  // Before the 0023 SQL is run, the version without the source is the newest.
  if (error?.code === "PGRST202") ({ error } = await supabase.rpc("join_talent", { p_name: name, p_email: email, p_phone: phone, p_profession: profession, p_job: d.job.slice(0, 160), p_job_id: jobId, p_state: state }));
  // Before the 0016 SQL is run, the version without the state is the newest.
  if (error?.code === "PGRST202") ({ error } = await supabase.rpc("join_talent", { p_name: name, p_email: email, p_phone: phone, p_profession: profession, p_job: d.job.slice(0, 160), p_job_id: jobId }));
  // Before the 0015 SQL is run, only the older version (without the job id) exists.
  if (error?.code === "PGRST202") ({ error } = await supabase.rpc("join_talent", { p_name: name, p_email: email, p_phone: phone, p_profession: profession, p_job: d.job.slice(0, 160) }));
  if (error) console.error("join_talent:", error.message);
  return !error;
}
