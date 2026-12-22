"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { LANG_COOKIE, LANG_NAMES, LANGS, isLang, type Lang } from "@/lib/i18n";

const LANG_PATH = /^\/(pcm|yo|ha|ig)(?=\/|$)/;

/**
 * Lets visitors read the site in English, Pidgin, Yoruba, Hausa or Igbo. The choice is kept for a year.
 * Saved pages pass `onPick`, because the browser changes their header and footer itself.
 */
export default function LangPicker({ lang, label, onPick }: { lang: Lang; label: string; onPick?: (lang: Lang) => void }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const pathname = usePathname();
  // The header and footer are drawn once and kept while moving between pages. When a link leads into or out of
  // a page with its own language (/yo/…), reload the page so they are drawn in the right language.
  const inBrowser = Boolean(onPick);
  useEffect(() => {
    if (inBrowser) return;
    const fromPath = LANG_PATH.exec(pathname)?.[1];
    const fromCookie = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]+)`))?.[1];
    const want = fromPath ?? (isLang(fromCookie) ? fromCookie : "en");
    if (want !== lang) location.reload();
  }, [pathname, lang, inBrowser]);
  return (
    <label className="langpick" title={label} data-pending={pending || undefined}>
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      <span className="sr">{label}</span>
      <select
        value={lang}
        aria-label={label}
        onChange={(e) => {
          const v = e.target.value;
          if (!isLang(v)) return;
          document.cookie = `${LANG_COOKIE}=${v}; path=/; max-age=31536000; samesite=lax`;
          if (onPick) return onPick(v);
          // Pages with their own address in each language (/yo/…) list them as hreflang links: go to that one.
          const alt = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${v === "en" ? "en-NG" : v}"]`);
          const onLangPage = LANG_PATH.test(location.pathname);
          const to = alt ? new URL(alt.href).pathname : onLangPage ? (v === "en" ? "/" : `/${v}`) : null;
          if (to && to !== location.pathname) location.assign(to);
          else start(() => router.refresh());
        }}
      >
        {LANGS.map((l) => <option key={l} value={l}>{LANG_NAMES[l]}</option>)}
      </select>
    </label>
  );
}
