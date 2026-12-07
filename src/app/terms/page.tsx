import type { Metadata } from "next";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/support";

export const metadata: Metadata = { title: "Terms and posting rules", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <div className="wrap page">
      <h1>Terms and posting rules</h1>
      <p>Employers can post jobs on myjobsconnect for free. By using the site you agree to these rules.</p>
      <h2>For employers</h2>
      <ul>
        <li>Post real, current vacancies only, with an accurate company name and location.</li>
        <li>Never ask candidates for money, for any reason: application fees, training fees, uniforms or &ldquo;processing&rdquo;.</li>
        <li>Use applicants&apos; CVs and contact details only to recruit for the job they applied to.</li>
        <li>We may remove any listing, or close any account, that breaks these rules.</li>
      </ul>
      <h2>For candidates</h2>
      <ul>
        <li>Your application, including your CV, goes only to the employer who posted the job.</li>
        <li>We check listings, but we can&apos;t verify every employer. Never pay an employer or agent directly for a job, interview or offer.</li>
      </ul>
      <h2>Report a problem</h2>
      <p>If a listing looks like a scam or breaks these rules, or you need help with your account, contact the myjobsconnect team. Call or WhatsApp <a href="tel:+2348058887621">{SUPPORT_PHONE}</a>, or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Include the link to the job if you&apos;re reporting one.</p>
    </div>
  );
}
