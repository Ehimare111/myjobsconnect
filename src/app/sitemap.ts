import type { MetadataRoute } from "next";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/jobPosting";
import { supabaseConfigured } from "@/lib/supabase/server";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/post`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
  if (!supabaseConfigured) return pages;
  const supabase = createSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    auth: { persistSession: false },
  });
  const { data } = await supabase.from("jobs").select("id, created_at")
    .eq("status", "live").gt("expires_at", new Date().toISOString())
    .order("created_at", { ascending: false }).limit(5000);
  return [
    ...pages,
    ...(data ?? []).map((j) => ({ url: `${SITE_URL}/jobs/${j.id}`, lastModified: j.created_at, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
