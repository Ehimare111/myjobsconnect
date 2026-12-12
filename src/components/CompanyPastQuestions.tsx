import Link from "next/link";
import JobCard from "@/components/JobCard";
import PostList from "@/components/PostList";
import { SITE_URL } from "@/lib/jobPosting";
import type { Job } from "@/lib/jobs";
import { withYear } from "@/lib/landings";
import type { Post } from "@/lib/posts";
import { COMPANY_PQ } from "@/lib/companyPQ";

export const companyPQTitle = (slug: string) => withYear(`${COMPANY_PQ[slug].name} Past Questions and Answers {year} (PDF)`);

export default function CompanyPastQuestions({ slug, posts, related, jobs }: { slug: string; posts: Post[]; related: Post[]; jobs: Job[] }) {
  const c = COMPANY_PQ[slug];
  const path = `/past-questions/${slug}`;
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Graduate trainee past questions", item: `${SITE_URL}/past-questions/graduate-trainee` },
      { "@type": "ListItem", position: 3, name: `${c.name} past questions`, item: `${SITE_URL}${path}` },
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const others = Object.entries(COMPANY_PQ).filter(([s]) => s !== slug);

  return (
    <div className="wrap landing">
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x).replace(/</g, "\\u003c") }} />)}
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/past-questions/graduate-trainee">Past questions</Link> › <span>{c.name}</span></nav>
      <h1>{companyPQTitle(slug)}</h1>
      <p className="lead">{c.intro}</p>
      {c.note && <p className="note">{c.note}</p>}
      <div className="pq-cta">
        <a className="btn sun" href="#downloads">Download {c.name} past questions</a>
        <Link className="btn ghost" href="/graduate-trainee-jobs">See graduate trainee jobs</Link>
      </div>

      <section id="downloads">
        <h2>{c.name} past questions and answers (PDF)</h2>
        <PostList posts={posts} empty={`New ${c.name} past questions are coming soon. Meanwhile, practise with the related sets below.`} />
      </section>

      {related.length > 0 && (
        <section>
          <h2>Related past questions</h2>
          <PostList posts={related} empty="" />
        </section>
      )}

      <section>
        <h2>About {c.name}</h2>
        <p>{c.about}</p>
      </section>

      <section>
        <h2>{slug === "diamond-bank" ? "What the test covered" : `${c.name} recruitment stages`}</h2>
        <div className="pq-grid">{c.stages.map((s) => <div className="pq-card" key={s.h}><h3>{s.h}</h3><p>{s.p}</p></div>)}</div>
      </section>

      {jobs.length > 0 && (
        <section>
          <div className="bar"><h2>Latest jobs to apply for</h2><Link href={c.industryHref.href}>See all →</Link></div>
          <div className="list">{jobs.map((j) => <JobCard key={j.id} job={j} />)}</div>
        </section>
      )}

      <section className="faq">
        <h2>Frequently asked questions</h2>
        {c.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </section>

      <section>
        <h2>More past questions</h2>
        <div className="cats">
          {others.map(([s, o]) => <Link className="cat" key={s} href={`/past-questions/${s}`}>{o.name} past questions</Link>)}
          <Link className="cat" href="/past-questions/graduate-trainee">All graduate trainee past questions</Link>
          <Link className="cat" href={c.industryHref.href}>{c.industryHref.label}</Link>
        </div>
      </section>

      <p className="co" style={{ marginTop: 24 }}>myjobsconnect is an independent job site and is not affiliated with {c.name}. These past questions are shared by candidates for practice. Always apply through the company&apos;s official careers website, and never pay anyone for a job or test slot.</p>
    </div>
  );
}
