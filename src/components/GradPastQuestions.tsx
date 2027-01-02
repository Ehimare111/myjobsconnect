import Link from "next/link";
import ChannelCard from "@/components/ChannelCard";
import JobCard from "@/components/JobCard";
import { dict } from "@/lib/i18n";
import PastQuestionList from "@/components/PastQuestionList";
import { SITE_URL } from "@/lib/jobPosting";
import type { Job } from "@/lib/jobs";
import { withYear } from "@/lib/landings";
import type { Post } from "@/lib/posts";
import { COMPANY_PQ } from "@/lib/companyPQ";
import { pastQuestionsPage } from "@/lib/relatedPages";

export const GRAD_PQ = {
  h1: "Graduate Trainee Past Questions and Answers {year} (PDF)",
  title: "Graduate Trainee Past Questions and Answers {year} (PDF Download)",
  description: "Download graduate trainee past questions and answers for Nigerian aptitude tests: numerical, verbal and logical reasoning, plus interview questions for banks, oil and gas, FMCG and consulting firms.",
};

const SECTIONS = [
  { h: "Numerical reasoning", p: "Percentages, ratios, profit and loss, interest, averages and reading data from tables and charts, usually under tight time limits and often without a calculator." },
  { h: "Verbal reasoning", p: "Reading a short passage and deciding whether a statement is true, false or cannot be said, plus comprehension, grammar, synonyms and antonyms." },
  { h: "Logical and abstract reasoning", p: "Number and letter series, odd one out, shapes and patterns, and diagrammatic questions that test how quickly you spot rules." },
  { h: "General knowledge and current affairs", p: "Nigerian and world current events, economy and business news, and questions about the company and its industry." },
  { h: "Situational judgement", p: "Workplace scenarios where you choose the most and least effective response. These test values the employer looks for." },
  { h: "Interviews and assessment centres", p: "Competency questions such as “Tell me about a time you led a team”, group exercises, presentations and case studies." },
];

const TIPS = [
  { s: "Practise under time pressure.", t: "Most tests give under a minute per question. Time yourself on every past question set, not just the hard ones." },
  { s: "Master the basics of numerical reasoning.", t: "Percentages, ratios and percentage change come up in almost every test. Speed on these frees time for harder questions." },
  { s: "Read verbal questions literally.", t: "Answer only from the passage, not from what you know. “Cannot say” is correct more often than candidates expect." },
  { s: "Research the employer.", t: "Learn the company's products, values and recent news. Many tests and most interviews include questions about them." },
  { s: "Prepare STAR stories for interviews.", t: "Have 5 to 6 examples from school, NYSC, internships or volunteering, each told as Situation, Task, Action and Result." },
  { s: "Tailor your CV for each application.", t: "Match your CV to the job description, keep it to one or two pages, and lead with relevant skills.", link: { href: "/graduate-trainee-jobs", label: "Find graduate trainee jobs" } },
];

const FAQS = [
  { q: "What is in a graduate trainee aptitude test in Nigeria?", a: "Most graduate trainee aptitude tests have numerical reasoning, verbal reasoning and logical or abstract reasoning sections. Some employers add general knowledge, current affairs, situational judgement or questions about their own company." },
  { q: "How do I download the past questions?", a: "Choose a company or open a past question set on this page, enter your name, email address and phone number, and the PDF downloads straight away." },
  { q: "Do companies repeat questions from past tests?", a: "Exact questions are rarely repeated, but the question types, difficulty and time limits stay very similar. Practising past questions is the best way to get used to the format and speed." },
  { q: "How long should I prepare for a graduate trainee test?", a: "Two to four weeks of regular practice is enough for most candidates. Short daily sessions under timed conditions work better than one long session before the test." },
  { q: "Which companies run graduate trainee programmes in Nigeria?", a: "Banks, oil and gas companies, FMCG manufacturers, telecoms operators and the big consulting and accounting firms all run graduate trainee programmes, usually recruiting once or twice a year. New openings are listed on our graduate trainee jobs page." },
  { q: "Can I apply for graduate trainee jobs during NYSC?", a: "Some programmes accept serving corps members who will finish NYSC before the start date, but most require your NYSC discharge certificate or exemption letter. Check each job's requirements." },
];

export default function GradPastQuestions({ posts, jobs }: { posts: Post[]; jobs: Job[] }) {
  const h1 = withYear(GRAD_PQ.h1);
  const path = "/past-questions/graduate-trainee";
  // Sets that belong to a company download from that company's page.
  const others = posts.filter((p) => !p.pdf_name || pastQuestionsPage(p) === path);
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Graduate trainee past questions", item: `${SITE_URL}${path}` },
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <div className="wrap landing">
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <nav className="crumbs" aria-label="Breadcrumb"><Link prefetch={false} href="/">Home</Link> › <span>Graduate trainee past questions</span></nav>
      <h1>{h1}</h1>
      <p className="lead">Get ready for graduate trainee aptitude tests and interviews at Nigerian banks, oil and gas companies, FMCGs, telecoms and consulting firms. Download past questions and answers as PDFs, learn what each test section covers, and see the latest graduate trainee jobs.</p>
      <div className="pq-cta">
        <a className="btn sun" href="#companies">Download past questions</a>
        <Link prefetch={false} className="btn ghost" href="/graduate-trainee-jobs">See graduate trainee jobs</Link>
      </div>

      <section id="companies">
        <h2>Past questions by company</h2>
        <p>Choose a company to download its past questions as PDFs.</p>
        <div className="cats">
          {Object.entries(COMPANY_PQ).map(([slug, c]) => <Link prefetch={false} className="cat" key={slug} href={`/past-questions/${slug}`}>{c.linkLabel ?? `${c.name} past questions`}</Link>)}
        </div>
      </section>

      <section id="downloads">
        <h2>More past questions and answers (PDF)</h2>
        <PastQuestionList posts={others} empty="New past questions are coming soon. Check back shortly." />
        <ChannelCard place="channel-past-questions" />
      </section>

      <section>
        <h2>What graduate trainee tests cover</h2>
        <div className="pq-grid">
          {SECTIONS.map((s) => <div className="pq-card" key={s.h}><h3>{s.h}</h3><p>{s.p}</p></div>)}
        </div>
      </section>

      <section className="tips">
        <h2>How to pass your graduate trainee test</h2>
        <ul>
          {TIPS.map((t) => (
            <li key={t.s}><strong>{t.s}</strong> {t.t}{t.link && <> <Link prefetch={false} href={t.link.href}>{t.link.label}</Link>.</>}</li>
          ))}
        </ul>
      </section>

      {jobs.length > 0 && (
        <section>
          <div className="bar"><h2>Latest graduate trainee jobs</h2><Link prefetch={false} href="/graduate-trainee-jobs">See all →</Link></div>
          <div className="list">{jobs.map((j) => <JobCard key={j.id} job={j} t={dict("en")} />)}</div>
        </section>
      )}

      <section className="faq">
        <h2>Frequently asked questions</h2>
        {FAQS.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </section>

      <section>
        <h2>Related</h2>
        <div className="cats">
          {[
            { href: "/graduate-trainee-jobs", label: "Graduate trainee jobs" },
            { href: "/nysc-jobs", label: "NYSC jobs" },
            { href: "/internship-jobs-in-nigeria", label: "Internships" },
            { href: "/bank-jobs-in-nigeria", label: "Bank jobs" },
            { href: "/past-questions/civil-service", label: "Civil service past questions" },
            { href: "/cv-writing", label: "CV writing" },
          ].map((r) => <Link prefetch={false} className="cat" key={r.href} href={r.href}>{r.label}</Link>)}
        </div>
      </section>
    </div>
  );
}
