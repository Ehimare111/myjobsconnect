import { cookies, headers } from "next/headers";
import { dict, isLang, LANG_COOKIE, type Dict, type Lang } from "@/lib/i18n";

/** The page's language: set by its address for /yo, /ha… pages, otherwise the one the visitor picked in the header, English if none. */
export async function getLang(): Promise<Lang> {
  const fromPath = (await headers()).get("x-mjc-lang");
  if (isLang(fromPath)) return fromPath;
  const v = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(v) ? v : "en";
}

/** The site's words in the visitor's language. */
export async function getT(): Promise<Dict> {
  return dict(await getLang());
}
