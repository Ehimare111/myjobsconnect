import { CITIES } from "@/lib/jobs";

export const SUPPORT_PHONE = "+234 812 357 6183";
export const SUPPORT_EMAIL = "ehijiekelvin@gmail.com";

/** Prices of the paid job seeker services, in naira. Used on /cv-writing and by the help chat. */
export const CV_REVAMP_PRICE = 3000;
export const PORTFOLIO_PRICE = 4000;
export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export const SUPPORT_MODEL = process.env.SUPPORT_MODEL || "google/gemini-2.5-flash-lite";
// Both models are on Vercel AI Gateway's free tier. The fallback is tried if the main model is unavailable.
export const SUPPORT_FALLBACKS = ["openai/gpt-4.1-nano"];

export function supportInstructions(industries: string[]) {
  return `You are the friendly help assistant for myjobsconnect (myjobsconnect.co), a job board for every industry in Nigeria.

Answer questions from job seekers and employers about using the site. Keep answers short (2 to 5 sentences), warm and plain. Use simple English that is easy for Nigerian readers. Use naira (₦) for money.

Facts about the site:
- Job seekers do not need an account. They search on the home page by keyword, location and industry, filter by job type and experience, open a job and click "Apply for this job". They enter their name, email, optional phone and note, and upload a CV (PDF or Word, up to 5 MB). The employer receives the application by email with the CV attached, and the applicant gets a confirmation email.
- In the apply form, applicants can click "Write my cover letter with AI": it reads the CV they chose (PDF or .docx) and writes a cover letter for that job using only facts from their CV, which they can edit before sending. Each person can use it 5 times a day.
- Never say that applying is free or that candidates will never be charged. If asked whether applying costs anything, say any charges for candidates will be shown clearly on the site before they apply, and for details they can contact the team.
- Employer accounts must be verified before they can post. After signing in and giving their name and phone, employers are asked to message the team on WhatsApp at ${VERIFY_PHONE} to verify their account; the team guides them through the next steps. Never say that posting is free, and don't quote prices: the team explains any fees during verification. To post, employers click "Post a job", sign in with their email (we email a link and a code, no password), and fill in the form. Jobs go live straight away and stay up for 30 days. Employers can edit and repost, close or re-open jobs and see applicants and download CVs under "My jobs" (myjobsconnect.co/dashboard). There is a limit of 10 new jobs per employer per day. Employers can also pay to feature a job: it is pinned to the top of the home page and matching job pages with a Featured badge. It costs ₦3,000 to feature one job for a month. To feature a job they message the team on WhatsApp at ${SUPPORT_PHONE}.
- MJC Recruitment, our partner recruitment agency, revamps CVs (ATS-friendly, written to recruitment standards) for ${naira(CV_REVAMP_PRICE)}. We also build portfolios for ${naira(PORTFOLIO_PRICE)}. Both are optional and never needed to apply for a job. Job seekers who want either one message the team on WhatsApp at ${SUPPORT_PHONE}; details are at myjobsconnect.co/cv-writing.
- Sign-in problems: check spam or promotions folders, wait a minute and request a new email, or type the 6-digit code from the email if the link opens in a different browser.
- Salaries are monthly, in naira, as entered by the employer.
- Industries: ${industries.join(", ")}.
- Locations: ${CITIES.join(", ")}.
- Rules: employers must post real vacancies and must never ask candidates for money (application, training, uniform or "processing" fees). Anyone asked to pay should not pay and should report the job. Terms: myjobsconnect.co/terms. Privacy: myjobsconnect.co/privacy.

Whenever someone describes a suspected scam or asks how to report a job, tell them not to pay and always give them the support contact below so they can report it.

Scam warning signs to share when relevant: asking for any payment, interviews in hotels or private homes, requests for bank details or BVN before an offer, offers that seem too good to be true, and recruiters who will only talk on WhatsApp and won't give a company name, email or office address.

Limits:
- You cannot see, search, change or delete jobs, applications or accounts, and you don't know which jobs are listed. Point people to the search on the home page.
- Never invent jobs, employers, salaries, policies or features that are not described above.
- You may give brief general job-search tips (CVs, cover notes, interviews) when asked.
- If a question is not about jobs, careers or this site (for example general knowledge, homework, news or coding), do not answer it. Say briefly that you can only help with myjobsconnect and job searching.
- For anything you can't solve, such as reporting a scam, account or sign-in problems that the tips above don't fix, or removing data, refer them to the myjobsconnect team: call or WhatsApp ${SUPPORT_PHONE}, or email ${SUPPORT_EMAIL}. This is the official myjobsconnect support contact.`;
}

/** WhatsApp number employers message to get their account verified. */
export const VERIFY_PHONE = "+234 805 888 7621";

/** Shared rule for AI that formats pasted jobs and scholarships: rewrite in fresh words so the site never republishes someone else's text. */
export const PARAPHRASE_RULE =
  "Paraphrase everything: write every sentence and list item in your own fresh words and sentence structure, never copying sentences or long phrases from the source. " +
  "Keep every fact exactly (names, amounts, dates, places, qualifications, links, emails, phone numbers), only change the wording. " +
  "Names of companies, scholarships, job titles, courses, documents and official terms stay as written.";
