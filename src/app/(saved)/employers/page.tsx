import type { Metadata } from "next";
import Link from "next/link";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/jobPosting";
import { MIN_SALARY } from "@/lib/jobForm";
import { MAX_OPEN_DAYS } from "@/lib/jobs";
import { LANDINGS } from "@/lib/landings";
import { SUPPORT_EMAIL, SUPPORT_PHONE, VERIFY_PHONE } from "@/lib/support";
import { supabaseConfigured } from "@/lib/supabase/server";

// Rebuilt at most once an hour, so the page stays fast and the live numbers stay fresh.
export const revalidate = 3600;

const TITLE = "Post Jobs in Nigeria: Hire Faster with Verified Job Ads";
const DESCRIPTION =
  "Post jobs in Nigeria on myjobsconnect and reach job seekers in every industry and state. Get applications with CVs in your inbox and your vacancy on Google Jobs.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | myjobsconnect` },
  description: DESCRIPTION,
  keywords: [
    "post jobs in Nigeria", "post a job in Nigeria", "job posting sites in Nigeria", "advertise jobs in Nigeria",
    "recruitment in Nigeria", "hire staff in Nigeria", "job board Nigeria", "post vacancy Lagos", "post vacancy Abuja",
  ],
  alternates: { canonical: "/employers" },
  openGraph: { type: "website", siteName: "myjobsconnect", locale: "en_NG", title: TITLE, description: DESCRIPTION, url: "/employers" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello myjobsconnect, I'd like to post a job.")}`;
const FEATURE_WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello myjobsconnect, I'd like to feature my job at the top of the list.")}`;
const VERIFY_WA = `https://wa.me/${VERIFY_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello myjobsconnect, I'd like to verify my employer account so I can post jobs.")}`;
const MIN_PAY = `₦${MIN_SALARY.toLocaleString("en-NG")}`;

const BENEFITS = [
  { t: "CVs straight to your inbox", d: "Every application is emailed to you with the candidate's CV attached, so you can shortlist the same day. No logging in to sift through a portal." },
  { t: "Seen on Google for Jobs", d: "Each vacancy is published with Google's job posting data, so it can show in Google's job search when people in Nigeria search for roles like yours." },
  { t: "Every industry, every state", d: "Reach candidates in banking, tech, oil and gas, healthcare, education, sales, logistics, NGOs and government, from Lagos and Abuja to Kano and Port Harcourt." },
  { t: "Verified employers only", d: "Every employer account is checked by our team before it can post. Job seekers trust the listings, so more good candidates apply." },
  { t: "Salary shown on every job", d: "Ads that show pay get more relevant applicants. Every employer job lists a monthly salary, so candidates who apply already know the offer." },
  { t: "Manage everything in one place", d: "See applicants, download CVs, close a job early or reopen it from your own dashboard. Sign in with your email, no password to remember." },
];

const STEPS = [
  { t: "Sign in with your email.", d: "We send you a link and a 6-digit code. Then add your name and phone number." },
  { t: "Verify your employer account on WhatsApp.", d: `Message our team at ${VERIFY_PHONE}. We check that you're a real employer and guide you through the next steps. You only do this once.` },
  { t: "Post your job.", d: `Add the title, location, monthly salary (at least ${MIN_PAY}), description, requirements and closing date. It takes about two minutes and goes live straight away.` },
  { t: "Receive applications and hire.", d: "CVs arrive in your inbox as candidates apply. Shortlist, call the best people and make your hire." },
];

const TIPS = [
  { s: "Use a plain job title.", d: "Write “Sales Representative” or “Accountant”, the words candidates actually search for, not internal titles like “Growth Ninja”." },
  { s: "Show the salary.", d: `Every employer job needs a monthly salary of at least ${MIN_PAY}. A clear range brings more of the right applicants and fewer who drop out at the offer stage.` },
  { s: "Give the exact location.", d: "Add the area, town and state. Candidates in Nigeria care a lot about the commute, and Google uses the address to show your job to people nearby." },
  { s: "Keep requirements short.", d: "List the five or six things that really matter: qualifications, years of experience and key skills. Long wish lists put good people off." },
  { s: "Set a realistic closing date.", d: `Most roles fill within two to four weeks. You can choose any date up to ${MAX_OPEN_DAYS} days ahead, and close the job early once you've hired.` },
];

const FAQS = [
  { q: "How do I post a job in Nigeria on myjobsconnect?", a: `Click “Post a job”, sign in with your email, and verify your employer account by messaging our team on WhatsApp at ${VERIFY_PHONE}. Once you're verified, fill in the job form and your vacancy goes live straight away.` },
  { q: "Why do employers need to be verified?", a: "Verification keeps fake job ads and scammers off the site. Because every employer is checked, job seekers trust the listings and apply with confidence, which means more and better applications for you." },
  { q: "How much does it cost to post a job?", a: `Our team explains any fees when you verify your account. Message us on WhatsApp at ${VERIFY_PHONE} or email ${SUPPORT_EMAIL} and we'll answer any questions before you post.` },
  { q: "How do I receive applications?", a: "Each application is emailed to the contact address on your job, with the candidate's CV attached. You can also see every applicant and download their CVs from your dashboard." },
  { q: "Will my job show on Google?", a: "Every job on myjobsconnect is published with Google's job posting structured data and submitted for indexing, so it can appear in Google's job search results. Google decides what it shows and when." },
  { q: "How long does my job stay up?", a: `Until the closing date you choose, up to ${MAX_OPEN_DAYS} days. If you don't choose one, the job stays up for 30 days. You can close it early or reopen it at any time.` },
  { q: "Do I have to show the salary?", a: `Yes. Every job posted by an employer must show a monthly salary in naira of at least ${MIN_PAY}. Jobs with pay listed get more relevant applicants.` },
  { q: "Can you post the job for us?", a: "Yes. Send your job advert, flyer or a few lines about the role on WhatsApp or by email and our team will put it up for you." },
  { q: "What jobs are not allowed?", a: "Jobs must be real vacancies. Employers may never ask candidates for money for interviews, training, uniforms or “processing”. We remove listings that break these rules and block the accounts behind them." },
];

/** City and industry pages that show where an employer's job will appear. */
const REACH = ["jobs-in-lagos", "jobs-in-abuja", "jobs-in-port-harcourt", "remote-jobs-in-nigeria", "bank-jobs-in-nigeria", "oil-and-gas-jobs-in-nigeria",
  "healthcare-jobs-in-nigeria", "sales-and-marketing-jobs-in-nigeria", "transport-and-logistics-jobs-in-nigeria", "ngo-jobs-in-nigeria", "graduate-trainee-jobs", "internship-jobs-in-nigeria"]
  .filter((s) => LANDINGS[s]);

const URL_ = `${SITE_URL}/employers`;
const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "myjobsconnect",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      areaServed: { "@type": "Country", name: "Nigeria" },
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: SUPPORT_PHONE.replace(/\s/g, ""), email: SUPPORT_EMAIL, areaServed: "NG", availableLanguage: "English" },
    },
    {
      "@type": "WebPage",
      "@id": URL_,
      url: URL_,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-NG",
      isPartOf: { "@type": "WebSite", name: "myjobsconnect", url: `${SITE_URL}/` },
      about: { "@id": `${URL_}#service` },
      breadcrumb: { "@id": `${URL_}#breadcrumb` },
    },
    {
      "@type": "Service",
      "@id": `${URL_}#service`,
      name: "Job posting in Nigeria",
      serviceType: "Online job advertising and recruitment",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "Nigeria" },
      audience: { "@type": "BusinessAudience", name: "Employers and recruiters in Nigeria" },
      url: URL_,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL_}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "For employers", item: URL_ },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
});

type Stats = { open_jobs: number; employers: number; added_today: number };

/** The home page's published site numbers, if the owner has turned them on. */
async function getStats(): Promise<Stats | null> {
  if (!supabaseConfigured) return null;
  try {
    const supabase = createSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } });
    const { data } = await supabase.from("site_stats").select("open_jobs, employers, added_today").eq("id", 1).eq("published", true).maybeSingle();
    return (data as Stats | null) ?? null;
  } catch {
    return null;
  }
}

export default async function Employers() {
  const stats = await getStats();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <section className="top">
        <div className="wrap hero emphero">
          <nav className="crumbs" aria-label="Breadcrumb"><Link prefetch={false} href="/">Home</Link> <span aria-hidden="true">›</span> <span>For employers</span></nav>
          <h1>Post jobs in Nigeria and hire faster</h1>
          <p>
            Reach job seekers in every industry and state, get applications with CVs straight to your inbox, and have your
            vacancy seen on Google. Every employer is verified, so candidates trust your ad.
          </p>
          <div className="cta">
            <Link prefetch={false} className="btn sun" href="/post">Post a job</Link>
            <a className="btn ghost light" href={WA} target="_blank" rel="noopener">Send us your advert on WhatsApp</a>
          </div>
          {stats && (
            <div className="stats">
              <span><strong>{stats.open_jobs.toLocaleString("en-NG")}</strong> open jobs</span>
              <span><strong>{stats.employers.toLocaleString("en-NG")}</strong> employers</span>
              <span><strong>{stats.added_today.toLocaleString("en-NG")}</strong> added in the last day</span>
            </div>
          )}
          <ul className="emptrust">
            <li>Verified employers only</li>
            <li>CVs by email</li>
            <li>Listed on Google for Jobs</li>
            <li>All 36 states and FCT</li>
          </ul>
        </div>
      </section>

      <div className="wrap emp">
        <section>
          <h2>Why employers post jobs on myjobsconnect</h2>
          <p className="emplead">
            myjobsconnect is a Nigerian job board built for one thing: connecting employers with the right people quickly.
            Whether you&apos;re hiring a cleaner in Ibadan, a sales team in Lagos or an engineer in Port Harcourt, your job
            reaches active job seekers across Nigeria.
          </p>
          <div className="svc">
            {BENEFITS.map((b) => <div key={b.t}><h3>{b.t}</h3><p>{b.d}</p></div>)}
          </div>
        </section>

        <section>
          <h2>How to post a job in 4 steps</h2>
          <ol className="steps">
            {STEPS.map((s) => <li key={s.t}><strong>{s.t}</strong> {s.d}</li>)}
          </ol>
          <div className="cta">
            <Link prefetch={false} className="btn blue" href="/post">Post your first job</Link>
            <a className="btn wa" href={VERIFY_WA} target="_blank" rel="noopener">Verify on WhatsApp</a>
            <Link prefetch={false} className="btn ghost" href="/dashboard">Go to my jobs</Link>
          </div>
        </section>

        <section>
          <h2>Where your job is seen</h2>
          <p>
            Your vacancy appears in search on our home page, on its industry and city pages, and in Google&apos;s job search.
            Job seekers find roles through pages like these:
          </p>
          <ul className="emptags">
            {REACH.map((s) => <li key={s}><Link prefetch={false} href={`/${s}`}>{LANDINGS[s].label}</Link></li>)}
          </ul>
        </section>

        <section className="promo feature-promo">
          <h2 style={{ marginTop: 0 }}>★ Feature your job at the top</h2>
          <p>Featured jobs are pinned above every other job on the home page and on the matching city and industry pages, with a gold Featured badge, for a month. They get seen first, so they get more applicants, faster.</p>
          <p>It costs <strong>₦3,000 to feature one job for a month</strong>. Message us on WhatsApp with the job you want to feature and we&apos;ll set it up.</p>
          <a className="btn wa" href={FEATURE_WA} target="_blank" rel="noopener">Feature my job</a>
        </section>

        <section className="promo">
          <h2 style={{ marginTop: 0 }}>Too busy? We&apos;ll post it for you</h2>
          <p>Send us your job advert, flyer or a few lines about the role, and we&apos;ll put it up for you, usually the same day.</p>
          <p>WhatsApp or call <a href={`tel:${SUPPORT_PHONE.replace(/\s/g, "")}`}>{SUPPORT_PHONE}</a>, or email <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Job to post on myjobsconnect")}`}>{SUPPORT_EMAIL}</a>.</p>
          <a className="btn wa" href={WA} target="_blank" rel="noopener">Chat on WhatsApp</a>
        </section>

        <section className="tips">
          <h2>How to write a job ad that gets good applicants</h2>
          <p>A clear advert brings in better candidates and saves you hours of screening. Before you post:</p>
          <ul>
            {TIPS.map((t) => <li key={t.s}><strong>{t.s}</strong> {t.d}</li>)}
          </ul>
          <p>
            Please read our <Link prefetch={false} href="/terms">posting rules</Link>. Asking candidates for money is never allowed, and helps
            keep myjobsconnect a place job seekers trust.
          </p>
        </section>

        <section className="faq">
          <h2>Questions employers ask</h2>
          {FAQS.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>

        <section className="empend">
          <h2>Ready to find your next hire?</h2>
          <p>Post your vacancy today and start receiving CVs from candidates across Nigeria.</p>
          <div className="cta" style={{ justifyContent: "center" }}>
            <Link prefetch={false} className="btn blue" href="/post">Post a job</Link>
            <a className="btn wa" href={WA} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
        </section>
      </div>
    </>
  );
}
