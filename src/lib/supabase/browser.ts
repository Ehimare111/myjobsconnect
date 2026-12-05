import { createBrowserClient } from "@supabase/ssr";

// Signed-in browser client, used for admin uploads that are too large to send through the server.
export function createClient() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
}
