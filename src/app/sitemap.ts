import { COMPANY_PQ } from "@/lib/companyPQ";
import type { MetadataRoute } from "next";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/jobPosting";
import { LANDINGS } from "@/lib/landings";
import { LANG_LANDINGS, langPath, OTHER_LANGS } from "@/lib/langLandings";
import { pastQuestionsPage } from "@/lib/relatedPages";
import { supabaseConfigured } from "@/lib/supabase/server";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "hourly", priority: 1 },
    ...Object.keys(LANDINGS).map((s) => ({ url: `${SITE_URL}/${s}`, changeFrequency: "daily" as const, priority: 0.9 })),
    // Job pages in Pidgin, Yoruba, Hausa and Igbo.
    ...OTHER_LANGS.flatMap((l) => Object.keys(LANG_LANDINGS[l]).map((s) => ({ url: `${SITE_URL}${langPath(l, s)}`, changeFrequency: "daily" as const, priority: 0.8 }))),
    { url: `${SITE_URL}/employers`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/post`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/cv-writing`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/blog`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/scholarships`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/past-questions/graduate-trainee`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/past-questions/civil-service`, changeFrequency: "weekly", priority: 0.7 },
    ...Object.keys(COMPANY_PQ).map((s) => ({ url: `${SITE_URL}/past-questions/${s}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
  if (!supabaseConfigured) return pages;
  const supabase = createSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    auth: { persistSession: false },
  });
  const { data: posts } = await supabase.from("posts").select("slug, updated_at, title, category, pdf_name").eq("published", true).limit(5000);
  const { data } = await supabase.from("jobs").select("id, created_at")
    .eq("status", "live").gt("expires_at", new Date().toISOString())
    .order("created_at", { ascending: false }).limit(5000);
  return [
    ...pages,
    ...(posts ?? []).filter((p) => !pastQuestionsPage(p)).map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated_at, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...(data ?? []).map((j) => ({ url: `${SITE_URL}/jobs/${j.id}`, lastModified: j.created_at, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
