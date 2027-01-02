"use server";
import { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";
import { createClient } from "@/lib/supabase/server";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { esc, layout, sendEmail } from "@/lib/email";
import { writeCoverLetter, type CvInput } from "@/lib/coverLetter";
import type { Job } from "@/lib/jobs";
import { cleanSource } from "@/lib/visitSource";

// phone is the employer's contact number, revealed only after a successful application.
export type ApplyState = { ok?: boolean; error?: string; name?: string; phone?: string; applyUrl?: string };

const ALREADY_APPLIED = "You've already applied for this job with this email or phone number. The employer has your application, so there's no need to send it again.";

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
  // One application per person per job (same email or phone). Checked before the CV is uploaded.
  const { data: already } = await supabase.rpc("has_applied", { p_job: jobId, p_email: email, p_phone: phone });
  if (already === true) return { error: ALREADY_APPLIED };
  const path = `${jobId}/${crypto.randomUUID()}.${ext}`;
  const up = await supabase.storage.from("cvs").upload(path, cv, { contentType: cv.type });
  if (up.error) return { error: "This job is no longer taking applications, or the upload failed. Please try again." };

  const row = { job_id: jobId, name, email, phone, note, cv_path: path };
  let { error } = await supabase.from("applications").insert({ ...row, source: cleanSource(form.get("source")) });
  // Before the 0023 SQL is run there is no source column: save the application without it.
  if (error?.code === "PGRST204") ({ error } = await supabase.from("applications").insert(row));
  if (error?.code === "23505") return { error: ALREADY_APPLIED };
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
        html: layout(`<p>Hi ${esc(name)},</p><p>Your application for <strong>${esc(job.title)}</strong> at ${esc(job.company)} has been sent to the employer, with your CV attached. If they'd like to talk, they'll contact you directly.</p>${job.apply_url ? `<p><strong>Important:</strong> this employer also asks you to complete their own application form: <a href="${esc(job.apply_url)}">${esc(job.apply_url)}</a></p>` : ""}${job.contact_phone ? `<p><strong>The employer insists you contact them on ${esc(job.contact_phone)}.</strong></p>` : ""}${WHATSAPP_CHANNEL ? `<p><strong>Don't wait on one employer.</strong> Follow our WhatsApp Channel to get new jobs as we post them, so you can apply early. It's free, and other followers can't see your number. <a href="${WHATSAPP_CHANNEL}">Join the channel</a>.</p>` : ""}<p>Good luck!</p>`),
      }),
    ]);
  }
  return { ok: true, name, phone: job?.contact_phone || undefined, applyUrl: job?.apply_url || undefined };
}

export type CoverResult = { letter?: string; error?: string };

const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

/** AI cover letter: reads the CV the applicant chose in the apply form and writes a letter for this job. Nothing is stored except a usage count. */
export async function coverLetter(form: FormData): Promise<CoverResult> {
  const jobId = String(form.get("job_id") ?? "");
  const cv = form.get("cv");
  if (!/^[0-9a-f-]{36}$/i.test(jobId)) return { error: "This job could not be found." };
  if (!(cv instanceof File) || cv.size === 0) return { error: "Choose your CV above first, then click the button." };
  if (cv.size > MAX) return { error: "Your CV must be 5 MB or smaller." };
  const isPdf = cv.type === "application/pdf" || /\.pdf$/i.test(cv.name);
  const isDocx = cv.type === DOCX || /\.docx$/i.test(cv.name);
  if (!isPdf && !isDocx) return { error: cv.type === "application/msword" || /\.doc$/i.test(cv.name)
    ? "Old .doc files can't be read. Save your CV as PDF or .docx to use the cover letter writer."
    : "The cover letter writer reads PDF or Word (.docx) CVs." };

  const supabase = await createClient();
  const { data: job } = await supabase.from("jobs").select("*").eq("id", jobId).maybeSingle();
  if (!job) return { error: "This job could not be found." };

  let input: CvInput;
  const bytes = new Uint8Array(await cv.arrayBuffer());
  if (isPdf) {
    if (String.fromCharCode(...bytes.slice(0, 5)) !== "%PDF-") return { error: "That file doesn't look like a PDF. Please try another copy of your CV." };
    // Read the text ourselves; send the PDF itself only for scanned CVs with no text layer.
    let text = "";
    try {
      const { extractText, getDocumentProxy } = await import("unpdf");
      const pdf = await getDocumentProxy(new Uint8Array(bytes));
      text = (await extractText(pdf, { mergePages: true })).text as string;
    } catch (e) {
      console.error("coverLetter pdf text:", e);
    }
    input = text.replace(/\s+/g, " ").trim().length >= 150 ? { text } : { pdf: bytes };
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
  if (limitError) console.error("use_tailor:", limitError.message);
  else if (allowed === "person") return { error: "You've used the cover letter writer 5 times today. Please come back tomorrow." };
  else if (allowed === "site") return { error: "The cover letter writer is very busy today. Please write your own or try again tomorrow." };

  try {
    const letter = await writeCoverLetter(input, job as Job);
    if (!letter) return { error: "We couldn't read enough from that file. If your CV is a scan or photo, please upload a PDF or Word version with selectable text." };
    return { letter };
  } catch (e) {
    console.error("coverLetter:", e);
    return { error: "The cover letter writer couldn't finish just now. Please try again in a minute." };
  }
}

/** Link-only jobs: the employer's phone number, shown after the visitor clicks Apply. */
export async function revealPhone(jobId: string): Promise<string | null> {
  if (!/^[0-9a-f-]{36}$/i.test(jobId)) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("jobs").select("contact_phone, apply_url").eq("id", jobId).maybeSingle();
  return data?.apply_url ? data.contact_phone || null : null;
}
