import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/jobPosting";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/support";

export const metadata: Metadata = {
  title: "For employers: post jobs for free in Nigeria",
  description: "Post jobs for free on myjobsconnect and get applications with CVs straight to your inbox. Reach candidates in every industry across Nigeria. Live in minutes.",
  alternates: { canonical: "/employers" },
  openGraph: { title: "Post jobs for free on myjobsconnect", url: "/employers", images: ["/logo.png"] },
};

const WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello myjobsconnect, I'd like to post a job.")}`;

const BENEFITS = [
  { t: "Free to post", d: "No posting fees and no subscription. Post as many vacancies as you need." },
  { t: "CVs straight to your inbox", d: "Every application arrives by email with the candidate's CV attached, so you can shortlist right away." },
  { t: "Live in minutes", d: "Fill in one short form and your job goes live immediately, with a closing date you choose." },
  { t: "Seen on Google", d: "Your vacancy is set up to appear in Google's job search, as well as across our site and its city and industry pages." },
  { t: "Every industry, every state", d: "Reach candidates in banking, tech, oil and gas, healthcare, education, sales, NGOs and more, from Lagos to Kano." },
  { t: "Easy to manage", d: "See applicants, close a job early or reopen it from your own dashboard. No password needed." },
];

const FAQS = [
  { q: "Is it really free to post a job?", a: "Yes. Posting a job on myjobsconnect costs nothing." },
  { q: "How do I receive applications?", a: "Each application is emailed to the contact address on your job, with the candidate's CV attached. You can also see all applicants in your dashboard." },
  { q: "How long does my job stay up?", a: "Until the closing date you choose, up to 90 days. You can close it early or reopen it at any time." },
  { q: "Can you post the job for us?", a: "Yes. Send us your job advert on WhatsApp or email and we'll put it up for you." },
  { q: "Are there any rules?", a: "Jobs must be real vacancies, and employers may never ask candidates for money. We remove listings that break these rules." },
];

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  url: `${SITE_URL}/employers`,
});

export default function Employers() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <section className="top">
        <div className="wrap hero emphero">
          <h1>Hire faster. Post your jobs for free.</h1>
          <p>Reach job seekers in every industry across Nigeria and get applications, with CVs, straight to your inbox.</p>
          <div className="cta">
            <Link className="btn sun" href="/post">Post a job, free</Link>
            <a className="btn ghost light" href={WA} target="_blank" rel="noopener">Send us your advert on WhatsApp</a>
          </div>
        </div>
      </section>

      <div className="wrap emp">
        <section>
          <h2>Why employers use myjobsconnect</h2>
          <div className="svc">
            {BENEFITS.map((b) => <div key={b.t}><h3>{b.t}</h3><p>{b.d}</p></div>)}
          </div>
        </section>

        <section>
          <h2>How it works</h2>
          <ol className="steps">
            <li><strong>Sign in with your email.</strong> We send you a link and a code. No password to remember.</li>
            <li><strong>Fill in the job.</strong> Title, location, salary (optional), description, requirements and closing date. It takes about two minutes.</li>
            <li><strong>Receive applications.</strong> CVs arrive in your inbox as candidates apply. Shortlist and contact them directly.</li>
          </ol>
          <div className="cta"><Link className="btn blue" href="/post">Post your first job</Link><Link className="btn ghost" href="/dashboard">Go to my jobs</Link></div>
        </section>

        <section className="promo">
          <h2 style={{ marginTop: 0 }}>Too busy? We&apos;ll post it for you</h2>
          <p>Send us your job advert, flyer or a few lines about the role, and we&apos;ll put it up for you, usually the same day.</p>
          <p>WhatsApp or call <a href={`tel:${SUPPORT_PHONE.replace(/\s/g, "")}`}>{SUPPORT_PHONE}</a>, or email <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Job to post on myjobsconnect")}`}>{SUPPORT_EMAIL}</a>.</p>
          <a className="btn blue" href={WA} target="_blank" rel="noopener">Chat on WhatsApp</a>
        </section>

        <section className="faq">
          <h2>Questions employers ask</h2>
          {FAQS.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>

        <section className="empend">
          <h2>Ready to find your next hire?</h2>
          <Link className="btn blue" href="/post">Post a job, free</Link>
        </section>
      </div>
    </>
  );
}
