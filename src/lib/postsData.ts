import { createClient as createSupabase } from "@supabase/supabase-js";
import type { Category, Post } from "@/lib/posts";
import { supabaseConfigured } from "@/lib/supabase/server";

// Public posts are read without the visitor's cookies, so these pages can be cached.
function publicClient() {
  return createSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } });
}

export async function publishedPosts(category?: Category, limit = 100): Promise<Post[]> {
  if (!supabaseConfigured) return [];
  let q = publicClient().from("posts").select("*").eq("published", true).order("published_at", { ascending: false }).limit(limit);
  if (category) q = q.eq("category", category);
  const { data } = await q;
  return (data ?? []) as Post[];
}

export async function publishedPost(slug: string): Promise<Post | null> {
  if (!supabaseConfigured || !/^[a-z0-9-]{1,90}$/.test(slug)) return null;
  const { data } = await publicClient().from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as Post) ?? null;
}
