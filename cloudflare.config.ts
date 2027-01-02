import { bindings, defineConfig, defineWorker, exports } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

// Saved pages (see README) are kept in Cloudflare's own cache, and saved data in KV. Both are in the free plan.
const cache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
    ...cache,
    name: "myjobsconnect",
    entrypoint: "./cloudflare.worker.ts",
    // Run next to the database (Supabase, London), because most pages make several calls to it.
    placement: { region: "aws:eu-west-2" },
    observability: { enabled: true },
    compatibilityDate: "2026-12-31",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    // Pages shared by signed-out visitors: see cloudflare.worker.ts.
    exports: { ...cache.exports, SharedPage: exports.worker({ cache: { enabled: true } }) },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      VINEXT_KV_CACHE: bindings.kv(),
    },
  }),
});
