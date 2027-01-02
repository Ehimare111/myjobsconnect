import { WorkerEntrypoint } from "cloudflare:workers";
import handler from "vinext/server/fetch-handler";
import { asksForData, visitorPage } from "./src/lib/sharedPages";

export * from "vinext/server/fetch-handler";

// Cloudflare's free plan allows each request 10 ms of processing, and building a page takes longer than that.
// So visitors who aren't signed in share one copy of the home page, searches and job lists for a few minutes.
// Saved pages (articles, job pages…) have their own copies, which are replaced when a job or article changes.

/** How long a shared copy is used. A new or closed job can take this long to show in lists. */
const SHARED_FOR = "public, max-age=300";

/** Builds a page for the cache in front of it (switched on in cloudflare.config.ts). Never sees cookies, so it can't hold anyone's details. */
export class SharedPage extends WorkerEntrypoint {
  async fetch(request: Request): Promise<Response> {
    const res = await handler.fetch(request, this.env as never, this.ctx as never);
    const headers = new Headers(res.headers);
    const ok = res.status === 200 && !headers.has("set-cookie") && headers.get("content-type")?.startsWith("text/html");
    headers.set("cache-control", ok ? SHARED_FOR : "no-store");
    headers.delete("vary");
    return new Response(res.body, { status: res.status, headers });
  }
}

type Exports = { SharedPage: { fetch(request: Request): Promise<Response> } };

const worker = {
  async fetch(request: Request, env: unknown, ctx: { exports?: unknown }): Promise<Response> {
    const shared = visitorPage(request);
    if (!shared) return handler.fetch(request, env as never, ctx as never);
    // A web page instead of page data makes the browser open the link normally, so it gets the shared copy too.
    if (asksForData(request)) return new Response("", { headers: { "content-type": "text/html", "cache-control": "no-store" } });
    const res = await (ctx.exports as Exports).SharedPage.fetch(shared);
    // Browsers ask again each time, so signing in or changing language shows at once.
    const headers = new Headers(res.headers);
    headers.set("cache-control", "private, no-cache");
    return new Response(res.body, { status: res.status, headers });
  },
};

export default worker;
