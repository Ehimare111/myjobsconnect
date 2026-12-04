"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function setStatus(form: FormData) {
  const id = String(form.get("id"));
  const status = form.get("status") === "closed" ? "closed" : "live";
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  const patch: Record<string, string> = { status };
  if (status === "live") patch.expires_at = new Date(Date.now() + 30 * 86_400_000).toISOString();
  await supabase.from("jobs").update(patch).eq("id", id).eq("employer_id", user.id);
  revalidatePath("/dashboard");
  revalidatePath("/");
}
