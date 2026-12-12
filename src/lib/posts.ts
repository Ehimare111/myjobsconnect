export const CATEGORIES = {
  blog: { label: "Blog", path: "/blog" },
  scholarship: { label: "Scholarships", path: "/scholarships" },
  "graduate-trainee": { label: "Graduate trainee past questions", path: "/past-questions/graduate-trainee" },
  "civil-service": { label: "Civil service past questions", path: "/past-questions/civil-service" },
} as const;
export type Category = keyof typeof CATEGORIES;
export const isCategory = (c: string): c is Category => c in CATEGORIES;
/** Posts written in the editor (no PDF): the blog and scholarships. */
export const isWritten = (c: string) => c === "blog" || c === "scholarship";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: Category;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  pdf_name?: string | null;
  views?: number;
};

export function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 90).replace(/-+$/, "");
}

export function postDate(p: Pick<Post, "published_at" | "created_at">) {
  return new Date(p.published_at ?? p.created_at).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });
}

/** A plain-text summary for search results when no excerpt was written. */
export function summary(p: Pick<Post, "excerpt" | "body">, max = 160) {
  const text = (p.excerpt || p.body.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/[#*>\-\[\]()]/g, " ")).replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : text;
}

/** A short write-up of a post for sharing on WhatsApp, Telegram and other social apps, like jobs have. */
export function postShareSummary(p: Pick<Post, "title" | "excerpt" | "body" | "category">): { long: string; short: string } {
  const label = p.category === "blog" ? "MUST READ" : p.category === "scholarship" ? "SCHOLARSHIP" : CATEGORIES[p.category].label.toUpperCase();
  const long = [`${label}: ${p.title}`, "", summary(p, 280), "", "Read the full article here:"].join("\n");
  const short = `${p.title}${/[.!?:]$/.test(p.title) ? "" : ":"} ${summary(p, 120)} Read more:`;
  return { long, short };
}

/** Every picture placed in a post's body, as absolute URLs, for search and social previews. */
export function postImages(body: string, siteUrl: string) {
  return [...body.matchAll(/^\s*!\[[^\]]*\]\(((?:https:\/\/|\/)[^)\s]+)\)\s*$/gm)]
    .map((m) => (m[1].startsWith("/") ? `${siteUrl}${m[1]}` : m[1]));
}

/** Public storage bucket for pictures inside posts. */
export const IMAGE_BUCKET = "post-images";

/** Storage bucket holding PDFs attached to posts. */
export const PDF_BUCKET = "post-pdfs";
