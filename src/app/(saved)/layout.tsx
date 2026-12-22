import SiteDocument, { siteMetadata, siteViewport } from "@/components/SiteDocument";
import { SavedFooter, SavedHeader } from "@/components/SavedChrome";
import { HTML_LANG } from "@/lib/i18n";

export const metadata = siteMetadata;
export const viewport = siteViewport;

/** Pages without a shorter time of their own are rebuilt at most once a day. */
export const revalidate = 86400;

/**
 * Pages that are the same for everyone, so Vercel saves one copy and reuses it.
 * Nothing under this folder may read cookies, headers or the signed-in user on the server: that would make
 * Next.js build the page again for every visitor. The browser fills in the visitor's language and sign-in button.
 */
export default function SavedLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument htmlLang={HTML_LANG.en} header={<SavedHeader />} footer={<SavedFooter year={new Date().getFullYear()} />}>
      {children}
    </SiteDocument>
  );
}
