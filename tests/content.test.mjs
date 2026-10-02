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

  for (const route of ["/lieu-trinh", "/blog", "/kien-thuc-cham-da", "/gaia-cosmetics-vietnam", "/lien-he"]) {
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

test("public blog content comes from Supabase and treatment cards reserve image dimensions", async () => {
  const repository = await read("lib/blog-posts.ts");
  const treatmentPage = await read("app/lieu-trinh/page.tsx");
  const treatmentGrid = await read("app/components/TreatmentPostGrid.tsx");
  const coverImage = await read("app/components/CoverImage.tsx");

  assert.match(repository, /export async function getPublishedBlogPosts\(\): Promise<BlogPost\[]>/);
  assert.match(repository, /return \(data \?\? \[\]\)\.map\(\(row\) => rowToBlogPost\(row as BlogPostRow\)\)/);
  assert.match(repository, /if \(!supabase\) return null/);
  assert.doesNotMatch(repository, /seedBlogPosts\.filter\(\(post\) => !existingSlugs/);
  assert.match(treatmentPage, /const treatmentPosts = await getPublishedBlogPosts\(\)/);
  assert.doesNotMatch(treatmentPage, /slug\.startsWith/);
  assert.match(treatmentGrid, /containerStyle=\{\{ height: 190 \}\}/);
  assert.match(treatmentGrid, /src=\{post\.image\}[^>]*unoptimized/);
  assert.match(coverImage, /unoptimized=\{unoptimized\}/);
});

test("blog admin edits invalidate every page using published posts", async () => {
  const actions = await read("app/admin/blog/actions.ts");

  assert.match(actions, /revalidatePath\('\/'\)/);
  assert.match(actions, /revalidatePath\('\/blog'\)/);
  assert.match(actions, /revalidatePath\('\/lieu-trinh'\)/);
  assert.match(actions, /revalidatePath\('\/kien-thuc-cham-da'\)/);
  assert.match(actions, /revalidatePath\('\/blog\/\[slug\]', 'page'\)/);
  assert.match(actions, /const previousPost = await getBlogPostById\(id\)/);
});

test("skin knowledge route uses published Supabase articles excluding treatments", async () => {
  const page = await read("app/kien-thuc-cham-da/page.tsx");
  const siteData = await read("app/data/site.ts");

  assert.match(page, /getPublishedBlogPosts\(\)\)\.filter\(\(post\) => post\.tag !== "LIỆU TRÌNH CHĂM DA"\)/);
  assert.match(page, /<TreatmentPostGrid posts=\{posts\} \/>/);
  assert.match(siteData, /label: "KIẾN THỨC CHĂM DA", href: "\/kien-thuc-cham-da"/);
});

test("mobile awards show all items in two rows without changing desktop carousel", async () => {
  const home = await read("app/components/HomeClient.tsx");

  assert.match(home, /className="recognition-desktop"/);
  assert.match(home, /className="recognition-mobile"/);
  assert.match(home, /Được ghi nhận bởi báo chí làm đẹp và hội đồng chuyên gia quốc tế/);
  assert.doesNotMatch(home, /International Recognition|Những ghi nhận quốc tế phản ánh định hướng nhất quán/);
  assert.match(home, /awards\.map\(\(award\)/);
  assert.match(home, /grid-template-columns: repeat\(4, minmax\(0, 1fr\)\)/);
  assert.match(home, /grid-template-rows: repeat\(2, 100px\)/);
  assert.match(home, /\.recognition-desktop \{ display: none/);
});

test("product admin changes invalidate API and dynamic detail routes", async () => {
  const actions = await read("app/admin/products/actions.ts");
  const layout = await read("app/san-pham/[slug]/layout.tsx");

  assert.match(actions, /revalidatePath\('\/api\/products'\)/);
  assert.match(actions, /revalidatePath\('\/san-pham\/\[slug\]', 'page'\)/);
  assert.doesNotMatch(layout, /dynamicParams = false/);
});

test("homepage product systems stay at three and can be edited in admin", async () => {
  const repository = await read("lib/home-product-systems.ts");
  const action = await read("app/admin/actions.ts");
  const page = await read("app/page.tsx");
  assert.match(repository, /systems\.length !== 3/);
  assert.match(action, /revalidatePath\('\/'\)/);
  assert.match(page, /productSystems=\{productSystems\}/);
  assert.match(await read("app/admin/home-products/page.tsx"), /HomeProductSystemsForm/);
  assert.match(await read("supabase/migrations/0006_home_product_systems.sql"), /enable row level security/);
});
