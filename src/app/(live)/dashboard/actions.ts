"use server";
import { addDays, endOfLagosDay, lagosDay } from "@/lib/jobs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { FormState } from "@/components/JobForm";
import { parseJobForm } from "@/lib/jobForm";
import { getIndustries } from "@/lib/industries";
import { createClient } from "@/lib/supabase/server";
import { pingIndexNow } from "@/lib/indexNow";
import { refreshAllJobPages, refreshJobPage } from "@/lib/refreshJobs";
import { announceJobToGoogle } from "@/lib/googleIndexing";

export async function setStatus(form: FormData) {
  const id = String(form.get("id"));
  const status = form.get("status") === "closed" ? "closed" : "live";
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  const patch: Record<string, string> = { status };
  if (status === "live") {
    // Keep a closing date that is still ahead; otherwise reopen for 30 more days.
    const { data: cur } = await supabase.from("jobs").select("expires_at").eq("id", id).maybeSingle();
    if (!cur || new Date(cur.expires_at) <= new Date()) patch.expires_at = endOfLagosDay(addDays(lagosDay(), 30));
  }
  await supabase.from("jobs").update(patch).eq("id", id).eq("employer_id", user.id);
  revalidatePath("/dashboard");
  revalidatePath("/");
  refreshAllJobPages();
  pingIndexNow([`/jobs/${id}`]);
  announceJobToGoogle(id);
}

/** Employers edit one of their own jobs and repost it (live again, optionally shown as new). */
export async function updateMyJob(_: FormState, form: FormData): Promise<FormState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard");
  const id = String(form.get("id") ?? "");
  const { data: cur } = await supabase.from("jobs").select("created_at, status").eq("id", id).eq("employer_id", user.id).maybeSingle();
  if (!cur) return { error: "We couldn't find that job on your account." };
  if (cur.status === "hidden") return { error: "This job was removed by our moderators and can't be edited." };
  const parsed = parseJobForm(form, await getIndustries());
  if ("error" in parsed) return parsed;
  const patch: Record<string, unknown> = { ...parsed.fields, status: "live" };
  // Showing a job as new again is limited to once every 3 days, so the list stays fair.
  if (form.get("repost") && Date.now() - new Date(cur.created_at).getTime() > 3 * 24 * 3600 * 1000) patch.created_at = new Date().toISOString();
  const { error } = await supabase.from("jobs").update(patch).eq("id", id).eq("employer_id", user.id);
  if (error) return { error: "We couldn't save your changes. Please try again." };
  revalidatePath("/dashboard");
  revalidatePath("/");
  refreshJobPage(id);
  pingIndexNow([`/jobs/${id}`, "/"]);
  announceJobToGoogle(id);
  redirect(`/dashboard/jobs/${id}?saved=1`);
}
