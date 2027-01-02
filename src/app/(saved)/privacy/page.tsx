import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <div className="wrap page">
      <h1>Privacy</h1>
      <p>We collect only what the site needs to work.</p>
      <ul>
        <li><strong>AI cover letter:</strong> if you use it, the CV you chose is read once by our AI provider to write your letter and is not saved for that purpose.</li>
        <li><strong>Employers:</strong> your email address, to sign you in, your name and phone number, so we can contact you about your listings, and the job details you post.</li>
        <li><strong>Candidates:</strong> the name, email, phone number, cover letter and CV you send with an application. These are shared only with the employer for that job.</li>
        <li><strong>Job seekers:</strong> when you click Apply, we ask for your name, email, phone number, profession and state of residence. We keep these to contact you about jobs that match your profession.</li>
        <li><strong>Past question downloads:</strong> the name, email and phone number you enter to download a file.</li>
        <li><strong>Visitor statistics:</strong> we use Vercel Web Analytics to count page visits. It doesn&apos;t use cookies and doesn&apos;t identify you personally.</li>
        {process.env.GA_MEASUREMENT_ID && <li><strong>Google Analytics:</strong> we also use Google Analytics to understand how visitors use the site. It sets cookies and Google receives your IP address and browsing activity on our pages. You can opt out with Google&apos;s <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">opt-out browser add-on</a>.</li>}
        <li><strong>yourhack badge:</strong> the &quot;Listed on yourhack&quot; badge at the bottom of our pages counts visits. It sends yourhack a random number for your open tab, the name of the website you came from and how long you viewed the page. It doesn&apos;t use cookies.</li>
        <li>We don&apos;t sell personal data, and we don&apos;t show advertising based on it.</li>
        <li>You can ask us to delete your data at any time.</li>
      </ul>
      <p>We handle personal data in line with the Nigeria Data Protection Act 2023.</p>
    </div>
  );
}
