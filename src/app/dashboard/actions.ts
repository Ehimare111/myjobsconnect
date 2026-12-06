"use server";
import { addDays, endOfLagosDay, lagosDay } from "@/lib/jobs";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { pingIndexNow } from "@/lib/indexNow";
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
  pingIndexNow([`/jobs/${id}`]);
  announceJobToGoogle(id);
}
