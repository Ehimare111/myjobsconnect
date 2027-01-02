import type { Metadata } from "next";
import ChannelCard from "@/components/ChannelCard";
import Link from "next/link";
import { headers } from "next/headers";
import Form from "next/form";
import AutoForm from "@/components/AutoForm";
import JobCard from "@/components/JobCard";
import ScholarshipCard from "@/components/ScholarshipCard";
import { popularPosts, publishedPosts } from "@/lib/postsData";
import { siteShare } from "@/components/SiteDocument";
import SetupNotice from "@/components/SetupNotice";
import { PartnerCard } from "@/components/PartnerJobs";
import { interleave, mixPage } from "@/lib/mixPages";
import { partnerJobs, partnerQuery, partnersConfigured, type PartnerJob } from "@/lib/partners";
import { CITIES, cityLabel, JOB_TYPES, LEVELS, type Job } from "@/lib/jobs";
import { getIndustries } from "@/lib/industries";
import { LANDINGS, landingFor } from "@/lib/landings";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/jobPosting";
import { getT } from "@/lib/lang";
import { COMPANY_PQ, companyPQLabel } from "@/lib/companyPQ";
import { hreflangs } from "@/lib/langLandings";
import { visitorIp } from "@/lib/host";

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
const HERO_IMAGE = HERO_PHOTO ? heroUrl(3600, 92) : "";
// Big screens get the sharpest photo only on high-density displays; phones get a phone-sized copy.
const HERO_DESKTOP = `image-set(url("${heroUrl(1920, 85)}") 1x, url("${HERO_IMAGE}") 2x)`;
const HERO_PHONE = `url("${heroUrl(1200, 85)}")`;
// Photo by The Jopwell Collection: https://unsplash.com/photos/a-woman-standing-in-an-office-holding-a-binder-FbJhad0kwtM

/** Search and filter views are copies of the home page: point Google at the clean URL and keep them out of the index. */
export async function generateMetadata({ searchParams }: PageProps<"/">): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = ["q", "city", "industry", "type", "level", "sort"].some((k) => list(sp[k]).length > 0);
  const page = Math.max(1, parseInt(one(sp.page)) || 1);
  const openGraph = { ...siteShare, url: "/" };
  if (filtered) return { alternates: { canonical: "/" }, robots: { index: false, follow: true }, openGraph };
  // The home page in Pidgin, Yoruba, Hausa and Igbo lives at /pcm, /yo, /ha and /ig.
  return { alternates: { canonical: page > 1 ? `/?page=${page}` : "/", languages: page > 1 ? undefined : hreflangs("/", (_, slug) => slug === "") }, openGraph };
}

export default async function Home({ searchParams }: PageProps<"/">) {
  if (!supabaseConfigured) return <SetupNotice />;
  const sp = await searchParams;
  const t = await getT();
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
  const h = await headers();
  const visitor = {
    ip: visitorIp(h) || "0.0.0.0",
    userAgent: h.get("user-agent") || "Mozilla/5.0",
  };
  const searching = Boolean(q || city || industries.length || types.length || level);
  const [{ count: ownCount, error: countError }, { count: facetCount }, { data: stats }, partners, { data: featuredRows }, scholarships, articles] = await Promise.all([
    filtered(true),
    supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "live").gt("expires_at", now),
    // Only published numbers are readable by visitors (row-level security).
    supabase.from("site_stats").select("open_jobs, employers, added_today").eq("id", 1).eq("published", true).maybeSingle(),
    partnersConfigured() ? partnerJobs(partnerQuery(q, city, industries), visitor, 60, { google: !q && !city && !industries.length }).catch((): PartnerJob[] => []) : Promise.resolve([] as PartnerJob[]),
    // Featured jobs that match the search are pinned above the list on the first page.
    page === 1 ? filtered(false).gt("featured_until", now).order("featured_until", { ascending: false }).limit(6) : Promise.resolve({ data: [] }),
    // The newest scholarships are mixed into the first page of jobs when nobody is searching.
    page === 1 && !searching ? publishedPosts("scholarship", 3).catch(() => []) : Promise.resolve([]),
    page === 1 && !searching ? popularPosts("blog", 6).catch(() => []) : Promise.resolve([]),
  ]);
  const ownTotal = ownCount ?? 0;
  // Each page mixes a few partner jobs in with our own, so partner jobs aren't all left on the last pages.
  const slice = mixPage(page, PER_PAGE, ownTotal, partners.length);
  const { data, error: rangeError } = slice.ownCount
    ? await query.range(slice.ownFrom, slice.ownFrom + slice.ownCount - 1)
    : { data: [], error: null };
  const error = countError ?? rangeError;
  const featured = (featuredRows ?? []) as Job[];
  const featuredIds = new Set(featured.map((j) => j.id));
  const jobs = ((data ?? []) as Job[]).filter((j) => !featuredIds.has(j.id));
  const pagePartners = partners.slice(slice.partnerFrom, slice.partnerFrom + slice.partnerCount);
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
      <strong>{anyJobs ? t.noMatch : t.noJobs}</strong><br />
      {anyJobs ? t.tryDifferent : t.beFirst}<br /><br />
      <Link prefetch={false} className="btn ghost" href={anyJobs ? "/" : "/post"}>{anyJobs ? t.clearFilters : t.postJob}</Link>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SITE_JSON_LD }} />
      {HERO_IMAGE && <link rel="preconnect" href="https://images.unsplash.com" />}
      <section className="top heroX">
        <div className="heroX-bg" aria-hidden="true" style={HERO_IMAGE ? { backgroundImage: HERO_DESKTOP } : undefined} />
        {!HERO_IMAGE && (
          <div className="heroX-art" aria-hidden="true">
            <span className="ring r1" /><span className="ring r2" /><span className="sunball" />
          </div>
        )}
        {!HERO_IMAGE && <div className="heroX-chips" aria-hidden="true">
          <span className="chip"><b>New</b> Graduate Trainee · Lagos</span>
          <span className="chip">Pharmacist · Abuja</span>
          <span className="chip">Remote · Customer Support</span>
        </div>}
        <div className="wrap hero heroX-in">
          <div className="heroX-intro" style={HERO_IMAGE ? ({ "--hero": HERO_PHONE } as React.CSSProperties) : undefined}>
            <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="heroX-h"><span>{t.hero1}</span> <span>{t.hero2}</span> <span className="hl">{t.hero3}</span></h1>
          <p className="heroX-sub">{t.heroSub}</p>
          </div>
          <Form prefetch={false} action="/" className="search glass" role="search">
            <input name="q" type="search" placeholder={t.searchPlaceholder} defaultValue={q} aria-label={t.keyword} />
            <select name="city" defaultValue={city} aria-label={t.location}>
              <option value="">{t.allLocations}</option>
              {CITIES.map((c) => <option key={c} value={c}>{cityLabel(c)}</option>)}
            </select>
            <select name="industry" defaultValue={industries.length === 1 ? industries[0] : ""} aria-label={t.industry}>
              <option value="">{t.allIndustries}</option>
              {INDUSTRIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <button className="btn sun" type="submit"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>{t.searchJobs}</button>
          </Form>
          <nav className="popular" aria-label={t.popular}>
            <span>{t.popular}</span>
            {Object.entries(LANDINGS).map(([slug, l]) => <Link prefetch={false} key={slug} href={`/${slug}`}>{l.label}</Link>)}
          </nav>
          {stats && (
            <div className="stats">
              <span><strong>{stats.open_jobs.toLocaleString("en-NG")}</strong> {t.openJobs}</span>
              <span><strong>{stats.employers.toLocaleString("en-NG")}</strong> {t.employersStat}</span>
              <span><strong>{stats.added_today.toLocaleString("en-NG")}</strong> {t.addedToday}</span>
            </div>
          )}
          <ChannelCard compact place="channel-home" />
        </div>
      </section>

      <div className="wrap">
        <div className="main">
          <AutoForm>
            <details className="filters" open={nFilters > 0 ? true : undefined}>
              <summary>{t.filters}{nFilters ? ` (${nFilters})` : ""}</summary>
              <aside>
                {q && <input type="hidden" name="q" value={q} />}
                {city && <input type="hidden" name="city" value={city} />}
                {sort !== "new" && <input type="hidden" name="sort" value={sort} />}
                <h2>{t.industry}</h2>
                {INDUSTRIES.map((i) => (
                  <label className="opt" key={i}>
                    <input type="checkbox" name="industry" value={i} defaultChecked={industries.includes(i)} />
                    <span>{i}</span>
                  </label>
                ))}
                <h2>{t.jobType}</h2>
                {JOB_TYPES.map((t) => (
                  <label className="opt" key={t}>
                    <input type="checkbox" name="type" value={t} defaultChecked={types.includes(t)} />
                    <span>{t}</span>
                  </label>
                ))}
                <h2><label htmlFor="lvl">{t.experience}</label></h2>
                <select id="lvl" name="level" defaultValue={level}>
                  <option value="">{t.anyLevel}</option>
                  {LEVELS.map((l) => <option key={l}>{l}</option>)}
                </select>
                <noscript><button className="btn blue" type="submit" style={{ marginTop: 12 }}>{t.applyFilters}</button></noscript>
                <p><Link prefetch={false} className="btn ghost" href="/" style={{ width: "100%", marginTop: 14 }}>{t.clearAllFilters}</Link></p>
              </aside>
            </details>
          </AutoForm>

          <section>
            <div className="bar">
              <h2>{city ? t.jobsIn(city) : t.jobs}{q ? t.jobsFor(q) : ""}</h2>
              <div style={{ display: "flex", gap: 8 }}>
                <Link prefetch={false} className="btn ghost small" href={link({ sort: sort === "pay" ? "new" : "pay" })}>
                  {sort === "pay" ? t.sortPay : t.sortNew}
                </Link>
              </div>
            </div>
            {error && <p className="err">{t.loadError}</p>}
            <div className="list">
              {featured.map((j) => <JobCard key={j.id} job={j} />)}
              {interleave(jobs.map((j, i) => {
                const s = (i + 1) % 4 === 0 ? scholarships[(i + 1) / 4 - 1] : undefined;
                return s ? [<JobCard key={j.id} job={j} />, <ScholarshipCard key={s.id} post={s} />] : <JobCard key={j.id} job={j} />;
              }), pagePartners.map((j) => <PartnerCard key={j.id} job={j} />))}
            </div>
            {!jobs.length && !featured.length && !pagePartners.length && emptyBox}
            {total > PER_PAGE && (
              <div className="pager">
                {page > 1 && <Link prefetch={false} className="btn ghost" href={pageLink(1)}>{t.first}</Link>}
                {page > 1 && <Link prefetch={false} className="btn ghost" href={pageLink(page - 1)}>{t.previous}</Link>}
                <span style={{ alignSelf: "center" }}>{t.pageOf(page, lastPage)}</span>
                {page < lastPage && <Link prefetch={false} className="btn ghost" href={pageLink(page + 1)}>{t.next}</Link>}
                {page < lastPage && <Link prefetch={false} className="btn ghost" href={pageLink(lastPage)}>{t.last}</Link>}
              </div>
            )}
            <p className="note">{t.salaryNote}</p>
          </section>
        </div>

        <div className="sec" id="industries">
          <h2>{t.browseByIndustry}</h2>
          <p className="co" style={{ margin: "0 0 12px" }}>{t.everySector}</p>
          <div className="cats">
            {INDUSTRIES.map((i) => (
              <Link prefetch={false} className="cat" key={i} href={landingFor("industry", i) ?? `/?industry=${encodeURIComponent(i)}`}>{i}</Link>
            ))}
          </div>
        </div>

        {page === 1 && !searching && (
          <>
            {articles.length > 0 && (
              <div className="sec">
                <h2>{t.menuBlog}</h2>
                <p className="co" style={{ margin: "0 0 12px" }}>{t.menuBlogSub}</p>
                <div className="cats">
                  {articles.map((a) => <Link prefetch={false} className="cat" key={a.slug} href={`/blog/${a.slug}`}>{a.title}</Link>)}
                </div>
              </div>
            )}
            <div className="sec">
              <h2>{t.menuGt}</h2>
              <p className="co" style={{ margin: "0 0 12px" }}>{t.menuGtSub}</p>
              <div className="cats">
                {Object.keys(COMPANY_PQ).map((s) => <Link prefetch={false} className="cat" key={s} href={`/past-questions/${s}`}>{companyPQLabel(s)}</Link>)}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
