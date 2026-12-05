// Sends email through Resend's HTTP API. Does nothing if RESEND_API_KEY isn't set.
const FROM = "myjobsconnect <no-reply@myjobsconnect.co>";

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Mail = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: { filename: string; content: string }[];
};

export async function sendEmail(mail: Mail) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [mail.to],
        subject: mail.subject,
        html: mail.html,
        reply_to: mail.replyTo,
        attachments: mail.attachments,
      }),
    });
    if (!res.ok) console.error("Resend error", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("Resend request failed", e);
    return false;
  }
}

export function layout(body: string) {
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#111827;max-width:560px">
<div style="background:#0f4c9c;color:#fff;padding:14px 18px;font-weight:bold;font-size:18px">myjobs<span style="color:#ffc93c">connect</span></div>
<div style="padding:18px">${body}</div>
<div style="padding:0 18px 18px;color:#536078;font-size:12px">myjobsconnect.co · Never pay an employer or agent directly to get a job.</div></div>`;
}
