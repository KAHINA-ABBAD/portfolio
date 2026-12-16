import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/** /robots.txt : tout le site est indexable, sauf les routes techniques. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
