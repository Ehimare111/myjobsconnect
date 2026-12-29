import type { Metadata } from "next";
import Link from "next/link";
import CvPageTracker from "@/components/CvPageTracker";
import Guide from "@/components/Guide";
import { CV_WRITING_GUIDE } from "@/lib/guides/pages";
import { SITE_URL } from "@/lib/jobPosting";
import { CV_REVAMP_PRICE, naira, PORTFOLIO_PRICE, SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/support";

const CV = naira(CV_REVAMP_PRICE);
const PORTFOLIO = naira(PORTFOLIO_PRICE);
const BOTH = naira(CV_REVAMP_PRICE + PORTFOLIO_PRICE);

const TITLE = `CV Revamp (${CV}) and Portfolio Building (${PORTFOLIO}) in Nigeria`;
const DESCRIPTION = `Applying and hearing nothing back? Get your CV revamped for ${CV} or a portfolio built for ${PORTFOLIO}. Message myjobsconnect on WhatsApp to start.`;

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | myjobsconnect` },
  description: DESCRIPTION,
  alternates: { canonical: "/cv-writing" },
  openGraph: { type: "website", siteName: "myjobsconnect", locale: "en_NG", title: TITLE, description: DESCRIPTION, url: "/cv-writing" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const wa = (text: string) => `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
const WA_CV = wa(`Hello myjobsconnect, I'd like a CV revamp (${CV}).`);
const WA_PORTFOLIO = wa(`Hello myjobsconnect, I'd like you to build my portfolio (${PORTFOLIO}).`);
const WA_BOTH = wa(`Hello myjobsconnect, I'd like a CV revamp and a portfolio (${BOTH}).`);
const WA_ASK = wa("Hello myjobsconnect, I have a question about CV revamp and portfolio building.");

const COSTS = [
  { t: "You never find out why", d: "Most employers don't write back to say your CV was the problem. You just wait, and then you stop waiting." },
  { t: "Someone else gets your interview", d: "They may not be better than you. Their CV just made it easier to see what they can do." },
  { t: "You start to doubt yourself", d: "After enough silence, you begin to think you aren't good enough. Often it's only the paper that isn't." },
];

/** Made-up examples that show the kind of change we make. They are labelled as examples on the page. */
const CHANGES = [
  { who: "Shop attendant", before: "Responsible for sales and attending to customers.", after: "Served about 60 customers a day, balanced the till every evening and trained two new attendants." },
  { who: "Fresh graduate", before: "I am hardworking and can work under pressure.", after: "Led a five-person final-year project and presented the results to a panel of three lecturers." },
  { who: "Designer, in a portfolio", before: "I am good at graphic design.", after: "Six finished designs, each with what the client asked for, what you made and how it was used." },
];

const STEPS = [
  { t: "Message us on WhatsApp.", d: "Send your current CV, or just your details if you don't have one, and tell us the kind of job you want." },
  { t: "We do the work.", d: "We ask about the things you left out, then write your CV, build your portfolio, or both. You see a draft first." },
  { t: "You check it and start applying.", d: "Tell us what to change and we'll fix it. Then send it out knowing it shows you properly." },
];

const FAQS = [
  { q: "How much does it cost?", a: `A CV revamp is ${CV}. Portfolio building is ${PORTFOLIO}. If you want both, it's ${BOTH} in total.` },
  { q: "I don't have a CV or work experience. Can you still help?", a: "Yes. Send us your education, NYSC, projects, volunteering, training and any small jobs you've done. We'll build from those." },
  { q: "Do I need a portfolio as well as a CV?", a: "A CV says what you can do. A portfolio shows it. It helps most if your work can be seen, such as design, writing, photography, tech, marketing, fashion or building work. If you only apply for roles that ask for a CV, start with the CV." },
  { q: "Will this guarantee me a job?", a: "No, and be careful of anyone who says it will. Employers make the decision. What we do is make sure your CV or portfolio shows them your real strengths clearly." },
  { q: "Will you add experience I don't have?", a: "No. Employers check, and a false claim can cost you the job. We work with what you have really done and present it well." },
  { q: "How long does it take?", a: "It depends on how much there is to do. Message us on WhatsApp and we'll give you a date before we start." },
];

const URL_ = `${SITE_URL}/cv-writing`;
const service = (name: string, price: number) => ({
  "@type": "Service",
  name,
  url: URL_,
  provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "myjobsconnect", url: `${SITE_URL}/` },
  areaServed: { "@type": "Country", name: "Nigeria" },
  offers: { "@type": "Offer", price, priceCurrency: "NGN", url: URL_ },
});
const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    service("CV revamp", CV_REVAMP_PRICE),
    service("Portfolio building", PORTFOLIO_PRICE),
    { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
});

export default function CvWriting() {
  return (
    <>
      <CvPageTracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <section className="top">
        <div className="wrap hero cvx-hero">
          <div>
            <h1>You&apos;re qualified. So why is nobody calling?</h1>
            <p>
              Every week you send out a weak CV, a job you could do can go to someone else. Let&apos;s fix that. We&apos;ll
              revamp your CV or build you a portfolio, so employers can finally see what you can do.
            </p>
            <div className="cta">
              <a data-cv-button="top-cv" className="btn sun" href={WA_CV} target="_blank" rel="noopener">Revamp my CV for {CV}</a>
              <a data-cv-button="top-portfolio" className="btn ghost light" href={WA_PORTFOLIO} target="_blank" rel="noopener">Build my portfolio for {PORTFOLIO}</a>
            </div>
            <p className="cvx-small">Both buttons open WhatsApp.</p>
          </div>
          <figure className="cvx-paper">
            <figcaption>Example</figcaption>
            <strong className="cvx-role">Sales representative</strong>
            <p><span className="sr">Before: </span><del>Responsible for sales and marketing of company products.</del></p>
            <p><span className="sr">After: </span><ins>Opened 35 new shop accounts in Aba in one year and visited each one every month.</ins></p>
            <span className="cvx-note">Same person. Same job.</span>
          </figure>
        </div>
      </section>

      <div className="wrap emp">
        <section>
          <h2>What a weak CV is costing you</h2>
          <div className="cvx-costs">
            {COSTS.map((c) => <div key={c.t}><h3>{c.t}</h3><p>{c.d}</p></div>)}
          </div>
        </section>

        <section>
          <h2>Now picture an employer reading this instead</h2>
          <p className="emplead">You don&apos;t need a new life story. You need the one you have, told properly. These examples show the kind of change we make.</p>
          <div className="cvx-changes">
            {CHANGES.map((c) => (
              <div key={c.who}>
                <h3>{c.who}</h3>
                <p className="cvx-before"><b>Before</b>{c.before}</p>
                <p className="cvx-after"><b>After</b>{c.after}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="prices">
          <h2>Choose what you need</h2>
          <div className="cvx-prices">
            <div>
              <h3>CV revamp</h3>
              <p className="cvx-price">{CV}</p>
              <p>For when you keep applying and hear nothing back.</p>
              <ul>
                <li>Your CV rewritten to show results, not just duties</li>
                <li>A clean layout that&apos;s easy to scan</li>
                <li>Written for the kind of job you want</li>
                <li>Final copy in Word and PDF</li>
              </ul>
              <a data-cv-button="price-cv" className="btn wa" href={WA_CV} target="_blank" rel="noopener">Revamp my CV</a>
            </div>
            <div>
              <h3>Portfolio building</h3>
              <p className="cvx-price">{PORTFOLIO}</p>
              <p>For when you need to prove you can do the work.</p>
              <ul>
                <li>Your best work and projects in one place</li>
                <li>A short, clear story behind each piece</li>
                <li>Your skills and contact details, easy to find</li>
                <li>Ready to send with your applications</li>
              </ul>
              <a data-cv-button="price-portfolio" className="btn wa" href={WA_PORTFOLIO} target="_blank" rel="noopener">Build my portfolio</a>
            </div>
          </div>
          <p className="cvx-both">Want both? That&apos;s {BOTH} in total. <a data-cv-button="price-both" href={WA_BOTH} target="_blank" rel="noopener">Order both on WhatsApp</a></p>
          <p className="note">Need a cover letter or LinkedIn profile too? <a data-cv-button="price-ask" href={WA_ASK} target="_blank" rel="noopener">Ask us for a price</a>.</p>
        </section>

        <section>
          <h2>How it works</h2>
          <ol className="steps">
            {STEPS.map((s) => <li key={s.t}><strong>{s.t}</strong> {s.d}</li>)}
          </ol>
        </section>

        <section className="faq">
          <h2>Questions people ask first</h2>
          {FAQS.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>

        <section className="empend">
          <h2>The next job you want will be posted soon. Be ready for it.</h2>
          <p>You can send the same CV and hope for a different answer, or send one that shows who you really are.</p>
          <div className="cta" style={{ justifyContent: "center" }}>
            <a data-cv-button="end-cv" className="btn wa" href={WA_CV} target="_blank" rel="noopener">Revamp my CV for {CV}</a>
            <a data-cv-button="end-portfolio" className="btn wa" href={WA_PORTFOLIO} target="_blank" rel="noopener">Build my portfolio for {PORTFOLIO}</a>
          </div>
          <p>Or call <a data-cv-button="end-call" href={`tel:${SUPPORT_PHONE.replace(/\s/g, "")}`}>{SUPPORT_PHONE}</a>, or email <a data-cv-button="end-email" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("CV revamp or portfolio")}`}>{SUPPORT_EMAIL}</a>.</p>
          <p className="note">This is an optional paid service. You never need it to apply for a job here, and employers on this site may not ask you for money. See our <Link prefetch={false} href="/terms">terms</Link>.</p>
        </section>

        <div className="cvx-guide"><Guide sections={CV_WRITING_GUIDE} /></div>
      </div>
    </>
  );
}
