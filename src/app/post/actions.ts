"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { CITIES, INDUSTRIES, JOB_TYPES, LEVELS } from "@/lib/jobs";
import { createClient } from "@/lib/supabase/server";

export type PostState = { error?: string };

export async function postJob(_: PostState, form: FormData): Promise<PostState> {
  const v = (k: string) => String(form.get(k) ?? "").trim();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/post");

  const missing = [["title", "job title"], ["company", "company name"], ["contact_email", "contact email"], ["industry", "industry"], ["city", "location"], ["description", "job description"]]
    .filter(([k]) => !v(k)).map(([, l]) => l);
  if (missing.length) return { error: `Please add: ${missing.join(", ")}.` };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("contact_email"))) return { error: "Please enter a valid contact email." };
  if (!INDUSTRIES.includes(v("industry")) || !CITIES.includes(v("city")) || !JOB_TYPES.includes(v("job_type")) || !LEVELS.includes(v("level")))
    return { error: "Please choose from the lists for industry, location, job type and experience." };
  if (v("description").length < 30) return { error: "Please write a longer job description (at least 30 characters)." };
  const min = parseInt(v("salary_min").replace(/[^\d]/g, "")) || null;
  const max = parseInt(v("salary_max").replace(/[^\d]/g, "")) || null;
  if (min && max && min > max) return { error: "The salary 'from' amount should be lower than 'to'." };

  const { data, error } = await supabase.from("jobs").insert({
    employer_id: user.id,
    title: v("title").slice(0, 90),
    company: v("company").slice(0, 70),
    contact_email: v("contact_email"),
    industry: v("industry"),
    city: v("city"),
    job_type: v("job_type"),
    level: v("level"),
    salary_min: min,
    salary_max: max ?? min,
    description: v("description").slice(0, 5000),
    requirements: v("requirements").split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 15),
  }).select("id").single();
  if (error) return { error: error.message.includes("limit") ? "You've reached today's posting limit. Please try again tomorrow." : "We couldn't publish the job. Please try again." };
  revalidatePath("/");
  redirect(`/jobs/${data.id}`);
}
