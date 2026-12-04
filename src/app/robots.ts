import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/jobPosting";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/dashboard", "/api/", "/auth/", "/login"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
