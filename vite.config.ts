import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { kvDataAdapter } from "@vinext/cloudflare/cache/kv-data-adapter";
import { workersCacheCdnAdapter } from "@vinext/cloudflare/cache/workers-cache-cdn-adapter";

// Used only by the Cloudflare build; Vercel runs `next build` and has its own settings.
// These values are public (they are sent to every browser). Secrets are set on the Worker, never here.
process.env.NEXT_PUBLIC_SUPABASE_URL ??= "https://rdmcgjsyjlagpnappcwz.supabase.co";
process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??= "sb_publishable_3VWNhcuQ8KGetRi2MpgXqw_KgKRiuGe";
process.env.NEXT_PUBLIC_SITE_URL ??= "https://myjobsconnect.co";

export default defineConfig({
  plugins: [
    vinext({
      cache: { cdn: workersCacheCdnAdapter(), data: kvDataAdapter() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
