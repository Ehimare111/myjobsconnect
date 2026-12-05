import Link from "next/link";
import { Suspense } from "react";
import Form from "next/form";
import AutoForm from "@/components/AutoForm";
import JobCard from "@/components/JobCard";
import SetupNotice from "@/components/SetupNotice";
import PartnerJobs from "@/components/PartnerJobs";
import { partnerQuery, partnersConfigured } from "@/lib/partners";
import { CITIES, JOB_TYPES, LEVELS, type Job } from "@/lib/jobs";
import { getIndustries } from "@/lib/industries";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/jobPosting";

const SITE_JSON_LD = JSON.stringify([
  { "@context": "https://schema.org", "@type": "Organization", name: "myjobsconnect", alternateName: "MJC", url: SITE_URL, logo: `${SITE_URL}/logo.png` },
  { "@context": "https://schema.org", "@type": "WebSite", name: "myjobsconnect", alternateName: "MJC", url: SITE_URL },
]);

const PER_PAGE = 20;
const list = (v: string | string[] | undefined) => (v === undefined ? [] : Array.isArray(v) ? v : [v]).filter(Boolean);
const one = (v: string | string[] | undefined) => list(v)[0] ?? "";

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

  let query = supabase.from("jobs").select("*", { count: "exact" }).eq("status", "live").gt("expires_at", now);
  const safeQ = q.replace(/[%_,().*\\]/g, " ").trim();
  if (safeQ) query = query.or(`title.ilike.%${safeQ}%,company.ilike.%${safeQ}%,description.ilike.%${safeQ}%`);
  if (city) query = query.eq("city", city);
  if (industries.length) query = query.in("industry", industries);
  if (types.length) query = query.in("job_type", types);
  if (level) query = query.eq("level", level);
  query = sort === "pay"
    ? query.order("salary_max", { ascending: false, nullsFirst: false })
    : query.order("created_at", { ascending: false });
  const from = (page - 1) * PER_PAGE;
  const [{ data, count, error }, { count: facetCount }, { data: stats }] = await Promise.all([
    query.range(from, from + PER_PAGE - 1),
    supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "live").gt("expires_at", now),
    // Only published numbers are readable by visitors (row-level security).
    supabase.from("site_stats").select("open_jobs, employers, added_today").eq("id", 1).eq("published", true).maybeSingle(),
  ]);
  const jobs = (data ?? []) as Job[];
  const total = count ?? 0;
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
  const showPartners = partnersConfigured() && page === 1;
  const emptyBox = (
    <div className="empty">
      <strong>{anyJobs ? "No jobs match these filters." : "No jobs posted yet."}</strong><br />
      {anyJobs ? "Try a different keyword or clear a filter." : "Be the first employer to post, it's free."}<br /><br />
      <Link className="btn ghost" href={anyJobs ? "/" : "/post"}>{anyJobs ? "Clear filters" : "Post a job"}</Link>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SITE_JSON_LD }} />
      <section className="top">
        <div className="wrap hero">
          <h1>Find work in any industry, anywhere in Nigeria</h1>
          <p>New openings every day, from banking to farming. Employers post for free.</p>
          <Form action="/" className="search" role="search">
            <input name="q" type="search" placeholder="Job title, company or keyword" defaultValue={q} aria-label="Keyword" />
            <select name="city" defaultValue={city} aria-label="Location">
              <option value="">All locations</option>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select name="industry" defaultValue={industries.length === 1 ? industries[0] : ""} aria-label="Industry">
              <option value="">All industries</option>
              {INDUSTRIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <button className="btn blue" type="submit">Search jobs</button>
          </Form>
          {stats && (
            <div className="stats">
              <span><strong>{stats.open_jobs.toLocaleString("en-NG")}</strong> open jobs</span>
              <span><strong>{stats.employers.toLocaleString("en-NG")}</strong> employers</span>
              <span><strong>{stats.added_today.toLocaleString("en-NG")}</strong> added in the last day</span>
            </div>
          )}
        </div>
      </section>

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
              {jobs.length ? jobs.map((j) => <JobCard key={j.id} job={j} />) : !showPartners && emptyBox}
            </div>
            {total > PER_PAGE && (
              <div className="pager">
                {page > 1 && <Link className="btn ghost" href={pageLink(page - 1)}>Previous</Link>}
                <span style={{ alignSelf: "center" }}>Page {page} of {Math.ceil(total / PER_PAGE)}</span>
                {from + PER_PAGE < total && <Link className="btn ghost" href={pageLink(page + 1)}>Next</Link>}
              </div>
            )}
            <p className="note">Salaries are monthly, in naira, as stated by the employer.</p>
            {showPartners && (
              <Suspense fallback={<p className="ploading">Loading more jobs…</p>}>
                <PartnerJobs query={partnerQuery(q, city, industries)} empty={jobs.length ? null : emptyBox} />
              </Suspense>
            )}
          </section>
        </div>

        <div className="sec" id="industries">
          <h2>Browse by industry</h2>
          <p className="co" style={{ margin: "0 0 12px" }}>Every sector, one place.</p>
          <div className="cats">
            {INDUSTRIES.map((i) => (
              <Link className="cat" key={i} href={`/?industry=${encodeURIComponent(i)}`}>{i}</Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
