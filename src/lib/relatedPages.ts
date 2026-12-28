import { COMPANY_PQ, companyPQLabel } from "@/lib/companyPQ";
import { LANDINGS } from "@/lib/landings";
import { CATEGORIES, isWritten, type Post } from "@/lib/posts";

/** Which job pages suit an article, by the words in its title. */
const TOPICS: [RegExp, string[]][] = [
  [/health|conhess|conmess|nurs|doctor|pharmac/i, ["healthcare-jobs-in-nigeria", "federal-government-jobs"]],
  [/\bun\b|unicef|ngo|humanitarian/i, ["ngo-jobs-in-nigeria", "jobs-in-abuja"]],
  [/bank/i, ["bank-jobs-in-nigeria"]],
  [/federal|\bfg\b|civil serv/i, ["federal-government-jobs"]],
  [/nnpc|nlng|exxon|\boil\b/i, ["oil-and-gas-jobs-in-nigeria"]],
  [/graduate|trainee|scholarship|gmat|dragnet|workforce/i, ["graduate-trainee-jobs", "internship-jobs-in-nigeria"]],
];
const EVERYONE = ["jobs-in-lagos", "jobs-in-abuja", "remote-jobs-in-nigeria", "graduate-trainee-jobs"];

/** Past questions PDFs download from one main page per company, not a page each. Returns that page, or null for posts with their own page. */
export function pastQuestionsPage(post: Pick<Post, "title" | "category" | "pdf_name">): string | null {
  if (isWritten(post.category) || !post.pdf_name) return null;
  const company = post.category === "graduate-trainee" && Object.entries(COMPANY_PQ).find(([, c]) => c.match.test(post.title));
  return company ? `/past-questions/${company[0]}` : CATEGORIES[post.category].path;
}

/** Pages to link to from the foot of an article: the matching past questions page, then the job pages that fit best. */
export function relatedPages(post: Pick<Post, "title" | "category">, limit = 6): { href: string; label: string }[] {
  const past = isWritten(post.category) ? [] : Object.entries(COMPANY_PQ).filter(([, c]) => c.match.test(post.title))
    .map(([slug]) => ({ href: `/past-questions/${slug}`, label: companyPQLabel(slug) }));
  const slugs = new Set([...(post.category === "graduate-trainee" ? ["graduate-trainee-jobs"] : []), ...TOPICS.filter(([re]) => re.test(post.title)).flatMap(([, s]) => s), ...EVERYONE]);
  return [...past, ...[...slugs].map((s) => ({ href: `/${s}`, label: LANDINGS[s].label }))].slice(0, limit);
}
