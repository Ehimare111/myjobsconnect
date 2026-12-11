import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <div className="wrap page">
      <h1>Privacy</h1>
      <p>We collect only what the site needs to work.</p>
      <ul>
        <li><strong>Employers:</strong> your email address, to sign you in, your name and phone number, so we can contact you about your listings, and the job details you post.</li>
        <li><strong>Candidates:</strong> the name, email, phone number, cover letter and CV you send with an application. These are shared only with the employer for that job.</li>
        <li><strong>Job seekers:</strong> when you click Apply, we ask for your name, email, phone number, profession and state of residence. We keep these to contact you about jobs that match your profession.</li>
        <li><strong>Past question downloads:</strong> the name, email and phone number you enter to download a file.</li>
        <li><strong>CV tailor:</strong> the CV you upload is read once by our AI provider to create your tailored version and is not saved on our site.</li>
        <li><strong>Visitor statistics:</strong> we use Vercel Web Analytics to count page visits. It doesn&apos;t use cookies and doesn&apos;t identify you personally.</li>
        {process.env.GA_MEASUREMENT_ID && <li><strong>Google Analytics:</strong> we also use Google Analytics to understand how visitors use the site. It sets cookies and Google receives your IP address and browsing activity on our pages. You can opt out with Google&apos;s <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">opt-out browser add-on</a>.</li>}
        <li><strong>Advertising:</strong> some pages show adverts from Adsterra, an advertising network. Adsterra and its partners may set cookies and receive your IP address, device and browser details to show and measure ads. No ads appear in the employer or admin areas.</li>
        <li>We don&apos;t sell the personal details you give us (such as your name, email, phone or CV).</li>
        <li>You can ask us to delete your data at any time.</li>
      </ul>
      <p>We handle personal data in line with the Nigeria Data Protection Act 2023.</p>
    </div>
  );
}
