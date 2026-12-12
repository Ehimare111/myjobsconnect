/** Newest scholarships from public news feeds (RSS), as tip-offs for the admin. Nigeria-focused feeds come first. */
export type Lead = { title: string; link: string; date: string | null; source: string; nigeria: boolean; otherCountry: boolean };

const FEEDS: { source: string; url: string; filter?: RegExp; nigeriaFeed?: boolean }[] = [
  { source: "Scholars4Dev (for Nigerians)", url: "https://www.scholars4dev.com/tag/scholarships-for-nigerians/feed/", nigeriaFeed: true },
  { source: "Opportunities for Africans", url: "https://www.opportunitiesforafricans.com/category/scholarships/feed/" },
  { source: "Opportunity Desk (Africa)", url: "https://opportunitydesk.org/category/search-by-region/africa/feed/", filter: /scholar|bursar|studentship|fully funded|tuition|masters|phd|undergraduate/i },
];

const OTHER = /\b(south africans?|kenyans?|ghanaians?|ugandans?|tanzanians?|rwandans?|zambians?|zimbabweans?|ethiopians?|egyptians?|moroccans?|malawians?)\b/i;

const decode = (s: string) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, "").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16))).replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

const tag = (item: string, name: string) => decode(item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"))?.[1] ?? "");

async function readFeed(f: (typeof FEEDS)[number]): Promise<Lead[]> {
  const res = await fetch(f.url, { headers: { "user-agent": "myjobsconnect-scholarship-leads/1.0" }, next: { revalidate: 3600 }, signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`${f.source}: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(([, item]) => {
    const title = tag(item, "title");
    const cats = [...item.matchAll(/<category>([\s\S]*?)<\/category>/gi)].map((m) => decode(m[1])).join(" ");
    const text = `${title} ${cats} ${tag(item, "description").slice(0, 600)}`;
    const pub = tag(item, "pubDate");
    return {
      title, link: tag(item, "link"), source: f.source,
      date: pub && !isNaN(Date.parse(pub)) ? new Date(pub).toISOString() : null,
      nigeria: Boolean(f.nigeriaFeed) || /nigeria/i.test(text),
      otherCountry: OTHER.test(title) && !/nigeria|(?<!south )africans?\b/i.test(title),
      _keep: !f.filter || f.filter.test(text),
    };
  }).filter((l) => l._keep && l.title && /^https?:\/\//.test(l.link)).map(({ _keep, ...l }) => (void _keep, l));
}

export async function scholarshipLeads(): Promise<{ leads: Lead[]; failed: string[] }> {
  const results = await Promise.allSettled(FEEDS.map(readFeed));
  const failed = FEEDS.filter((_, i) => results[i].status === "rejected").map((f) => f.source);
  const seen = new Set<string>();
  const leads = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []))
    .filter((l) => { const k = l.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60); if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => Number(a.otherCountry) - Number(b.otherCountry) || Number(b.nigeria) - Number(a.nigeria) || (b.date ?? "").localeCompare(a.date ?? ""));
  return { leads, failed };
}
