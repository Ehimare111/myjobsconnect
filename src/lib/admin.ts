import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Use at the top of every admin page and action. Non-admins get a 404.
export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin");
  const { data: ok } = await supabase.rpc("is_admin");
  if (ok !== true) notFound();
  return { supabase, user };
}
