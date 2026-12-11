import type { Metadata } from "next";
import WhatsAppBanner from "@/components/WhatsAppBanner";
import Link from "next/link";
import { headers } from "next/headers";
import Form from "next/form";
import AutoForm from "@/components/AutoForm";
import JobCard from "@/components/JobCard";
import SetupNotice from "@/components/SetupNotice";
import PartnerJobs from "@/components/PartnerJobs";
import { partnerJobs, partnerQuery, partnersConfigured, type PartnerJob } from "@/lib/partners";
import { CITIES, cityLabel, JOB_TYPES, LEVELS, type Job } from "@/lib/jobs";
import { getIndustries } from "@/lib/industries";
import { LANDINGS, landingFor } from "@/lib/landings";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/jobPosting";

const SITE_JSON_LD = JSON.stringify([
  { "@context": "https://schema.org", "@type": "Organization", name: "myjobsconnect", alternateName: "MJC", url: SITE_URL, logo: `${SITE_URL}/logo.png` },
  { "@context": "https://schema.org", "@type": "WebSite", name: "myjobsconnect", alternateName: "MJC", url: SITE_URL },
]);

const PER_PAGE = 15;
const list = (v: string | string[] | undefined) => (v === undefined ? [] : Array.isArray(v) ? v : [v]).filter(Boolean);
const one = (v: string | string[] | undefined) => list(v)[0] ?? "";

/** The home page photo (Unsplash License: free for commercial use). Empty shows blue and yellow artwork instead. */
const HERO_PHOTO = "https://images.unsplash.com/photo-1653669486816-660abac02954";
const heroUrl = (w: number, q: number) => `${HERO_PHOTO}?fm=jpg&q=${q}&w=${w}&auto=format&fit=crop`;
const HERO_IMAGE = HERO_PHOTO ? heroUrl(1000, 80) : "";
// The photo fills a column about 480px wide on big screens; high-density displays get a sharper copy.
const HERO_DESKTOP = `image-set(url("${heroUrl(560, 80)}") 1x, url("${HERO_IMAGE}") 2x)`;
// Photo by The Jopwell Collection: https://unsplash.com/photos/a-woman-standing-in-an-office-holding-a-binder-FbJhad0kwtM

/** Search and filter views are copies of the home page: point Google at the clean URL and keep them out of the index. */
export async function generateMetadata({ searchParams }: PageProps<"/">): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = ["q", "city", "industry", "type", "level", "sort"].some((k) => list(sp[k]).length > 0);
  const page = Math.max(1, parseInt(one(sp.page)) || 1);
  if (filtered) return { alternates: { canonical: "/" }, robots: { index: false, follow: true } };
  return { alternates: { canonical: page > 1 ? `/?page=${page}` : "/" } };
}

export default async function Home({ searchParams }: PageProps<"/">) {
  if (!supabaseConfigured) return <SetupNotice />;
  const sp = await searchParams;
  const q = one(sp.q).slice(0, 80);
  const city = one(sp.city);
  const INDUSTRIES = await getIndustries();
  const industries = list(sp.industry).filter((i) => INDUSTRIES.includes(i));
  const types = list(sp.type).filter((t) => JOB_TYPES.includes(t));
  const level = LEVELS.includes(one(sp.level)) ? one(sp.level) : "";
  const sort = one(sp.sort) === "pay" ? "pay" : "new";
  const page = Math.max(1, parseInt(one(sp.page)) || 1);

  const supabase = await createClient();
  const nowMs = new Date().getTime();
  const now = new Date(nowMs).toISOString();

  const safeQ = q.replace(/[%_,().*\\]/g, " ").trim();
  const filtered = (head: boolean) => {
    let f = supabase.from("jobs").select(head ? "id" : "*", { count: "exact", head }).eq("status", "live").gt("expires_at", now);
    if (safeQ) f = f.or(`title.ilike.%${safeQ}%,company.ilike.%${safeQ}%,description.ilike.%${safeQ}%`);
    if (city) f = f.eq("city", city);
    if (industries.length) f = f.in("industry", industries);
    if (types.length) f = f.in("job_type", types);
    if (level) f = f.eq("level", level);
    return f;
  };
  let query = filtered(false);
  query = sort === "pay"
    ? query.order("salary_max", { ascending: false, nullsFirst: false })
    : query.order("created_at", { ascending: false });
  const from = (page - 1) * PER_PAGE;
  const h = await headers();
  const visitor = {
    ip: (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "0.0.0.0",
    userAgent: h.get("user-agent") || "Mozilla/5.0",
  };
  const [{ data, count: rangeCount, error: rangeError }, { count: facetCount }, { data: stats }, partners, { data: featuredRows }] = await Promise.all([
    query.range(from, from + PER_PAGE - 1),
    supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "live").gt("expires_at", now),
    // Only published numbers are readable by visitors (row-level security).
    supabase.from("site_stats").select("open_jobs, employers, added_today").eq("id", 1).eq("published", true).maybeSingle(),
    partnersConfigured() ? partnerJobs(partnerQuery(q, city, industries), visitor, 60, { google: !q && !city && !industries.length }).catch((): PartnerJob[] => []) : Promise.resolve([] as PartnerJob[]),
    // Featured jobs that match the search are pinned above the list on the first page.
    page === 1 ? filtered(false).gt("featured_until", now).order("featured_until", { ascending: false }).limit(6) : Promise.resolve({ data: [] }),
  ]);
  const featured = (featuredRows ?? []) as Job[];
  const featuredIds = new Set(featured.map((j) => j.id));
  const jobs = ((data ?? []) as Job[]).filter((j) => !featuredIds.has(j.id));
  // Pages past our own jobs ask for rows that don't exist (PGRST103), so count them on their own.
  const pastOwn = rangeError?.code === "PGRST103";
  const error = pastOwn ? null : rangeError;
  const ownTotal = (pastOwn ? (await filtered(true)).count : rangeCount) ?? 0;
  // Own jobs come first, then partner jobs, PER_PAGE to a page across both.
  const partnerStart = Math.max(0, from - ownTotal);
  const pagePartners = partners.slice(partnerStart, partnerStart + PER_PAGE - jobs.length);
  const total = ownTotal + partners.length;
  const lastPage = Math.max(1, Math.ceil(total / PER_PAGE));
  const anyJobs = (facetCount ?? 0) > 0;
  const nFilters = industries.length + types.length + (level ? 1 : 0);

  const link = (set: { page?: number; sort?: string }) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) if (k !== "page" && k !== "sort") for (const x of list(v)) u.append(k, x);
    const s = set.sort ?? sort;
    if (s !== "new") u.set("sort", s);
    if (set.page && set.page > 1) u.set("page", String(set.page));
    return `/?${u.toString()}`;
  };
  const pageLink = (p: number) => link({ page: p });
  const emptyBox = (
    <div className="empty">
      <strong>{anyJobs ? "No jobs match these filters." : "No jobs posted yet."}</strong><br />
      {anyJobs ? "Try a different keyword or clear a filter." : "Be the first employer to post a job."}<br /><br />
      <Link className="btn ghost" href={anyJobs ? "/" : "/post"}>{anyJobs ? "Clear filters" : "Post a job"}</Link>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SITE_JSON_LD }} />
      {HERO_IMAGE && <link rel="preconnect" href="https://images.unsplash.com" />}
      <section className="hero2">
        <div className="wrap hero2-in">
          <div>
            <h1>Find your next <span className="circled">job</span> in Nigeria</h1>
            <p className="hero2-sub">New openings every day, from banking to farming. Search by job title, city or industry.</p>
            <Form action="/" className="search" role="search">
              <input name="q" type="search" placeholder="Job title, company or keyword" defaultValue={q} aria-label="Keyword" enterKeyHint="search" />
              <select name="city" defaultValue={city} aria-label="Location">
                <option value="">All locations</option>
                {CITIES.map((c) => <option key={c} value={c}>{cityLabel(c)}</option>)}
              </select>
              <select name="industry" defaultValue={industries.length === 1 ? industries[0] : ""} aria-label="Industry">
                <option value="">All industries</option>
                {INDUSTRIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <button className="btn primary" type="submit"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>Search jobs</button>
            </Form>
            <nav className="popular" aria-label="Popular searches">
              Popular:{" "}
              {Object.entries(LANDINGS).map(([slug, l], i, all) => (
                <span key={slug}><Link href={`/${slug}`}>{l.label}</Link>{i < all.length - 1 ? ", " : ""}</span>
              ))}
            </nav>
            {stats && (
              <p className="stats">
                <strong>{stats.open_jobs.toLocaleString("en-NG")}</strong> open jobs from <strong>{stats.employers.toLocaleString("en-NG")}</strong> employers,
                {" "}<strong>{stats.added_today.toLocaleString("en-NG")}</strong> of them added in the last day.
              </p>
            )}
            <WhatsAppBanner />
          </div>
          {/* The photo is a CSS background shown only on wide screens, so phones on mobile data never download it. */}
          {HERO_IMAGE && <div className="hero2-photo" aria-hidden="true" style={{ "--hero": HERO_DESKTOP } as React.CSSProperties} />}
        </div>
      </section>

      <div className="paper">
      <div className="wrap">
        <div className="main">
          <AutoForm>
            <details className="filters" open={nFilters > 0 ? true : undefined}>
              <summary>Filters{nFilters ? ` (${nFilters})` : ""}</summary>
              <aside>
                {q && <input type="hidden" name="q" value={q} />}
                {city && <input type="hidden" name="city" value={city} />}
                {sort !== "new" && <input type="hidden" name="sort" value={sort} />}
                <h3>Industry</h3>
                {INDUSTRIES.map((i) => (
                  <label className="opt" key={i}>
                    <input type="checkbox" name="industry" value={i} defaultChecked={industries.includes(i)} />
                    <span>{i}</span>
                  </label>
                ))}
                <h3>Job type</h3>
                {JOB_TYPES.map((t) => (
                  <label className="opt" key={t}>
                    <input type="checkbox" name="type" value={t} defaultChecked={types.includes(t)} />
                    <span>{t}</span>
                  </label>
                ))}
                <h3><label htmlFor="lvl">Experience</label></h3>
                <select id="lvl" name="level" defaultValue={level}>
                  <option value="">Any level</option>
                  {LEVELS.map((l) => <option key={l}>{l}</option>)}
                </select>
                <noscript><button className="btn blue" type="submit" style={{ marginTop: 12 }}>Apply filters</button></noscript>
                <p><Link className="btn ghost" href="/" style={{ width: "100%", marginTop: 14 }}>Clear all filters</Link></p>
              </aside>
            </details>
          </AutoForm>

          <section>
            <div className="bar">
              <h2>Jobs{city ? ` in ${city}` : ""}{q ? ` for “${q}”` : ""}</h2>
              <div style={{ display: "flex", gap: 8 }}>
                <Link className="btn ghost small" href={link({ sort: sort === "pay" ? "new" : "pay" })}>
                  {sort === "pay" ? "Sort: highest pay" : "Sort: newest"}
                </Link>
              </div>
            </div>
            {error && <p className="err">Couldn&apos;t load jobs right now. Please refresh.</p>}
            <div className="list">
              {featured.map((j) => <JobCard key={j.id} job={j} />)}
              {jobs.map((j) => <JobCard key={j.id} job={j} />)}
            </div>
            <PartnerJobs jobs={pagePartners} />
            {!jobs.length && !featured.length && !pagePartners.length && emptyBox}
            {total > PER_PAGE && (
              <div className="pager">
                {page > 1 && <Link className="btn ghost" href={pageLink(1)}>« First</Link>}
                {page > 1 && <Link className="btn ghost" href={pageLink(page - 1)}>Previous</Link>}
                <span style={{ alignSelf: "center" }}>Page {page} of {lastPage}</span>
                {page < lastPage && <Link className="btn ghost" href={pageLink(page + 1)}>Next</Link>}
                {page < lastPage && <Link className="btn ghost" href={pageLink(lastPage)}>Last »</Link>}
              </div>
            )}
            <p className="note">Salaries are monthly, in naira, as stated by the employer.</p>
          </section>
        </div>

        <div className="sec" id="industries">
          <h2>Browse by industry</h2>
          <div className="cats">
            {INDUSTRIES.map((i) => (
              <Link className="cat" key={i} href={landingFor("industry", i) ?? `/?industry=${encodeURIComponent(i)}`}>{i}</Link>
            ))}
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
