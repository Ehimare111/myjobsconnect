import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

// Sites that block automated reading or forbid copying listings. We say so instead of trying.
const BLOCKED: Record<string, string> = {
  "linkedin.com": "LinkedIn",
  "indeed.com": "Indeed",
  "glassdoor.com": "Glassdoor",
  "facebook.com": "Facebook",
  "instagram.com": "Instagram",
  "x.com": "X",
  "twitter.com": "X",
};

export class LinkError extends Error {}

const MAX_BYTES = 2_000_000;
const TIMEOUT_MS = 12_000;

function blockedName(host: string) {
  const h = host.toLowerCase().replace(/^www\./, "");
  const hit = Object.keys(BLOCKED).find((d) => h === d || h.endsWith(`.${d}`));
  return hit ? BLOCKED[hit] : null;
}

function privateIp(ip: string) {
  if (isIP(ip) === 6) {
    const v = ip.toLowerCase();
    if (v.startsWith("::ffff:")) return privateIp(v.slice(7));
    return v === "::1" || v === "::" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80");
  }
  const [a, b] = ip.split(".").map(Number);
  return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
}

/** Only public http(s) addresses: never the server itself or a private network. */
async function checkUrl(raw: string): Promise<URL> {
  let u: URL;
  try { u = new URL(raw); } catch { throw new LinkError("That doesn't look like a web link."); }
  if (u.protocol !== "https:" && u.protocol !== "http:") throw new LinkError("Please use a link that starts with https://");
  if (u.username || u.password || (u.port && !["80", "443"].includes(u.port))) throw new LinkError("That link can't be read.");
  const name = blockedName(u.hostname);
  if (name) throw new LinkError(`${name} blocks automatic reading. Open the job on ${name}, copy the advert text, and paste it into the advert box instead.`);
  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (/^(localhost|.*\.local|.*\.internal)$/i.test(host)) throw new LinkError("That link can't be read.");
  const ips = isIP(host) ? [host] : (await lookup(host, { all: true }).catch(() => [])).map((r) => r.address);
  if (!ips.length) throw new LinkError("Couldn't find that website. Check the link.");
  if (ips.some(privateIp)) throw new LinkError("That link can't be read.");
  return u;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…", bull: "•", naira: "₦" };
const decode = (s: string) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
  if (e[0] === "#") { const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : ""; }
  return ENTITIES[e.toLowerCase()] ?? m;
});

function htmlToText(html: string) {
  return decode(html
    .replace(/<(script|style|noscript|svg|nav|footer|header|form|iframe|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/tr|\/section|\/article)\b[^>]*>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<[^>]+>/g, " "))
    .replace(/[ \t\f\v ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Job details published for Google (schema.org JobPosting), when the page has them. */
function jobPostingText(html: string): string | null {
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1].trim());
      const items = (Array.isArray(data) ? data : data["@graph"] ?? [data]) as Record<string, unknown>[];
      const job = items.find((i) => i && (i["@type"] === "JobPosting" || (Array.isArray(i["@type"]) && (i["@type"] as string[]).includes("JobPosting"))));
      if (!job) continue;
      const org = job.hiringOrganization as Record<string, unknown> | undefined;
      const loc = JSON.stringify(job.jobLocation ?? "").replace(/[{}"[\]]/g, " ");
      const salary = job.baseSalary ? JSON.stringify(job.baseSalary).replace(/[{}"[\]]/g, " ") : "";
      return [
        `Job title: ${job.title ?? ""}`,
        org?.name ? `Company: ${org.name}` : "",
        `Location: ${loc}`,
        job.employmentType ? `Employment type: ${job.employmentType}` : "",
        salary ? `Salary: ${salary}` : "",
        job.validThrough ? `Closing date: ${job.validThrough}` : "",
        `Description: ${htmlToText(decode(String(job.description ?? "")))}`,
      ].filter(Boolean).join("\n");
    } catch { /* not valid JSON: ignore */ }
  }
  return null;
}

/** Fetches a public web page and returns its readable text, preferring structured job data. */
export async function readPage(raw: string): Promise<{ text: string; url: string }> {
  let url = await checkUrl(raw.trim());
  let res: Response | null = null;
  for (let hop = 0; hop < 5; hop++) {
    res = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; myjobsconnect-bot/1.0; +https://myjobsconnect.co)", Accept: "text/html,application/xhtml+xml" },
      cache: "no-store",
    }).catch(() => { throw new LinkError("That website didn't respond. Try again, or copy and paste the advert text."); });
    const next = res.status >= 300 && res.status < 400 ? res.headers.get("location") : null;
    if (!next) break;
    url = await checkUrl(new URL(next, url).toString());
  }
  if (!res || !res.ok) throw new LinkError(`That page couldn't be opened (error ${res?.status ?? "?"}). It may need a login. Copy and paste the advert text instead.`);
  if (!/text\/html|application\/xhtml/i.test(res.headers.get("content-type") ?? "")) throw new LinkError("That link isn't a web page. If it's a PDF or image, copy the text and paste it instead.");
  const reader = res.body?.getReader();
  let size = 0; const chunks: Uint8Array[] = [];
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) { await reader.cancel(); break; }
    chunks.push(value);
  }
  const html = new TextDecoder().decode(Buffer.concat(chunks));
  const text = jobPostingText(html) ?? htmlToText(html);
  if (text.length < 200 || /\b(sign in|log in|login) to (view|continue|see)\b/i.test(text.slice(0, 800))) {
    throw new LinkError("Couldn't find a job advert on that page. It may need a login or load its content in a way we can't read. Copy and paste the advert text instead.");
  }
  return { text: text.slice(0, 12000), url: url.toString() };
}
