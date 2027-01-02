import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Guide from "@/components/Guide";
import Landing from "@/components/Landing";
import { LANDING_GUIDES } from "@/lib/landingGuides";
import { LANDINGS, withYear } from "@/lib/landings";
import { isOtherLang, OTHER_LANGS } from "@/lib/langLandings";
import { englishAlternates, LangPage, langPageMetadata } from "@/lib/langPage";

// Only the pages listed in LANDINGS and the language home pages (/pcm, /yo, /ha, /ig) exist; any other top-level address is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return [...Object.keys(LANDINGS), ...OTHER_LANGS].map((landing) => ({ landing }));
}

const pageNumber = (v: string | string[] | undefined) => Math.max(1, Number(Array.isArray(v) ? v[0] : v) || 1);

export async function generateMetadata({ params, searchParams }: PageProps<"/[landing]">): Promise<Metadata> {
  const { landing } = await params;
  const page = pageNumber((await searchParams).page);
  if (isOtherLang(landing)) return langPageMetadata(landing, "", page);
  const l = LANDINGS[landing];
  if (!l) return {};
  const path = `/${landing}`;
  return {
    title: withYear(l.h1) + (page > 1 ? ` (page ${page})` : ""),
    description: withYear(l.description),
    alternates: { canonical: page > 1 ? `${path}?page=${page}` : path, languages: page > 1 ? undefined : englishAlternates(landing).languages },
    openGraph: { title: withYear(l.h1), description: withYear(l.description), url: path, images: ["/logo.png"] },
  };
}

export default async function LandingPage({ params, searchParams }: PageProps<"/[landing]">) {
  const { landing } = await params;
  const page = pageNumber((await searchParams).page);
  if (isOtherLang(landing)) return <LangPage lang={landing} slug="" page={page} />;
  const l = LANDINGS[landing];
  if (!l) notFound();
  const guide = LANDING_GUIDES[landing];
  return (
    <Landing
      path={`/${landing}`}
      langLinks={englishAlternates(landing).links}
      page={page}
      h1={withYear(l.h1)}
      intro={withYear(l.intro)}
      jobFilter={l.jobFilter}
      partner={l.partner}
      faqs={[...l.faqs, ...(guide?.faqs ?? [])].map((f) => ({ q: withYear(f.q), a: withYear(f.a) }))}
      related={[
        ...l.related.filter((s) => LANDINGS[s]).map((s) => ({ href: `/${s}`, label: LANDINGS[s].label })),
        { href: "/", label: "All jobs" },
      ]}
    >
      <section className="tips">
        <h2>{withYear(l.tips.title)}</h2>
        <p>{l.tips.intro}</p>
        <ul>
          {l.tips.items.map((t) => (
            <li key={t.strong}><strong>{t.strong}</strong> {t.text}{t.link && <> <Link prefetch={false} href={t.link.href}>{t.link.label}</Link></>}</li>
          ))}
        </ul>
      </section>
      {guide && <Guide sections={guide.sections} year={withYear} />}
    </Landing>
  );
}
