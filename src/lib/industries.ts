import { unstable_cache } from "next/cache";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { INDUSTRIES } from "@/lib/jobs";
import { supabaseConfigured } from "@/lib/supabase/server";

export const INDUSTRIES_TAG = "industries";

// The admin-managed list of industries, cached until an admin changes it.
// Falls back to the built-in list if the table isn't set up yet.
export const getIndustries = unstable_cache(
  async (): Promise<string[]> => {
    if (!supabaseConfigured) return INDUSTRIES;
    const supabase = createSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } });
    const { data, error } = await supabase.from("industries").select("name").order("sort").order("name");
    if (error || !data?.length) return INDUSTRIES;
    return data.map((r) => r.name as string);
  },
  ["industries-v1"],
  { tags: [INDUSTRIES_TAG], revalidate: 3600 },
);
