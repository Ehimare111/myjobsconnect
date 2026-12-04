import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms and posting rules" };

export default function Terms() {
  return (
    <div className="wrap page">
      <h1>Terms and posting rules</h1>
      <p>myjobsconnect is free for employers to post jobs and free for candidates to apply. By using the site you agree to these rules.</p>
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
        <li>We check listings, but we can&apos;t verify every employer. Never pay to apply or to get a job.</li>
      </ul>
      <h2>Report a problem</h2>
      <p>If a listing looks like a scam or breaks these rules, email us at the contact address shown on this page once it is set up, with the link to the job.</p>
    </div>
  );
}
