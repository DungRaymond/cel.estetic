import type { MetadataRoute } from "next";

const SITE_URL = "https://www.celestetic.vn";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/gioi-thieu",
          "/san-pham",
          "/lieu-trinh",
          "/blog",
          "/gaia-cosmetics-vietnam",
          "/lien-he",
        ],
      },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`],
    host: SITE_URL,
  };
}
