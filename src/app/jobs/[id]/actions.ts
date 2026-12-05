"use server";
import { createClient } from "@/lib/supabase/server";
import { esc, layout, sendEmail } from "@/lib/email";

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
${note ? `<p style="white-space:pre-line;border-left:3px solid #ffc93c;padding-left:10px">${esc(note)}</p>` : ""}
<p>Their CV is attached. Reply to this email to contact them directly, or see all applicants on <a href="${site}/dashboard">My jobs</a>.</p>`),
        attachments: [{ filename: `CV-${safeName}.${ext}`, content }],
      }),
      sendEmail({
        to: email,
        subject: `Your application for ${job.title} was sent`,
        html: layout(`<p>Hi ${esc(name)},</p><p>Your application for <strong>${esc(job.title)}</strong> at ${esc(job.company)} has been sent to the employer, with your CV attached. If they'd like to talk, they'll contact you directly.</p>${job.apply_url ? `<p><strong>Important:</strong> this employer also asks you to complete their own application form: <a href="${esc(job.apply_url)}">${esc(job.apply_url)}</a></p>` : ""}${job.contact_phone ? `<p>You can also call or WhatsApp the employer on <strong>${esc(job.contact_phone)}</strong>.</p>` : ""}<p>Good luck!</p>`),
      }),
    ]);
  }
  return { ok: true, name, phone: job?.contact_phone || undefined, applyUrl: job?.apply_url || undefined };
}
