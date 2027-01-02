import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin : "https://*.supabase.co";
// Vercel's comment toolbar appears on preview copies of the site only.
const toolbar = process.env.VERCEL_ENV === "preview" ? " https://vercel.live" : "";
// Google Analytics (with ads features, per Google's CSP guide) and the Meta pixel on the /hiring pages.
const analytics = "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://*.google.com https://*.google.com.ng https://pagead2.googlesyndication.com https://www.facebook.com https://connect.facebook.net";
// The "Listed on yourhack" badge in the footer.
const yourhack = "https://yourhack.ai";

/**
 * What a page may load and talk to. A new outside service (analytics, chat, embedded video) must be added here, or browsers block it.
 * Scripts written into the page stay allowed ('unsafe-inline'): the saved pages are shared copies, so they can't carry a per-visit code.
 * Pictures may come from any https address, because articles can link to pictures on other sites.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""} https://www.googletagmanager.com https://connect.facebook.net ${yourhack}${toolbar}`,
  `style-src 'self' 'unsafe-inline'${toolbar}`,
  "img-src 'self' https: data: blob:",
  `font-src 'self' data:${toolbar}`,
  `connect-src 'self' ${supabase} ${analytics} ${yourhack}${isDev ? " ws:" : ""}${toolbar}`,
  `frame-src 'self' https://www.googletagmanager.com https://www.facebook.com${toolbar}`,
  "form-action 'self' https://www.facebook.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_ON_VERCEL: process.env.VERCEL ? "1" : "" },
  // Vercel sends www to the main address by itself. On Cloudflare the site has to do it.
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "www.myjobsconnect.co" }], destination: "https://myjobsconnect.co/:path*", permanent: true }];
  },
  experimental: {
    // The site has two root layouts, (live) and (saved), so addresses that match no page need their own 404 page.
    globalNotFound: true,
    serverActions: { bodySizeLimit: "6mb" },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
