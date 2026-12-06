"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { FormState } from "@/components/JobForm";
import { parseJobForm } from "@/lib/jobForm";
import { getIndustries } from "@/lib/industries";
import { createClient } from "@/lib/supabase/server";
import { pingIndexNow } from "@/lib/indexNow";
import { announceJobToGoogle } from "@/lib/googleIndexing";

export async function postJob(_: FormState, form: FormData): Promise<FormState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/post");
  const parsed = parseJobForm(form, await getIndustries());
  if ("error" in parsed) return parsed;
  const { data, error } = await supabase.from("jobs").insert({ ...parsed.fields, employer_id: user.id }).select("id").single();
  if (error) return { error: error.message.includes("limit") ? "You've reached today's posting limit. Please try again tomorrow." : "We couldn't publish the job. Please try again." };
  revalidatePath("/");
  pingIndexNow([`/jobs/${data.id}`, "/"]);
  announceJobToGoogle(data.id);
  redirect(`/jobs/${data.id}`);
}
