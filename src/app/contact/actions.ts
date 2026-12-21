"use server";
import { createClient } from "@/lib/supabase/server";
import { esc, layout, sendEmail } from "@/lib/email";
import { SUPPORT_EMAIL } from "@/lib/support";

export type ContactState = { ok?: boolean; error?: string; name?: string };

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const name = get("name");
  const email = get("email");
  const phone = get("phone");
  const subject = get("subject");
  const message = get("message");
  if (get("website")) return { ok: true, name }; // honeypot for bots

  if (name.length < 2 || name.length > 120) return { error: "Please enter your full name." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 200) return { error: "Please enter a valid email address." };
  if (phone && !/^[+\d][\d\s()-]{6,24}$/.test(phone)) return { error: "Please enter a valid phone number, or leave it empty." };
  if (subject.length < 2 || subject.length > 200) return { error: "Please enter a subject." };
  if (message.length < 5) return { error: "Please write your message." };
  if (message.length > 5000) return { error: "Your message is too long. Please keep it under 5,000 characters." };

  const supabase = await createClient();
  const { error } = await supabase.rpc("submit_contact_message", { p_name: name, p_email: email, p_phone: phone, p_subject: subject, p_message: message });
  if (error) {
    if (/too many/.test(error.message)) return { error: "You have sent several messages already. Please try again in an hour." };
    console.error("contact form", error);
    return { error: "Something went wrong sending your message. Please try again." };
  }

  // A copy by email, so new messages aren't missed. A failure here doesn't block the message: it is saved in Admin → Messages.
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://myjobsconnect.co";
  await sendEmail({
    to: SUPPORT_EMAIL,
    replyTo: email,
    subject: `Contact form: ${subject}`,
    html: layout(`<p><strong>${esc(name)}</strong> sent a message through the contact form.</p>
<p>Email: <a href="mailto:${esc(email)}">${esc(email)}</a>${phone ? `<br>Phone: ${esc(phone)}` : ""}<br>Subject: ${esc(subject)}</p>
<p style="white-space:pre-line;border-left:3px solid #ffc93c;padding-left:10px">${esc(message)}</p>
<p>Reply to this email to answer them, or see all messages in <a href="${site}/admin/messages">Admin → Messages</a>.</p>`),
  });
  return { ok: true, name };
}
