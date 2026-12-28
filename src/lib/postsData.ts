import { createClient as createSupabase } from "@supabase/supabase-js";
import type { Category, Post } from "@/lib/posts";
import { supabaseConfigured } from "@/lib/supabase/server";

// Public posts are read without the visitor's cookies, so these pages can be saved and reused.
// Errors are thrown, so a database hiccup keeps the last good copy of a page instead of saving an empty one or a 404.
export function publicClient() {
  return createSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } });
}

export async function publishedPosts(category?: Category, limit = 100): Promise<Post[]> {
  if (!supabaseConfigured) return [];
  let q = publicClient().from("posts").select("*").eq("published", true).order("published_at", { ascending: false }).limit(limit);
  if (category) q = q.eq("category", category);
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function publishedPost(slug: string): Promise<Post | null> {
  if (!supabaseConfigured || !/^[a-z0-9-]{1,90}$/.test(slug)) return null;
  const { data, error } = await publicClient().from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (error) throw error;
  return (data as Post) ?? null;
}

/** The most-read articles, for links from the home page and from other articles. */
export async function popularPosts(category: Category, limit: number): Promise<Pick<Post, "slug" | "title">[]> {
  if (!supabaseConfigured) return [];
  const { data, error } = await publicClient().from("posts").select("slug, title").eq("published", true).eq("category", category)
    .order("views", { ascending: false }).order("published_at", { ascending: false }).limit(limit);
  if (error) throw error;
  return data ?? [];
}
