import SiteDocument, { siteMetadata, siteViewport } from "@/components/SiteDocument";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { dict, HTML_LANG } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { getUser, isAdmin } from "@/lib/supabase/server";

export const metadata = siteMetadata;
export const viewport = siteViewport;

/** Pages built fresh for every visit, because they depend on who is visiting, their language or their search. */
export default async function LiveLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  const admin = user ? await isAdmin() : false;
  const lang = await getLang();
  const t = dict(lang);
  return (
    <SiteDocument
      htmlLang={HTML_LANG[lang]}
      header={<SiteHeader t={t} lang={lang} signedIn={Boolean(user)} admin={admin} />}
      footer={<SiteFooter t={t} year={new Date().getFullYear()} />}
    >
      {children}
    </SiteDocument>
  );
}
