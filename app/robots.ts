import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        disallow: [
          '/admin/',
        ],
        allow: [
          "/",
          "/gioi-thieu",
          "/san-pham",
          "/lieu-trinh",
          "/blog",
          "/gaia-cosmetics-vietnam",
          "/lien-he",
          "/ho-tro/",
        ],
      },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`],
    host: SITE_URL,
  };
}
