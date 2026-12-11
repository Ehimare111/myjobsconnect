import Link from "next/link";
import { headers } from "next/headers";
import JobCard from "@/components/JobCard";
import PartnerJobs from "@/components/PartnerJobs";
import { type Job } from "@/lib/jobs";
import { SITE_URL } from "@/lib/jobPosting";
import { partnerJobs, partnersConfigured, type PartnerJob, type PartnerQuery } from "@/lib/partners";
import { createClient } from "@/lib/supabase/server";

const PER_PAGE = 15;

export type LandingProps = {
  path: string;
  h1: string;
  intro: string;
  /** PostgREST "or" filter selecting our own matching jobs, e.g. `level.eq.Graduate trainee`. */
  jobFilter: string;
  partner: PartnerQuery;
  page: number;
  faqs?: { q: string; a: string }[];
  related?: { href: string; label: string }[];
  children?: React.ReactNode;
};

/** A search-friendly page for one kind of job ("graduate trainee jobs", "jobs in Lagos"…). */
export default async function Landing({ path, h1, intro, jobFilter, partner, page, faqs = [], related = [], children }: LandingProps) {
  const supabase = await createClient();
  const now = new Date().toISOString();
  const from = (page - 1) * PER_PAGE;
  const h = await headers();
  const visitor = {
    ip: (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "0.0.0.0",
    userAgent: h.get("user-agent") || "Mozilla/5.0",
  };
  const own = () => supabase.from("jobs").select("*", { count: "exact" }).eq("status", "live").gt("expires_at", now).or(jobFilter);
  const [{ data, count, error }, partners, { data: featuredRows }] = await Promise.all([
    own().order("created_at", { ascending: false }).range(from, from + PER_PAGE - 1),
    partnersConfigured() ? partnerJobs(partner, visitor, 60, { google: true }).catch((): PartnerJob[] => []) : Promise.resolve([] as PartnerJob[]),
    // Featured jobs for this page are pinned to the top of the first page.
    page === 1 ? own().gt("featured_until", now).order("featured_until", { ascending: false }).limit(6) : Promise.resolve({ data: [] }),
  ]);
  const pastOwn = error?.code === "PGRST103";
  const ownTotal = (pastOwn ? (await own().limit(1)).count : count) ?? 0;
  const featured = (featuredRows ?? []) as Job[];
  const jobs = ((data ?? []) as Job[]).filter((j) => !featured.some((f) => f.id === j.id));
  const start = Math.max(0, from - ownTotal);
  const pagePartners = partners.slice(start, start + PER_PAGE - jobs.length);
  const total = ownTotal + partners.length;
  const lastPage = Math.max(1, Math.ceil(total / PER_PAGE));
  const href = (p: number) => (p > 1 ? `${path}?page=${p}` : path);

  const faqLd = faqs.length ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }) : null;
  const crumbs = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Jobs", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: h1, item: `${SITE_URL}${path}` },
    ],
  });

  return (
    <div className="wrap landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumbs }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqLd }} />}
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Jobs</Link> › <span>{h1}</span></nav>
      <h1>{h1}</h1>
      <p className="lead">{intro}</p>

      <section>
        <div className="bar"><h2>Latest openings</h2>{page > 1 && <span className="co">Page {page} of {lastPage}</span>}</div>
        {error && !pastOwn && <p className="err">Couldn&apos;t load jobs right now. Please refresh.</p>}
        <div className="list">{[...featured, ...jobs].map((j) => <JobCard key={j.id} job={j} />)}</div>
        <PartnerJobs jobs={pagePartners} />
        {!jobs.length && !featured.length && !pagePartners.length && (
          <div className="empty">No openings right now. New jobs are added every day, so check back soon.<br /><br /><Link className="btn ghost" href="/">See all jobs</Link></div>
        )}
        {total > PER_PAGE && (
          <div className="pager">
            {page > 1 && <Link className="btn ghost" href={href(1)}>« First</Link>}
            {page > 1 && <Link className="btn ghost" href={href(page - 1)}>Previous</Link>}
            <span style={{ alignSelf: "center" }}>Page {page} of {lastPage}</span>
            {page < lastPage && <Link className="btn ghost" href={href(page + 1)}>Next</Link>}
            {page < lastPage && <Link className="btn ghost" href={href(lastPage)}>Last »</Link>}
          </div>
        )}
      </section>

      {page === 1 && children}

      {page === 1 && faqs.length > 0 && (
        <section className="faq">
          <h2>Frequently asked questions</h2>
          {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>
      )}

      {related.length > 0 && (
        <section>
          <h2>Related searches</h2>
          <div className="cats">{related.map((r) => <Link className="cat" key={r.href} href={r.href}>{r.label}</Link>)}</div>
        </section>
      )}
    </div>
  );
}
