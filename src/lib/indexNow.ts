import { after } from "next/server";
import { isLiveSite } from "@/lib/host";

/** IndexNow key. It is public by design: Bing checks it against /<key>.txt on the site. */
export const INDEXNOW_KEY = "926e04a234402ddd414b61d2fbff5382";
const SITE = "https://myjobsconnect.co";

/**
 * Tells Bing (and other IndexNow engines such as Yandex) that these pages are new or changed,
 * so they are crawled within hours. Runs after the response is sent; only on the live site.
 */
export function pingIndexNow(paths: string[]) {
  if (!isLiveSite() || !paths.length) return;
  after(async () => {
    try {
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host: "myjobsconnect.co",
          key: INDEXNOW_KEY,
          keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
          urlList: [...new Set(paths)].map((p) => SITE + p),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok && res.status !== 202) console.error("IndexNow:", res.status, await res.text().catch(() => ""));
    } catch (e) {
      console.error("IndexNow:", e instanceof Error ? e.message : e);
    }
  });
}
