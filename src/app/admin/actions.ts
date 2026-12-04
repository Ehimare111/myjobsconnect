"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { FormState } from "@/components/JobForm";
import { requireAdmin } from "@/lib/admin";
import { parseJobForm } from "@/lib/jobForm";

const refresh = () => { revalidatePath("/admin", "layout"); revalidatePath("/"); };

export async function saveJob(_: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await requireAdmin();
  const parsed = parseJobForm(form);
  if ("error" in parsed) return parsed;
  const id = String(form.get("id") ?? "");
  if (id) {
    const { error } = await supabase.from("jobs").update(parsed.fields).eq("id", id);
    if (error) return { error: "Couldn't save the changes. Please try again." };
    refresh();
    return { ok: "Changes saved." };
  }
  const { data, error } = await supabase.from("jobs").insert({ ...parsed.fields, employer_id: user.id }).select("id").single();
  if (error) return { error: "Couldn't publish the job. Please try again." };
  refresh();
  redirect(`/admin/jobs/${data.id}?created=1`);
}

export async function setJobStatus(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(form.get("id"));
  const status = String(form.get("status"));
  if (!["live", "closed", "hidden"].includes(status)) return;
  const patch: Record<string, string> = { status };
  if (status === "live") patch.expires_at = new Date(Date.now() + 30 * 86_400_000).toISOString();
  await supabase.from("jobs").update(patch).eq("id", id);
  refresh();
}

export async function deleteJob(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(form.get("id"));
  const { data: apps } = await supabase.from("applications").select("cv_path").eq("job_id", id);
  if (apps?.length) await supabase.storage.from("cvs").remove(apps.map((a) => a.cv_path));
  await supabase.from("jobs").delete().eq("id", id);
  refresh();
  if (form.get("back")) redirect("/admin");
}

export async function accountAction(form: FormData) {
  const { supabase } = await requireAdmin();
  const target = String(form.get("id"));
  const op = String(form.get("op"));
  const call =
    op === "ban" ? supabase.rpc("admin_set_banned", { target, ban: true }) :
    op === "unban" ? supabase.rpc("admin_set_banned", { target, ban: false }) :
    op === "make_admin" ? supabase.rpc("admin_set_admin", { target, make_admin: true }) :
    op === "remove_admin" ? supabase.rpc("admin_set_admin", { target, make_admin: false }) :
    op === "delete" ? supabase.rpc("admin_delete_user", { target }) : null;
  if (call) {
    const { error } = await call;
    if (error) redirect(`/admin/accounts?error=${encodeURIComponent(error.message)}`);
  }
  refresh();
}

const count = (v: FormDataEntryValue | null) => Math.min(10_000_000, Math.max(0, Math.floor(Number(v) || 0)));

// Homepage numbers: saved by hand here, shown on the site only while published.
export async function saveSiteStats(form: FormData) {
  const { supabase } = await requireAdmin();
  const publish = form.get("intent") === "publish";
  await supabase.from("site_stats").update({
    open_jobs: count(form.get("open_jobs")),
    employers: count(form.get("employers")),
    added_today: count(form.get("added_today")),
    published: publish,
    updated_at: new Date().toISOString(),
  }).eq("id", 1);
  refresh();
}
