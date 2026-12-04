"use server";
import { createClient } from "@/lib/supabase/server";

export type ApplyState = { ok?: boolean; error?: string; name?: string };

const MAX = 5 * 1024 * 1024;
const TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

export async function apply(_: ApplyState, form: FormData): Promise<ApplyState> {
  const jobId = String(form.get("job_id") ?? "");
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const phone = String(form.get("phone") ?? "").trim() || null;
  const note = String(form.get("note") ?? "").trim() || null;
  const cv = form.get("cv");
  if (String(form.get("website") ?? "")) return { ok: true, name }; // honeypot for bots

  if (name.length < 2) return { error: "Please enter your full name." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Please enter a valid email address." };
  if (!(cv instanceof File) || cv.size === 0) return { error: "Please attach your CV." };
  if (cv.size > MAX) return { error: "Your CV must be 5 MB or smaller." };
  const ext = TYPES[cv.type];
  if (!ext) return { error: "Please upload your CV as a PDF or Word document." };

  const supabase = await createClient();
  const path = `${jobId}/${crypto.randomUUID()}.${ext}`;
  const up = await supabase.storage.from("cvs").upload(path, cv, { contentType: cv.type });
  if (up.error) return { error: "This job is no longer taking applications, or the upload failed. Please try again." };

  const { error } = await supabase.from("applications").insert({ job_id: jobId, name, email, phone, note, cv_path: path });
  if (error) return { error: "Something went wrong sending your application. Please try again." };
  return { ok: true, name };
}
