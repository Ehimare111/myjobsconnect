import { unstable_cache } from "next/cache";

// Jobs from partner job search engines (Jooble and Careerjet publisher APIs, and JSearch).
// Each source is switched on by adding its API key in Vercel:
//   JOOBLE_API_KEY     from https://ng.jooble.org/api/about
//   CAREERJET_API_KEY  from a Careerjet publisher account (careerjet.com.ng/partners/api)
//   JSEARCH_API_KEY    from RapidAPI (rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch); JSearch reads Google's job results
//   The same RapidAPI key also switches on Active Jobs DB (company careers sites) once subscribed to it,
//   or set ACTIVEJOBS_API_KEY separately.
// The MyJobNigeria RSS feed needs no key. Set PARTNER_RSS_OFF=1 in Vercel to switch it off.

export type PartnerJob = {
  id: string;
  title: string;
  company: string;
  location: string;
  snippet: string;
  salary: string;
  type: string;
  date: string | null;
  url: string;
  source: "Jooble" | "Careerjet" | "JSearch" | "ActiveJobs" | "MyJobNigeria";
};

export type PartnerQuery = { keywords: string; location: string };
export type Visitor = { ip: string; userAgent: string };

const TIMEOUT_MS = 4000;

const rssOn = () => !process.env.PARTNER_RSS_OFF;
export const partnersConfigured = () => !!(process.env.JOOBLE_API_KEY || process.env.CAREERJET_API_KEY || process.env.JSEARCH_API_KEY || rssOn());

function clean(s: unknown) {
  return String(s ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

const safeUrl = (u: unknown) => {
  try {
    const url = new URL(String(u));
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
};

const isoOrNull = (d: unknown) => {
  const t = new Date(String(d ?? "")).getTime();
  return Number.isFinite(t) ? new Date(t).toISOString() : null;
};

// Jooble's free plan allows 100 requests a day, so results are cached for 6 hours per search.
const joobleSearch = unstable_cache(
  async (keywords: string, location: string): Promise<PartnerJob[]> => {
    const key = process.env.JOOBLE_API_KEY;
    if (!key) return [];
    // Each Jooble country site issues its own key, so try the Nigerian host first.
    const hosts = [process.env.JOOBLE_HOST || "ng.jooble.org", "jooble.org"];
    let res: Response | null = null;
    const errors: string[] = [];
    for (const host of hosts) {
      res = await fetch(`https://${host}/api/${encodeURIComponent(key.trim())}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keywords, location, page: 1, ResultOnPage: 30 }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
        cache: "no-store",
      });
      if (res.ok) break;
      errors.push(`${host} ${res.status} ${(await res.text()).slice(0, 120)}`);
    }
    if (!res?.ok) throw new Error(`Jooble ${errors.join(" | ")}`);
    const data = await res.json();
    return (Array.isArray(data?.jobs) ? data.jobs : []).map((j: Record<string, unknown>) => ({
      id: `jooble-${j.id}`,
      title: clean(j.title),
      company: clean(j.company),
      location: clean(j.location),
      snippet: clean(j.snippet).slice(0, 220),
      salary: clean(j.salary),
      type: clean(j.type),
      date: isoOrNull(j.updated),
      url: safeUrl(j.link),
      source: "Jooble" as const,
    }));
  },
  ["partner-jooble-v2"],
  { revalidate: 6 * 60 * 60 },
);

// Careerjet asks for the real visitor's IP and browser on each call, so it is not cached.
async function careerjetSearch({ keywords, location }: PartnerQuery, v: Visitor): Promise<PartnerJob[]> {
  const key = process.env.CAREERJET_API_KEY;
  if (!key) return [];
  const p = new URLSearchParams({
    locale_code: "en_NG",
    keywords,
    user_ip: v.ip,
    user_agent: v.userAgent,
    sort: "date",
    page_size: "30",
    fragment_size: "200",
  });
  if (location) p.set("location", location);
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://myjobsconnect.co";
  let res = await fetch(`https://search.api.careerjet.net/v4/query?${p}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${key.trim()}:`).toString("base64")}`, Referer: site },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (res.status === 401 || res.status === 403) {
    // Older Careerjet accounts have an affiliate ID instead of an API key.
    const first = `${res.status} ${(await res.text()).slice(0, 120)}`;
    const legacy = new URLSearchParams(p);
    legacy.set("affid", key.trim());
    legacy.set("pagesize", "30");
    legacy.set("url", site);
    res = await fetch(`http://public.api.careerjet.net/search?${legacy}`, { headers: { Referer: site }, signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
    if (!res.ok) throw new Error(`Careerjet v4 ${first} | legacy ${res.status}`);
    const d = await res.json().catch(() => null);
    if (d?.type !== "JOBS") throw new Error(`Careerjet v4 ${first} | legacy ${JSON.stringify(d)?.slice(0, 120)}`);
    return mapCareerjet(d.jobs);
  }
  if (!res.ok) throw new Error(`Careerjet ${res.status} ${(await res.text()).slice(0, 120)}`);
  const data = await res.json();
  if (data?.type !== "JOBS" || !Array.isArray(data.jobs)) return [];
  return mapCareerjet(data.jobs);
}

function mapCareerjet(jobs: unknown): PartnerJob[] {
  if (!Array.isArray(jobs)) return [];
  return jobs.map((j: Record<string, unknown>, i: number) => ({
    id: `careerjet-${i}-${safeUrl(j.url)}`,
    title: clean(j.title),
    company: clean(j.company),
    location: clean(j.locations),
    snippet: clean(j.description).slice(0, 220),
    salary: clean(j.salary),
    type: "",
    date: isoOrNull(j.date),
    url: safeUrl(j.url),
    source: "Careerjet" as const,
  }));
}

// JSearch's free plan allows only 200 requests a month, so it is used only for a fixed set of
// searches (the home page and the landing pages), each cached for 3 days: about 130 requests a month.
const jsearchSearch = unstable_cache(
  async (keywords: string, location: string): Promise<PartnerJob[]> => {
    const key = process.env.JSEARCH_API_KEY;
    if (!key) return [];
    const host = process.env.JSEARCH_HOST || "jsearch.p.rapidapi.com";
    const query = `${keywords ? `${keywords} jobs` : "jobs"} in ${location || "Nigeria"}`;
    const p = new URLSearchParams({ query, page: "1", num_pages: "1", country: "ng", date_posted: "month" });
    const headers = { "X-RapidAPI-Key": key.trim(), "X-RapidAPI-Host": host, "x-api-key": key.trim() };
    // JSearch moved its search to /search-v2 in 2026; the old /search is kept as a fallback.
    let res = await fetch(`https://${host}/search-v2?${p}`, { headers, signal: AbortSignal.timeout(8000), cache: "no-store" });
    if (res.status === 404) res = await fetch(`https://${host}/search?${p}`, { headers, signal: AbortSignal.timeout(8000), cache: "no-store" });
    if (!res.ok) throw new Error(`JSearch ${res.status} ${(await res.text()).slice(0, 120)}`);
    const data = await res.json();
    // v2 returns { data: { jobs: [...], cursor } }; v1 returned { data: [...] }.
    const list = Array.isArray(data?.data) ? data.data : Array.isArray(data?.data?.jobs) ? data.data.jobs : [];
    if (!list.length) console.error("JSearch: no jobs", JSON.stringify(data).slice(0, 200));
    return list.map((j: Record<string, unknown>) => {
      const min = Number(j.job_min_salary) || 0, max = Number(j.job_max_salary) || 0;
      const cur = clean(j.job_salary_currency) === "NGN" ? "₦" : `${clean(j.job_salary_currency)} `;
      const per = clean(j.job_salary_period).toLowerCase();
      const salary = min || max ? `${cur}${[min, max].filter(Boolean).map((n) => n.toLocaleString("en-NG")).join(" to ")}${per ? ` per ${per}` : ""}` : "";
      const typ = clean(j.job_employment_type).toLowerCase().replace(/_/g, "-");
      return {
        id: `jsearch-${clean(j.job_id).slice(0, 80)}`,
        title: clean(j.job_title),
        company: clean(j.employer_name),
        location: [j.job_city, j.job_state].map(clean).filter(Boolean).join(", ") || "Nigeria",
        snippet: clean(j.job_description).slice(0, 220),
        salary,
        type: typ ? typ[0].toUpperCase() + typ.slice(1) : "",
        date: isoOrNull(j.job_posted_at_datetime_utc),
        url: safeUrl(j.job_apply_link),
        source: "JSearch" as const,
      };
    });
  },
  ["partner-jsearch-v2"],
  { revalidate: 3 * 24 * 60 * 60 },
);

// Active Jobs DB's free plan allows 25 requests and 250 jobs a month. One request every 14 days
// fetches up to 100 Nigerian jobs from company careers sites (about 200 jobs a month); every search
// then filters that one list, so searches cost nothing extra.
let activeJobsFailedAt = 0;
const activeJobsAll = unstable_cache(
  async (): Promise<PartnerJob[]> => {
    const key = process.env.ACTIVEJOBS_API_KEY || process.env.JSEARCH_API_KEY;
    if (!key) return [];
    const host = process.env.ACTIVEJOBS_HOST || "active-jobs-db.p.rapidapi.com";
    const headers = { "X-RapidAPI-Key": key.trim(), "X-RapidAPI-Host": host };
    const get = (path: string, q: Record<string, string>) =>
      fetch(`https://${host}${path}?${new URLSearchParams(q)}`, { headers, signal: AbortSignal.timeout(10000), cache: "no-store" });
    // The API moved to /active-ats with a time_frame setting (minimum 100 jobs a request); the older
    // /active-ats-7d address is tried if the new one isn't on this listing.
    let res = await get("/active-ats", { time_frame: "7d", location: "Nigeria", description_format: "text", limit: "100" });
    if (res.status === 404) res = await get("/active-ats-7d", { location_filter: "Nigeria", description_type: "text", limit: "100", offset: "0" });
    if (!res.ok) throw new Error(`ActiveJobs ${res.status} ${(await res.text()).slice(0, 120)}`);
    const data = await res.json();
    const list: Record<string, unknown>[] = Array.isArray(data) ? data : Array.isArray(data?.jobs) ? data.jobs : [];
    console.log(`ActiveJobs: ${list.length} jobs`, list[0] ? Object.keys(list[0]).slice(0, 40).join(",") : JSON.stringify(data).slice(0, 200));
    return list.map((j) => {
      const locs = Array.isArray(j.locations_derived) ? (j.locations_derived as unknown[]).map(clean).filter(Boolean) : [];
      const types = Array.isArray(j.employment_type) ? (j.employment_type as unknown[]).map(clean) : [clean(j.employment_type)];
      const typ = (types.find(Boolean) ?? "").toLowerCase().replace(/_/g, "-");
      return {
        id: `activejobs-${clean(j.id).slice(0, 60)}`,
        title: clean(j.title),
        company: clean(j.organization),
        location: (locs[0] ?? "Nigeria").replace(/, Nigeria$/, ""),
        snippet: clean(j.description_text).slice(0, 220),
        salary: "",
        type: typ ? typ[0].toUpperCase() + typ.slice(1) : "",
        date: isoOrNull(j.date_posted),
        url: safeUrl(j.url),
        source: "ActiveJobs" as const,
        _where: locs.join(" ").toLowerCase(),
      } as PartnerJob & { _where: string };
    });
  },
  ["partner-activejobs-v2"],
  { revalidate: 14 * 24 * 60 * 60 },
);

// Jobs from RSS feeds of other Nigerian job sites. Like the API jobs, they are shown only as cards
// that link to the job on that site (nofollow); they get no page of their own on our site.
const RSS_FEEDS = [{ source: "MyJobNigeria" as const, url: "https://www.myjobnigeria.com/feed/" }];
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const rssTag = (item: string, name: string) =>
  clean((item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"))?.[1] ?? "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16))));

// Each feed is read once an hour on the server and shared by every search.
const rssAll = unstable_cache(
  async (): Promise<(PartnerJob & { _text: string })[]> => {
    const lists = await Promise.allSettled(RSS_FEEDS.map(async (f) => {
      const res = await fetch(f.url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; MyJobsConnect/1.0; +https://myjobsconnect.co)" }, signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
      if (!res.ok) throw new Error(`${f.source} RSS ${res.status}`);
      const xml = await res.text();
      return [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(([, item]) => {
        const full = rssTag(item, "title");
        // Titles usually read "Job title at Company – Place" or "Job title via Recruiter – Place".
        const at = full.match(/^(.*?)\s+(?:at|via)\s+(.+)$/i);
        const title = at ? at[1] : full;
        const company = at ? at[2].replace(/\s+[–—-]\s+[^–—-]+$/, "") : "";
        const place = full.match(/\s+[–—-]\s+([^–—-]+)$/)?.[1] ?? "";
        const cats = [...item.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/gi)].map((m) => rssTag(`<c>${m[1]}</c>`, "c")).filter(Boolean);
        const snippet = rssTag(item, "description").replace(/\s*(\[(…|&hellip;|\.\.\.)\]|The post .*$)/gi, "").slice(0, 220);
        const url = safeUrl(rssTag(item, "link"));
        return {
          id: `rss-${url}`,
          title, company,
          location: place || (NG_PLACES.find((p) => new RegExp(`\\b${p}\\b`, "i").test(`${full} ${cats.join(" ")} ${snippet}`)) ?? "Nigeria"),
          snippet, salary: "", type: "",
          date: isoOrNull(rssTag(item, "pubDate")),
          url, source: f.source,
          _text: `${full} ${cats.join(" ")} ${snippet}`.toLowerCase(),
        };
      });
    }));
    for (const r of lists) if (r.status === "rejected") console.error("Partner RSS:", r.reason?.message ?? r.reason);
    return lists.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  },
  ["partner-rss-v1"],
  { revalidate: 60 * 60 },
);

const NG_PLACES = ["Lagos", "Abuja", "Port Harcourt", "Ibadan", "Kano", "Benin", "Enugu", "Kaduna", "Abeokuta", "Owerri", "Uyo", "Calabar", "Warri", "Jos", "Ilorin", "Asaba", "Akure", "Onitsha", "Remote"];

async function rssSearch(keywords: string, location: string): Promise<PartnerJob[]> {
  if (!rssOn()) return [];
  const words = keywords.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
  const city = location.toLowerCase().replace(/,?\s*nigeria$/, "").trim();
  const now = Date.now();
  return (await rssAll()).filter((j) => {
    if (j.date && now - new Date(j.date).getTime() > MAX_AGE_MS) return false;
    if (words.length && !words.some((w) => j._text.includes(w))) return false;
    if (city && !j._text.includes(city)) return false;
    return true;
  }).map(({ _text, ...j }) => { void _text; return j; });
}

const STOP = new Set(["and", "the", "jobs", "job", "nigeria", "in", "of", "for", "recruitment"]);
async function activeJobsSearch(keywords: string, location: string): Promise<PartnerJob[]> {
  if (Date.now() - activeJobsFailedAt < 6 * 60 * 60 * 1000) return []; // not subscribed, over the limit or down: retry in 6 hours
  let all: (PartnerJob & { _where?: string })[];
  try { all = await activeJobsAll(); } catch (e) { activeJobsFailedAt = Date.now(); throw e; }
  const words = keywords.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
  const city = location.toLowerCase().replace(/,?\s*nigeria$/, "").trim();
  return all.filter((j) => {
    const text = `${j.title} ${j.company}`.toLowerCase();
    if (words.length && !words.some((w) => text.includes(w) || (w === "remote" && (j._where ?? "").includes("remote")))) return false;
    if (city && !`${j._where ?? ""} ${j.location}`.toLowerCase().includes(city)) return false;
    return true;
  }).map(({ _where, ...j }) => { void _where; return { ...j, company: j.company.replace(/\s*\(archive-\d+\)/i, "") }; });
}

/** Searches the partners and mixes their results. A failing partner is skipped. */
export async function partnerJobs(q: PartnerQuery, v: Visitor, limit = 60, { google = false } = {}): Promise<PartnerJob[]> {
  const keywords = q.keywords.trim().slice(0, 80);
  const location = q.location.trim().slice(0, 60);
  const results = await Promise.allSettled([
    // Google results go first: they tend to have full details and direct apply links.
    google ? jsearchSearch(keywords.toLowerCase(), location.toLowerCase()) : Promise.resolve([] as PartnerJob[]),
    joobleSearch(keywords.toLowerCase(), location.toLowerCase()),
    careerjetSearch({ keywords, location }, v),
    activeJobsSearch(keywords, location),
    rssSearch(keywords, location),
  ]);
  for (const r of results) if (r.status === "rejected") console.error("Partner jobs:", r.reason?.message ?? r.reason);
  const lists = results.map((r) => (r.status === "fulfilled" ? r.value.filter((j) => j.url && j.title) : []));
  // Interleave the sources and drop duplicates by title + company.
  const seen = new Set<string>();
  const out: PartnerJob[] = [];
  for (let i = 0; out.length < limit && i < Math.max(...lists.map((l) => l.length)); i++) {
    for (const l of lists) {
      const j = l[i];
      if (!j) continue;
      const k = `${j.title}|${j.company}`.toLowerCase();
      if (seen.has(k) || out.length >= limit) continue;
      seen.add(k);
      out.push(j);
    }
  }
  return out;
}

/** Maps the site's search filters to a partner search. */
export function partnerQuery(q: string, city: string, industries: string[]): PartnerQuery {
  const location = !city || city === "Other in Nigeria" || city === "Remote" ? "Nigeria" : `${city}, Nigeria`;
  let keywords = q || industries[0]?.replace(/&/g, " ") || "";
  if (city === "Remote") keywords = `${keywords} remote`.trim();
  return { keywords, location };
}
