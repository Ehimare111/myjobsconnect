import type { Metadata } from "next";
import Guide from "@/components/Guide";
import { CV_WRITING_GUIDE } from "@/lib/guides/pages";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/support";

export const metadata: Metadata = {
  title: "CV and resume writing services in Nigeria",
  description: "Get a professional CV, cover letter and LinkedIn profile written for Nigerian employers. Message myjobsconnect on WhatsApp to get started.",
  alternates: { canonical: "/cv-writing" },
};

const WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello myjobsconnect, I'd like help with my CV.")}`;

const SERVICES = [
  { name: "CV rewrite", text: "We rewrite your CV so it is clear, well laid out and focused on results, in the format Nigerian recruiters expect." },
  { name: "Cover letter", text: "A cover letter written for the job you are applying to, that explains why you are a good fit." },
  { name: "LinkedIn profile", text: "A headline, summary and experience section that help recruiters find you." },
  { name: "Graduate and entry-level CVs", text: "For fresh graduates and NYSC members with little work experience: we bring out your education, projects and skills." },
];

export default function CvWriting() {
  return (
    <div className="wrap page">
      <h1>CV and resume writing</h1>
      <p className="lead">Your CV is the first thing an employer sees. We write CVs that are easy to read, show what you have achieved, and get you to the interview.</p>
      <div className="cta">
        <a className="btn blue" href={WA} target="_blank" rel="noopener">Chat on WhatsApp</a>
        <a className="btn ghost" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("CV writing")}`}>Email us</a>
      </div>
      <h2>What we offer</h2>
      <div className="svc">
        {SERVICES.map((s) => <div key={s.name}><h3>{s.name}</h3><p>{s.text}</p></div>)}
      </div>
      <h2>How it works</h2>
      <ol>
        <li>Send us your current CV (or your details if you don&apos;t have one) and the kind of job you want.</li>
        <li>We agree the service and price with you before any work starts.</li>
        <li>We send you a draft, make your changes, and give you the final CV in Word and PDF.</li>
      </ol>
      <p>Call or WhatsApp <a href={`tel:${SUPPORT_PHONE.replace(/\s/g, "")}`}>{SUPPORT_PHONE}</a>, or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
      <p className="note">CV writing is an optional paid service. Employers on this site may not ask you for money.</p>
      <Guide sections={CV_WRITING_GUIDE} />
      <div className="cta">
        <a className="btn blue" href={WA} target="_blank" rel="noopener">Get help with your CV on WhatsApp</a>
      </div>
    </div>
  );
}
