import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import CoverImage from "@/app/components/CoverImage";
import HeaderWithMenu from "@/app/components/HeaderWithMenu";
import SiteFooter from "@/app/components/SiteFooter";
import { PRODUCT_SYSTEM_PAGES, getProductSystemPage } from "@/app/data/product-systems";
import { SITE_URL } from "@/app/data/site";
import { getProducts } from "@/lib/products";

const BRAND_COLOR = "#080400";
const ACCENT_COLOR = "#9B704D";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_SYSTEM_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getProductSystemPage(slug);
  if (!page) {
    return {
      title: "Không tìm thấy hệ thống sản phẩm",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${page.title} (${page.eyebrow})`,
    description: page.description,
    alternates: {
      canonical: `/he-thong-san-pham/${page.slug}`,
    },
    openGraph: {
      title: `${page.title} | Celestetic Vietnam`,
      description: page.description,
      url: `${SITE_URL}/he-thong-san-pham/${page.slug}`,
      type: "article",
      images: [{ url: page.image, alt: page.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | Celestetic Vietnam`,
      description: page.description,
      images: [page.image],
    },
  };
}

export default async function ProductSystemDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getProductSystemPage(slug);
  if (!page) notFound();

  const allProducts = await getProducts();
  const systemProducts = allProducts.filter((product) => product.category === page.category);
  const otherSystems = PRODUCT_SYSTEM_PAGES.filter((item) => item.slug !== page.slug);

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: BRAND_COLOR, fontFamily: "var(--font-be-vietnam-pro), sans-serif", minHeight: "100vh" }}>
      <HeaderWithMenu activeLabel="SẢN PHẨM" />

      <main>
        <div
          className="product-detail-container"
          style={{
            alignItems: "center",
            color: "#7F7F7F",
            display: "flex",
            flexWrap: "wrap",
            fontSize: 12,
            gap: 6,
            padding: "16px 20px 0",
          }}
        >
          <Link href="/" style={{ color: "#7F7F7F", textDecoration: "none" }}>
            Trang chủ
          </Link>
          <span>›</span>
          <Link href="/san-pham" style={{ color: "#7F7F7F", textDecoration: "none" }}>
            Hệ thống sản phẩm
          </Link>
          <span>›</span>
          <span style={{ color: BRAND_COLOR, fontWeight: 700 }}>{page.title}</span>
        </div>

        <section style={{ borderBottom: "1px solid #EAEAEA", padding: "36px 20px 56px" }}>
          <div
            className="product-detail-container"
            style={{
              alignItems: "center",
              display: "grid",
              gap: 36,
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            }}
          >
            <div>
              <p style={{ color: ACCENT_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.14em", margin: "0 0 12px", textTransform: "uppercase" }}>
                {page.eyebrow}
              </p>
              <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 900, lineHeight: 1.06, margin: "0 0 12px" }}>
                {page.title}
              </h1>
              <p style={{ color: BRAND_COLOR, fontSize: 17, fontWeight: 700, lineHeight: 1.45, margin: "0 0 14px" }}>
                {page.subtitle}
              </p>
              <p style={{ color: "#7F7F7F", fontSize: 15, lineHeight: 1.8, margin: "0 0 18px" }}>
                {page.description}
              </p>
              <p style={{ backgroundColor: "#F6F3F0", borderRadius: 6, color: BRAND_COLOR, display: "inline-block", fontSize: 12, fontWeight: 700, margin: "0 0 24px", padding: "8px 12px" }}>
                Cơ chế: {page.mechanism}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link
                  href={`/san-pham?category=${page.category}`}
                  style={{
                    alignItems: "center",
                    backgroundColor: BRAND_COLOR,
                    borderRadius: 4,
                    color: "#FFFFFF",
                    display: "inline-flex",
                    fontSize: 13,
                    fontWeight: 800,
                    gap: 8,
                    padding: "13px 20px",
                    textDecoration: "none",
                  }}
                >
                  Xem sản phẩm thuộc dòng này <ArrowRight size={16} />
                </Link>
                <Link
                  href="/lien-he"
                  style={{
                    alignItems: "center",
                    border: `1px solid ${BRAND_COLOR}`,
                    borderRadius: 4,
                    color: BRAND_COLOR,
                    display: "inline-flex",
                    fontSize: 13,
                    fontWeight: 800,
                    padding: "13px 20px",
                    textDecoration: "none",
                  }}
                >
                  Nhận tư vấn phác đồ
                </Link>
              </div>
            </div>

            <CoverImage
              src={page.image}
              alt={page.title}
              sizes="(min-width: 960px) 560px, 100vw"
              eager
              containerStyle={{ aspectRatio: "4 / 3", backgroundColor: "#F6F3F0", borderRadius: 8, width: "100%" }}
            />
          </div>
        </section>

        <section style={{ backgroundColor: "#F6F3F0", borderBottom: "1px solid #EAEAEA", padding: "36px 20px" }}>
          <div
            className="product-detail-container"
            style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}
          >
            {page.highlights.map((item) => (
              <div key={item.label} style={{ backgroundColor: "#FFFFFF", border: "1px solid #EAEAEA", borderRadius: 8, padding: 20 }}>
                <div style={{ alignItems: "center", display: "flex", gap: 8, marginBottom: 8 }}>
                  <CheckCircle2 color={ACCENT_COLOR} size={18} />
                  <h2 style={{ fontSize: 15, fontWeight: 900, margin: 0 }}>{item.label}</h2>
                </div>
                <p style={{ color: "#7F7F7F", fontSize: 14, lineHeight: 1.65, margin: 0 }}>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <article style={{ margin: "0 auto", maxWidth: 860, padding: "48px 20px" }}>
          {page.sections.map((section) => (
            <section key={section.heading} style={{ marginBottom: 34 }}>
              <h2 style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.25, margin: "0 0 12px" }}>
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} style={{ color: "#444", fontSize: 15, lineHeight: 1.8, margin: "0 0 12px" }}>
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul style={{ color: "#444", fontSize: 15, lineHeight: 1.8, margin: "8px 0 0", paddingLeft: 20 }}>
                  {section.bullets.map((bullet) => (
                    <li key={bullet} style={{ marginBottom: 6 }}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section style={{ backgroundColor: "#F6F3F0", borderRadius: 8, padding: 22 }}>
            <p style={{ color: ACCENT_COLOR, fontSize: 11, fontWeight: 900, letterSpacing: "0.1em", margin: "0 0 10px", textTransform: "uppercase" }}>
              Danh mục sản phẩm trong hệ {page.eyebrow}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {page.lineupNames.map((name) => (
                <span
                  key={name}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #EAEAEA",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "6px 12px",
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </section>
        </article>

        {systemProducts.length > 0 && (
          <section style={{ borderTop: "1px solid #EAEAEA", padding: "48px 20px" }}>
            <div className="product-detail-container">
              <div style={{ alignItems: "baseline", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", marginBottom: 24 }}>
                <div>
                  <p style={{ color: ACCENT_COLOR, fontSize: 11, fontWeight: 900, letterSpacing: "0.12em", margin: "0 0 6px", textTransform: "uppercase" }}>
                    Sản phẩm hiện có
                  </p>
                  <h2 style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>Sản phẩm thuộc hệ {page.title}</h2>
                </div>
                <Link href={`/san-pham?category=${page.category}`} style={{ color: BRAND_COLOR, fontSize: 13, fontWeight: 800, textDecoration: "none" }}>
                  Xem tất cả ({systemProducts.length}) →
                </Link>
              </div>
              <div className="product-grid" style={{ display: "grid", gap: "24px 16px" }}>
                {systemProducts.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/san-pham/${product.slug}`}
                    style={{ color: "inherit", display: "block", textDecoration: "none" }}
                  >
                    <article>
                      <CoverImage
                        src={product["img-link"]}
                        alt={product["product-name"]}
                        sizes="(min-width: 1100px) 260px, (min-width: 720px) 33vw, 50vw"
                        imageStyle={{ objectFit: "contain" }}
                        containerStyle={{ aspectRatio: "1/1", backgroundColor: "#FFFFFF", border: "1px solid #EAEAEA", borderRadius: 8, width: "100%" }}
                      />
                      <div style={{ paddingTop: 10 }}>
                        <p style={{ color: ACCENT_COLOR, fontSize: 10, fontWeight: 800, letterSpacing: "0.08em", margin: "0 0 4px", textTransform: "uppercase" }}>
                          {product.category}
                        </p>
                        <h3 style={{ fontSize: 14, fontWeight: 800, lineHeight: 1.35, margin: "0 0 6px" }}>
                          {product["product-name"]}
                        </h3>
                        <p style={{ color: "#7F7F7F", fontSize: 12, lineHeight: 1.5, margin: 0 }}>
                          {product.subtitle ?? product.description ?? product.usage[0]}
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section style={{ backgroundColor: "#F6F3F0", borderTop: "1px solid #EAEAEA", padding: "48px 20px 60px" }}>
          <div className="product-detail-container">
            <h2 style={{ fontSize: 22, fontWeight: 900, margin: "0 0 20px" }}>Các giải pháp khác trong hệ thống Celestetic</h2>
            <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
              {otherSystems.map((other) => (
                <Link
                  key={other.slug}
                  href={`/he-thong-san-pham/${other.slug}`}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #EAEAEA",
                    borderRadius: 8,
                    color: "inherit",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    textDecoration: "none",
                  }}
                >
                  <CoverImage src={other.image} alt={other.title} sizes="(min-width: 960px) 45vw, 100vw" containerStyle={{ aspectRatio: "16/9", width: "100%" }} />
                  <div style={{ padding: 20 }}>
                    <p style={{ color: ACCENT_COLOR, fontSize: 11, fontWeight: 900, letterSpacing: "0.1em", margin: "0 0 6px", textTransform: "uppercase" }}>
                      {other.eyebrow}
                    </p>
                    <h3 style={{ fontSize: 18, fontWeight: 900, margin: "0 0 8px" }}>{other.title}</h3>
                    <p style={{ color: "#7F7F7F", fontSize: 13, lineHeight: 1.6, margin: "0 0 12px" }}>{other.subtitle}</p>
                    <span style={{ alignItems: "center", color: BRAND_COLOR, display: "inline-flex", fontSize: 13, fontWeight: 800, gap: 6 }}>
                      Tìm hiểu thêm <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
