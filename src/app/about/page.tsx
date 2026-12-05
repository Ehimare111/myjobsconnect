import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/jobPosting";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/support";

const FOUNDER = "Kelvin Ehimanre Ehijie";

export const metadata: Metadata = {
  title: "About us",
  description: `myjobsconnect is a free job board for every industry across Nigeria, founded by ${FOUNDER}.`,
  alternates: { canonical: "/about" },
};

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/about`,
  mainEntity: {
    "@type": "Organization",
    name: "myjobsconnect",
    alternateName: "MJC",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    founder: { "@type": "Person", name: FOUNDER, jobTitle: "Founder" },
  },
});

const VALUES = [
  { name: "Free for everyone", text: "Employers post jobs for free and candidates apply for free. Nobody should pay to find work." },
  { name: "Every industry, every state", text: "From banking and oil and gas to farming, teaching and healthcare, in Lagos, Abuja, Port Harcourt and beyond." },
  { name: "Safe job hunting", text: "We check listings and remove any job that asks applicants for money. Report anything suspicious and we act on it." },
  { name: "Career support", text: "CV writing, interview past questions and career articles to help you get from application to offer." },
];

export default function About() {
  const tel = SUPPORT_PHONE.replace(/\s/g, "");
  return (
    <div className="wrap page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <h1>About myjobsconnect</h1>
      <p className="lead">myjobsconnect connects Nigerians with real job opportunities in every industry, and helps employers reach the right people without paying to advertise.</p>

      <h2>Our mission</h2>
      <p>Finding a good job in Nigeria should not depend on who you know or how much you can pay. We bring openings from employers across the country into one place that is simple to search, free to use and works well on any phone.</p>

      <h2>What we stand for</h2>
      <div className="svc">
        {VALUES.map((v) => <div key={v.name}><h3>{v.name}</h3><p>{v.text}</p></div>)}
      </div>

      <h2>Our founder</h2>
      <div className="founder">
        <div className="fav" aria-hidden="true">KE</div>
        <div>
          <h3>{FOUNDER}</h3>
          <p className="co">Founder, myjobsconnect</p>
          <p>{FOUNDER} founded myjobsconnect to make job hunting in Nigeria fairer and easier. He saw how many qualified people miss out on good roles because vacancies are scattered across many places, and how often job seekers are targeted by people asking for money. myjobsconnect is his answer: one trusted place where every job is free to apply for, and where employers of every size can reach candidates at no cost.</p>
          <p>Kelvin leads the platform and personally handles reports of scams and account issues.</p>
        </div>
      </div>

      <h2>Contact us</h2>
      <p>Call or WhatsApp <a href={`tel:${tel}`}>{SUPPORT_PHONE}</a>, or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
      <div className="cta">
        <Link className="btn blue" href="/">Browse jobs</Link>
        <Link className="btn ghost" href="/post">Post a job for free</Link>
      </div>
    </div>
  );
}
