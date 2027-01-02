import Link from "next/link";
import { headers } from "next/headers";
import JobCard from "@/components/JobCard";
import { PartnerCard } from "@/components/PartnerJobs";
import { interleave, mixPage } from "@/lib/mixPages";
import { type Job } from "@/lib/jobs";
import { SITE_URL } from "@/lib/jobPosting";
import { partnerJobs, partnersConfigured, type PartnerJob, type PartnerQuery } from "@/lib/partners";
import { createClient } from "@/lib/supabase/server";
import { getT } from "@/lib/lang";
import { visitorIp } from "@/lib/host";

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
  /** Where the breadcrumb's first link goes: the home page in the page's language. */
  home?: string;
  /** Links to this page in other languages. */
  langLinks?: { href: string; label: string; hrefLang: string }[];
};

/** A search-friendly page for one kind of job ("graduate trainee jobs", "jobs in Lagos"…). */
export default async function Landing({ path, h1, intro, jobFilter, partner, page, faqs = [], related = [], children, home = "/", langLinks = [] }: LandingProps) {
  const t = await getT();
  const supabase = await createClient();
  const now = new Date().toISOString();
  const h = await headers();
  const visitor = {
    ip: visitorIp(h) || "0.0.0.0",
    userAgent: h.get("user-agent") || "Mozilla/5.0",
  };
  const own = () => supabase.from("jobs").select("*", { count: "exact" }).eq("status", "live").gt("expires_at", now).or(jobFilter);
  const [{ count, error: countError }, partners, { data: featuredRows }] = await Promise.all([
    supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "live").gt("expires_at", now).or(jobFilter),
    partnersConfigured() ? partnerJobs(partner, visitor, 60, { google: true }).catch((): PartnerJob[] => []) : Promise.resolve([] as PartnerJob[]),
    // Featured jobs for this page are pinned to the top of the first page.
    page === 1 ? own().gt("featured_until", now).order("featured_until", { ascending: false }).limit(6) : Promise.resolve({ data: [] }),
  ]);
  const ownTotal = count ?? 0;
  // Each page mixes a few partner jobs in with our own, so partner jobs aren't all left on the last pages.
  const slice = mixPage(page, PER_PAGE, ownTotal, partners.length);
  const { data, error: rangeError } = slice.ownCount
    ? await own().order("created_at", { ascending: false }).range(slice.ownFrom, slice.ownFrom + slice.ownCount - 1)
    : { data: [], error: null };
  const error = countError ?? rangeError;
  const featured = (featuredRows ?? []) as Job[];
  const jobs = ((data ?? []) as Job[]).filter((j) => !featured.some((f) => f.id === j.id));
  const pagePartners = partners.slice(slice.partnerFrom, slice.partnerFrom + slice.partnerCount);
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
      { "@type": "ListItem", position: 1, name: t.jobs, item: `${SITE_URL}${home}` },
      { "@type": "ListItem", position: 2, name: h1, item: `${SITE_URL}${path}` },
    ],
  });

  return (
    <div className="wrap landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumbs }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqLd }} />}
      <nav className="crumbs" aria-label="Breadcrumb"><Link prefetch={false} href={home}>{t.jobs}</Link> › <span>{h1}</span></nav>
      <h1>{h1}</h1>
      <p className="lead">{intro}</p>
      {langLinks.length > 0 && (
        <p className="langlinks"><span>{t.alsoIn}</span>{langLinks.map((l) => <Link prefetch={false} key={l.href} href={l.href} hrefLang={l.hrefLang}>{l.label}</Link>)}</p>
      )}

      <section>
        <div className="bar"><h2>{t.latestOpenings}</h2>{page > 1 && <span className="co">{t.pageOf(page, lastPage)}</span>}</div>
        {error && <p className="err">{t.loadError}</p>}
        <div className="list">
          {featured.map((j) => <JobCard key={j.id} job={j} />)}
          {interleave(jobs.map((j) => <JobCard key={j.id} job={j} />), pagePartners.map((j) => <PartnerCard key={j.id} job={j} />))}
        </div>
        {!jobs.length && !featured.length && !pagePartners.length && (
          <div className="empty">{t.noOpenings}<br /><br /><Link prefetch={false} className="btn ghost" href={home}>{t.seeAllJobs}</Link></div>
        )}
        {total > PER_PAGE && (
          <div className="pager">
            {page > 1 && <Link prefetch={false} className="btn ghost" href={href(1)}>{t.first}</Link>}
            {page > 1 && <Link prefetch={false} className="btn ghost" href={href(page - 1)}>{t.previous}</Link>}
            <span style={{ alignSelf: "center" }}>{t.pageOf(page, lastPage)}</span>
            {page < lastPage && <Link prefetch={false} className="btn ghost" href={href(page + 1)}>{t.next}</Link>}
            {page < lastPage && <Link prefetch={false} className="btn ghost" href={href(lastPage)}>{t.last}</Link>}
          </div>
        )}
      </section>

      {page === 1 && children}

      {page === 1 && faqs.length > 0 && (
        <section className="faq">
          <h2>{t.faqTitle}</h2>
          {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>
      )}

      {related.length > 0 && (
        <section>
          <h2>{t.relatedSearches}</h2>
          <div className="cats">{related.map((r) => <Link prefetch={false} className="cat" key={r.href} href={r.href}>{r.label}</Link>)}</div>
        </section>
      )}
    </div>
  );
}
