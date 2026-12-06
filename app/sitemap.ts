import type { MetadataRoute } from "next";
import { blogPosts } from "@/app/data/blog-posts";
import { PRODUCT_SYSTEM_PAGES } from "@/app/data/product-systems";
import { SITE_URL } from "@/app/data/site";
import { supportPages } from "@/app/data/support-pages";
import { getPublishedBlogPosts } from "@/lib/blog-posts";
import { getProducts } from "@/lib/products";

const LAST_MODIFIED = new Date("2026-07-14");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, publishedPosts] = await Promise.all([
    getProducts(),
    getPublishedBlogPosts(),
  ]);
  const postsForSitemap = publishedPosts.length > 0 ? publishedPosts : blogPosts;
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/gioi-thieu`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/san-pham`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/lieu-trinh`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/kien-thuc-cham-da`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/gaia-cosmetics-vietnam`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/lien-he`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/san-pham/${product.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
    images: [product["img-link"]],
  }));

  const blogRoutes: MetadataRoute.Sitemap = postsForSitemap.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: post.slug.startsWith("lieu-trinh-") ? 0.75 : 0.6,
    images: [post.image],
  }));

  const supportRoutes: MetadataRoute.Sitemap = supportPages.map((page) => ({
    url: `${SITE_URL}/ho-tro/${page.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.4,
  }));

  const systemRoutes: MetadataRoute.Sitemap = PRODUCT_SYSTEM_PAGES.map((system) => ({
    url: `${SITE_URL}/he-thong-san-pham/${system.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.85,
    images: [system.image],
  }));

  return [...staticRoutes, ...systemRoutes, ...productRoutes, ...blogRoutes, ...supportRoutes];
}
