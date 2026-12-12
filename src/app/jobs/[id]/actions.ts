"use server";
import { createClient } from "@/lib/supabase/server";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { esc, layout, sendEmail } from "@/lib/email";
import { tailorCv, type TailoredCv } from "@/lib/cvTailor";
import type { Job } from "@/lib/jobs";

// phone is the employer's contact number, revealed only after a successful application.
export type ApplyState = { ok?: boolean; error?: string; name?: string; phone?: string; applyUrl?: string };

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
  if (note && note.length > 5000) return { error: "Your cover letter is too long. Please keep it under 5,000 characters (about 800 words)." };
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

  // Tell the employer (with the CV attached) and confirm to the applicant. Failures here don't block the application.
  const { data: job } = await supabase.from("jobs").select("title, company, contact_email, contact_phone, apply_url").eq("id", jobId).maybeSingle();
  if (job) {
    const site = process.env.NEXT_PUBLIC_SITE_URL || "https://myjobsconnect.co";
    const content = Buffer.from(await cv.arrayBuffer()).toString("base64");
    const safeName = name.replace(/[^\w .-]/g, "").trim().replace(/\s+/g, "-") || "applicant";
    await Promise.all([
      sendEmail({
        to: job.contact_email,
        replyTo: email,
        subject: `New applicant for ${job.title}: ${name}`,
        html: layout(`<p><strong>${esc(name)}</strong> has applied for <strong>${esc(job.title)}</strong>.</p>
<p>Email: <a href="mailto:${esc(email)}">${esc(email)}</a>${phone ? `<br>Phone: ${esc(phone)}` : ""}</p>
${note ? `<p><strong>Cover letter:</strong></p><p style="white-space:pre-line;border-left:3px solid #ffc93c;padding-left:10px">${esc(note)}</p>` : ""}
<p>Their CV is attached. Reply to this email to contact them directly, or see all applicants on <a href="${site}/dashboard">My jobs</a>.</p>`),
        attachments: [{ filename: `CV-${safeName}.${ext}`, content }],
      }),
      sendEmail({
        to: email,
        subject: `Your application for ${job.title} was sent`,
        html: layout(`<p>Hi ${esc(name)},</p><p>Your application for <strong>${esc(job.title)}</strong> at ${esc(job.company)} has been sent to the employer, with your CV attached. If they'd like to talk, they'll contact you directly.</p>${job.apply_url ? `<p><strong>Important:</strong> this employer also asks you to complete their own application form: <a href="${esc(job.apply_url)}">${esc(job.apply_url)}</a></p>` : ""}${job.contact_phone ? `<p><strong>The employer insists you contact them on ${esc(job.contact_phone)}.</strong></p>` : ""}<p>Good luck!</p>`),
      }),
    ]);
  }
  return { ok: true, name, phone: job?.contact_phone || undefined, applyUrl: job?.apply_url || undefined };
}

export type TailorResult = { cv?: TailoredCv; error?: string };

const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

/** AI CV tailor: reads the applicant's CV and rewrites it for this job. Nothing is stored except a usage count. */
export async function tailor(form: FormData): Promise<TailorResult> {
  // The CV tailor has been switched off.
  if (process.env.CV_TAILOR_ON !== "1") return { error: "The CV tailor is no longer available." };
  const jobId = String(form.get("job_id") ?? "");
  const cv = form.get("cv");
  if (!/^[0-9a-f-]{36}$/i.test(jobId)) return { error: "This job could not be found." };
  if (!(cv instanceof File) || cv.size === 0) return { error: "Please choose your CV." };
  if (cv.size > MAX) return { error: "Your CV must be 5 MB or smaller." };
  const isPdf = cv.type === "application/pdf" || /\.pdf$/i.test(cv.name);
  const isDocx = cv.type === DOCX || /\.docx$/i.test(cv.name);
  if (!isPdf && !isDocx) return { error: cv.type === "application/msword" || /\.doc$/i.test(cv.name)
    ? "Old .doc files can't be read. Please save your CV as PDF or .docx and try again."
    : "Please upload your CV as a PDF or Word (.docx) file." };

  const supabase = await createClient();
  const { data: job } = await supabase.from("jobs").select("*").eq("id", jobId).maybeSingle();
  if (!job) return { error: "This job could not be found." };

  let input: { pdf: Uint8Array } | { text: string };
  const bytes = new Uint8Array(await cv.arrayBuffer());
  if (isPdf) {
    if (String.fromCharCode(...bytes.slice(0, 5)) !== "%PDF-") return { error: "That file doesn't look like a PDF. Please try another copy of your CV." };
    input = { pdf: bytes };
  } else {
    try {
      const mammoth = await import("mammoth");
      const { value } = await mammoth.extractRawText({ buffer: Buffer.from(bytes) });
      if (value.trim().length < 150) return { error: "We couldn't find much text in that Word file. Please try a PDF of your CV." };
      input = { text: value };
    } catch {
      return { error: "We couldn't open that Word file. Please save it as PDF and try again." };
    }
  }

  // Daily limits (5 per person, 400 for the site) keep AI costs in check.
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  const who = createHash("sha256").update(`myjobsconnect-tailor:${ip}`).digest("hex").slice(0, 32);
  const { data: allowed, error: limitError } = await supabase.rpc("use_tailor", { p_who: who, p_job: jobId });
  if (limitError) console.error("use_tailor:", limitError.message); // table not set up yet: allow, but log
  else if (allowed === "person") return { error: "You've used the CV tailor 5 times today. Please come back tomorrow." };
  else if (allowed === "site") return { error: "The CV tailor is very busy today. Please try again tomorrow." };

  try {
    const result = await tailorCv(input, job as Job);
    if (!result) return { error: "That file doesn't look like a CV. Please upload your CV as a PDF or Word file." };
    return { cv: result };
  } catch (e) {
    console.error("tailor:", e);
    return { error: "The CV tailor couldn't finish just now. Please try again in a minute." };
  }
}

/** Link-only jobs: the employer's phone number, shown after the visitor clicks Apply. */
export async function revealPhone(jobId: string): Promise<string | null> {
  if (!/^[0-9a-f-]{36}$/i.test(jobId)) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("jobs").select("contact_phone, apply_url").eq("id", jobId).maybeSingle();
  return data?.apply_url ? data.contact_phone || null : null;
}
