"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { FormState } from "@/components/JobForm";
import { parseJobForm } from "@/lib/jobForm";
import { getIndustries } from "@/lib/industries";
import { createClient } from "@/lib/supabase/server";
import { pingIndexNow } from "@/lib/indexNow";
import { refreshJobPage } from "@/lib/refreshJobs";
import { announceJobToGoogle } from "@/lib/googleIndexing";
import { cleanPhone } from "@/lib/jobs";

export async function postJob(_: FormState, form: FormData): Promise<FormState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/post");
  const parsed = parseJobForm(form, await getIndustries());
  if ("error" in parsed) return parsed;
  const { data, error } = await supabase.from("jobs").insert({ ...parsed.fields, employer_id: user.id }).select("id").single();
  if (error?.code === "42501") return { error: "Your account hasn't been verified yet. Please message us on WhatsApp to verify it, then try again." };
  if (error) return { error: error.message.includes("limit") ? "You've reached today's posting limit. Please try again tomorrow." : "We couldn't publish the job. Please try again." };
  revalidatePath("/");
  refreshJobPage(data.id);
  pingIndexNow([`/jobs/${data.id}`, "/"]);
  announceJobToGoogle(data.id);
  redirect(`/jobs/${data.id}`);
}

export type DetailsState = { error?: string };

/** Saves the employer's name and phone number on their account. */
export async function saveEmployerDetails(_: DetailsState, form: FormData): Promise<DetailsState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/post");
  const name = String(form.get("name") ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
  const phone = cleanPhone(String(form.get("phone") ?? ""));
  if (name.length < 2) return { error: "Please enter your full name." };
  if (!phone) return { error: "Please enter a valid phone number, e.g. 0803 123 4567." };
  const { error } = await supabase.auth.updateUser({ data: { full_name: name, phone } });
  if (error) return { error: "We couldn't save your details. Please try again." };
  redirect("/post");
}
