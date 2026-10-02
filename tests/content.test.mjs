import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("product data is complete and uniquely addressable", async () => {
  const products = JSON.parse(await read("app/data/danh-sach.json"));
  const slugs = products.map((product) => product.slug);

  assert.equal(products.length, 7);
  assert.equal(new Set(slugs).size, products.length);

  for (const product of products) {
    assert.match(product.slug, /^[a-z0-9-]+$/);
    assert.ok(product["product-name"]);
    assert.ok(product["img-link"].startsWith("https://4e570zq8og.ucarecd.net/"));
    assert.ok(["Perfect", "Peel", "Ampoule"].includes(product.category));
    assert.ok(product.usage.length > 0);
    assert.ok(product.ingredients.length > 0);
    assert.ok(product.application.length > 0);
  }
});

test("navigation and support routes point to real pages", async () => {
  const siteData = await read("app/data/site.ts");
  const supportData = await read("app/data/support-pages.ts");
  const supportPage = await read("app/ho-tro/[slug]/page.tsx");

  for (const route of ["/lieu-trinh", "/blog", "/gaia-cosmetics-vietnam", "/lien-he"]) {
    assert.ok(siteData.includes(`href: "${route}"`));
  }

  for (const slug of ["cau-hoi-thuong-gap", "giao-hang-va-kiem-tra-hang", "bao-mat", "doi-tra", "thanh-toan"]) {
    assert.ok(siteData.includes(`/ho-tro/${slug}`));
    assert.ok(supportData.includes(`slug: "${slug}"`));
  }

  assert.ok(supportPage.includes("dynamicParams = false"));
});

test("known placeholders and unoptimized content images do not return", async () => {
  const files = [
    "app/page.tsx",
    "app/san-pham/page.tsx",
    "app/san-pham/[slug]/page.tsx",
    "app/components/HamburgerDrawer.tsx",
  ];
  const source = (await Promise.all(files.map(read))).join("\n");

  assert.ok(!source.includes("Đang cập nhật"));
  assert.ok(!source.includes("01xxxxxxxx"));
  assert.ok(!source.includes("THÊM VÀO GIỎ"));
  assert.ok(!source.includes("MUA NGAY"));
  assert.ok(!source.includes("backgroundImage"));
});

test("Next build artifacts stay ignored", async () => {
  const gitignore = await read(".gitignore");
  assert.match(gitignore, /^\/\.next\/$/m);
});

test("image and footer regressions stay fixed", async () => {
  const coverImage = await read("app/components/CoverImage.tsx");
  const footer = await read("app/components/SiteFooter.tsx");
  const home = await read("app/page.tsx");

  assert.ok(!coverImage.includes("priority="));
  assert.ok(!home.includes(" priority"));
  assert.ok(footer.includes("key={`${column.title}-${link.label}`}"));
  assert.ok(footer.includes('height: "auto"'));
});

test("treatment detail falls back to seed and card reserves image dimensions", async () => {
  const repository = await read("lib/blog-posts.ts");
  const treatmentPage = await read("app/lieu-trinh/page.tsx");
  const treatmentGrid = await read("app/components/TreatmentPostGrid.tsx");
  const coverImage = await read("app/components/CoverImage.tsx");

  assert.match(repository, /const seed = seedBlogPosts\.find\(\(post\) => post\.slug === slug\);\s+return seed \? seedToBlogPost\(seed\) : null;/);
  assert.match(treatmentPage, /const treatmentPosts = await getPublishedBlogPosts\(\)/);
  assert.doesNotMatch(treatmentPage, /slug\.startsWith/);
  assert.match(treatmentGrid, /containerStyle=\{\{ height: 190 \}\}/);
  assert.match(treatmentGrid, /src=\{post\.image\}[^>]*unoptimized/);
  assert.match(coverImage, /unoptimized=\{unoptimized\}/);
});

test("published blog list fills missing database posts from seed", async () => {
  const repository = await read("lib/blog-posts.ts");

  assert.match(repository, /const existingSlugs = new Set\(published\.map\(\(post\) => post\.slug\)\)/);
  assert.match(repository, /seedBlogPosts\.filter\(\(post\) => !existingSlugs\.has\(post\.slug\)\)\.map\(seedToBlogPost\)/);
});
