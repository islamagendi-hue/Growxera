import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { intakePaused } from "@/lib/server/intake";

export default function robots(): MetadataRoute.Robots {
  // Keep Vercel preview deployments out of search results.
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  return {
    rules: isProduction ? { userAgent: "*", allow: "/", disallow: ["/api/", "/account", "/auth/", "/report/", ...(intakePaused() ? ["/diagnostic", "/contact", "/advisor", "/login", "/signup"] : [])] } : { userAgent: "*", disallow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
