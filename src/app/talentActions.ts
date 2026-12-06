"use server";
import { createClient } from "@/lib/supabase/server";
import { cleanPhone } from "@/lib/jobs";

/** Saves a job seeker's details to the talent pool (one row per email). */
export async function joinTalent(d: { name: string; email: string; phone: string; profession: string; job: string }): Promise<boolean> {
  const name = d.name.trim(), email = d.email.trim(), profession = d.profession.trim();
  const phone = cleanPhone(d.phone);
  if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !phone || profession.length < 2) return false;
  const supabase = await createClient();
  const { error } = await supabase.rpc("join_talent", { p_name: name, p_email: email, p_phone: phone, p_profession: profession, p_job: d.job.slice(0, 160) });
  if (error) console.error("join_talent:", error.message);
  return !error;
}
