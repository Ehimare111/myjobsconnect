import { esc, layout } from "@/lib/email";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/support";

/** Price shown to employers for featuring one job. */
export const FEATURE_PRICE = "₦3,000";
export const FEATURE_PERIOD = "a month";

export type OfferAccount = { id: string; email: string; full_name?: string | null; phone?: string | null; job_count: number; banned: boolean; is_admin: boolean };

/** Employer accounts that get the offer: not admins, not blocked; "posted" keeps only those with at least one job. */
export function offerRecipients(accounts: OfferAccount[], audience: "all" | "posted") {
  return accounts.filter((a) => !a.is_admin && !a.banned && a.email && (audience === "all" || Number(a.job_count) > 0));
}

const firstName = (a: OfferAccount) => (a.full_name ?? "").trim().split(/\s+/)[0] || "there";

const WA_LINK = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello myjobsconnect, I'd like to feature my job for ₦3,000 a month.")}`;

export const OFFER_SUBJECT = `Get your job seen first on myjobsconnect: ${FEATURE_PRICE} for ${FEATURE_PERIOD}`;

export function offerEmail(a: OfferAccount) {
  return layout(`<p>Hello ${esc(firstName(a))},</p>
<p>Thank you for using myjobsconnect. You can now <strong>feature your job</strong> at the top of the site. Featured jobs:</p>
<ul>
<li>are pinned above every other job on the home page and on matching city and industry pages</li>
<li>carry a gold ★ Featured badge</li>
<li>get seen first, so they get applicants faster</li>
</ul>
<p>It costs <strong>${FEATURE_PRICE} to feature one job for ${FEATURE_PERIOD}</strong>. To feature a job, send us the job title on WhatsApp, or reply to this email.</p>
<p><strong>WhatsApp:</strong> <a href="${WA_LINK}">${esc(SUPPORT_PHONE)}</a></p>
<p><a href="${WA_LINK}" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:8px">Chat with us on WhatsApp</a></p>
<p>Kelvin, myjobsconnect</p>
<p style="color:#536078;font-size:12px">You're getting this because you have an employer account on myjobsconnect.</p>`);
}

export const OFFER_REPLY_TO = SUPPORT_EMAIL;

export function offerWhatsApp(a: OfferAccount) {
  return `Hello ${firstName(a)}, this is Kelvin from myjobsconnect. You can now feature your job at the top of myjobsconnect.co for ${FEATURE_PRICE} ${FEATURE_PERIOD}. Featured jobs are pinned above all other jobs on the home page and matching city and industry pages with a gold Featured badge, so they're seen first and get applicants faster. Reply with the job you'd like to feature and I'll set it up.`;
}
