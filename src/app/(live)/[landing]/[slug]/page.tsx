import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isOtherLang, LANG_LANDINGS, OTHER_LANGS } from "@/lib/langLandings";
import { LangPage, langPageMetadata } from "@/lib/langPage";

// Job pages in Pidgin, Yoruba, Hausa and Igbo, such as /ha/aiki-a-kano. Any other address is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return OTHER_LANGS.flatMap((landing) => Object.keys(LANG_LANDINGS[landing]).filter(Boolean).map((slug) => ({ landing, slug })));
}

const pageNumber = (v: string | string[] | undefined) => Math.max(1, Number(Array.isArray(v) ? v[0] : v) || 1);
const find = (landing: string, slug: string) => (isOtherLang(landing) && slug && LANG_LANDINGS[landing][slug] ? landing : null);

export async function generateMetadata({ params, searchParams }: PageProps<"/[landing]/[slug]">): Promise<Metadata> {
  const { landing, slug } = await params;
  const lang = find(landing, slug);
  return lang ? langPageMetadata(lang, slug, pageNumber((await searchParams).page)) : {};
}

export default async function LangLandingPage({ params, searchParams }: PageProps<"/[landing]/[slug]">) {
  const { landing, slug } = await params;
  const lang = find(landing, slug);
  if (!lang) notFound();
  return <LangPage lang={lang} slug={slug} page={pageNumber((await searchParams).page)} />;
}
