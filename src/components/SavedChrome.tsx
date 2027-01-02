"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { dict, isLang, LANG_COOKIE, type Lang } from "@/lib/i18n";

const CHANGED = "mjc-lang-changed";
const subscribe = (cb: () => void) => {
  window.addEventListener(CHANGED, cb);
  return () => window.removeEventListener(CHANGED, cb);
};
const cookieLang = (): Lang => {
  const v = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]+)`))?.[1];
  return isLang(v) ? v : "en";
};
/** The language the visitor picked. The saved page is in English, so that is what shows until the browser takes over. */
export const useLang = () => useSyncExternalStore(subscribe, cookieLang, () => "en" as const);

/** Supabase keeps the login in a cookie named sb-…-auth-token, split into .0, .1 … when it is long. */
const hasLoginCookie = () => /(?:^|; )sb-[^=;]+-auth-token(?:\.\d+)?=/.test(document.cookie);

/** Only decides which buttons show. The pages behind them check the login again on the server. */
function useAccount() {
  const [account, setAccount] = useState({ signedIn: false, admin: false });
  useEffect(() => {
    if (!hasLoginCookie()) return;
    let on = true;
    (async () => {
      // Loaded only for signed-in visitors, so everyone else isn't kept waiting for it.
      const { createClient } = await import("@/lib/supabase/browser");
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      if (!on || !data.session) return;
      setAccount({ signedIn: true, admin: false });
      const { data: admin } = await supabase.rpc("is_admin");
      if (on && admin === true) setAccount({ signedIn: true, admin: true });
    })().catch(() => {});
    return () => { on = false; };
  }, []);
  return account;
}

export function SavedHeader() {
  const lang = useLang();
  const { signedIn, admin } = useAccount();
  return <SiteHeader t={dict(lang)} lang={lang} signedIn={signedIn} admin={admin} onPick={() => window.dispatchEvent(new Event(CHANGED))} />;
}

export function SavedFooter({ year }: { year: number }) {
  return <SiteFooter t={dict(useLang())} year={year} />;
}
