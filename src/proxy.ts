import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/** Pages under /pcm, /yo, /ha and /ig are always shown in that language, whatever the visitor picked before. */
const LANG_PATH = /^\/(pcm|yo|ha|ig)(\/|$)/;

// Keeps the Supabase login session fresh on every live page request.
export async function proxy(request: NextRequest) {
  const lang = LANG_PATH.exec(request.nextUrl.pathname)?.[1];
  const headers = new Headers(request.headers);
  headers.delete("x-mjc-lang");
  if (lang) headers.set("x-mjc-lang", lang);
  const next = () => NextResponse.next({ request: { headers } });
  let response = next();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        // Pass the refreshed cookies on to the page, as request.cookies does.
        headers.set("cookie", request.cookies.toString());
        response = next();
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}

// Saved pages (src/app/(saved)) are the same for everyone, so they skip this check. Keep the list in step with that folder.
export const config = {
  matcher: ["/((?!(?:jobs|blog|scholarships|past-questions|about|contact|cv-writing|employers|terms|privacy)(?:/|$)|robots\\.txt$|sitemap\\.xml$|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
