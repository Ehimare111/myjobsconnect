import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersResponseStoreSelfContainedConfig } from "@vinext/cloudflare/cache/config";

// Saved pages (see README) are kept in this R2 bucket.
const cache = await createWorkersResponseStoreSelfContainedConfig({
  worker: "myjobsconnect",
  bucket: "myjobsconnect-response-store-cache-bodies",
});

export default defineConfig({
  worker: defineWorker({
    ...cache,
    name: "myjobsconnect",
    entrypoint: "vinext/server/fetch-handler",
    // Run next to the database (Supabase, London), because most pages make several calls to it.
    placement: { region: "aws:eu-west-2" },
    observability: { enabled: true },
    compatibilityDate: "2026-12-31",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
    },
  }),
});
