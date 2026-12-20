import type { Metadata } from "next";
import Guide from "@/components/Guide";
import Landing from "@/components/Landing";
import type { GuideSection } from "@/lib/landingGuides";
import { HAUSA_GUIDES } from "@/lib/guides/hausa";
import { IGBO_GUIDES } from "@/lib/guides/igbo";
import { PIDGIN_GUIDES } from "@/lib/guides/pidgin";
import { YORUBA_GUIDES } from "@/lib/guides/yoruba";
import { withYear } from "@/lib/landings";
import { LANG_NAMES } from "@/lib/i18n";
import { hreflangs, LANG_LANDINGS, langPath, OTHER_LANGS, type LangLanding, type OtherLang } from "@/lib/langLandings";

/** Long-form guides for language pages, by language and slug. */
const LANG_GUIDES: Record<OtherLang, Record<string, GuideSection[]>> = { pcm: PIDGIN_GUIDES, yo: YORUBA_GUIDES, ha: HAUSA_GUIDES, ig: IGBO_GUIDES };

/** The English page and the other translations of one language page, for hreflang and the "Also in" links. */
function alternates(lang: OtherLang, slug: string) {
  const l = LANG_LANDINGS[lang][slug];
  const enPath = slug === "" ? "/" : l.en ? `/${l.en}` : null;
  const same = (x: LangLanding, s: string) => (slug === "" ? s === "" : Boolean(l.en) && x.en === l.en);
  const langs = hreflangs(enPath, same);
  langs[lang] = langPath(lang, slug);
  return langs;
}

export function langPageMetadata(lang: OtherLang, slug: string, page: number): Metadata {
  const l = LANG_LANDINGS[lang][slug];
  const path = langPath(lang, slug);
  return {
    title: withYear(l.h1) + (page > 1 ? ` (${page})` : ""),
    description: withYear(l.description),
    alternates: { canonical: page > 1 ? `${path}?page=${page}` : path, languages: page > 1 ? undefined : alternates(lang, slug) },
    openGraph: { title: withYear(l.h1), description: withYear(l.description), url: path, images: ["/logo.png"], locale: lang },
  };
}

export function LangPage({ lang, slug, page }: { lang: OtherLang; slug: string; page: number }) {
  const pages = LANG_LANDINGS[lang];
  const l = pages[slug];
  const alts = alternates(lang, slug);
  const guide = LANG_GUIDES[lang][slug];
  const langLinks = Object.entries(alts)
    .filter(([code]) => code !== lang && code !== "x-default")
    .map(([code, href]) => ({ href, hrefLang: code, label: LANG_NAMES[code === "en-NG" ? "en" : (code as OtherLang)] }));
  return (
    <Landing
      path={langPath(lang, slug)}
      home={langPath(lang, "")}
      page={page}
      h1={withYear(l.h1)}
      intro={withYear(l.intro)}
      jobFilter={l.jobFilter}
      partner={l.partner}
      langLinks={langLinks}
      faqs={l.faqs.map((f) => ({ q: withYear(f.q), a: withYear(f.a) }))}
      related={Object.entries(pages).filter(([s]) => s !== slug).map(([s, x]) => ({ href: langPath(lang, s), label: x.label }))}
    >
      {guide && <Guide sections={guide} year={withYear} />}
    </Landing>
  );
}

/** hreflang links and "Also in" links for an English page in LANDINGS. */
export function englishAlternates(landing: string) {
  const langs = hreflangs(`/${landing}`, (x) => x.en === landing);
  const links = OTHER_LANGS.filter((l) => langs[l]).map((l) => ({ href: langs[l], hrefLang: l, label: LANG_NAMES[l] }));
  return { languages: links.length ? langs : undefined, links };
}


