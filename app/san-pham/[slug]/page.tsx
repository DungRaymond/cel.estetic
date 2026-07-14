"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import CoverImage from "@/app/components/CoverImage";
import HamburgerButton from "@/app/components/HamburgerButton";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import SiteFooter from "@/app/components/SiteFooter";
import productsData from "@/app/data/danh-sach.json";
import type { ProductData } from "@/app/data/products";
import { COMPANY, SITE_URL } from "@/app/data/site";

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const BRAND_COLOR = "#72383D";

const PRODUCTS = productsData as ProductData[];

// ─── RELATED PRODUCTS (lấy 4 sản phẩm khác với slug hiện tại) ───────────────
const getRelatedProducts = (currentSlug: string) =>
  PRODUCTS.filter((p) => p.slug !== currentSlug).slice(0, 4);

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2
    style={{
      textAlign: "center",
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      margin: "48px 0 24px",
    }}
  >
    {children}
  </h2>
);

const RelatedProductCard = ({ p }: { p: ProductData }) => (
  <Link href={`/san-pham/${p.slug}`} style={{ textDecoration: "none", color: "inherit", width: "100%", display: "block", marginBottom: 16 }}>
    <CoverImage
      src={p["img-link"]}
      alt={p["product-name"]}
      sizes="(min-width: 960px) 25vw, 50vw"
      imageStyle={{ objectFit: "contain" }}
      containerStyle={{ aspectRatio: "1/1", background: "#f7f7f7", width: "100%" }}
    />
    <div style={{ marginTop: 10 }}>
      <p style={{ fontSize: 13, fontWeight: 400, margin: "0 0 6px", height: 36, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
        {p["product-name"]}
      </p>
    </div>
  </Link>
);

// ─── NOT FOUND PAGE ──────────────────────────────────────────────────────────
const NotFoundPage = () => (
  <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-nunito), sans-serif", padding: 32, textAlign: "center" }}>
    <p style={{ fontSize: 48, margin: "0 0 16px" }}>🔍</p>
    <h1 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 12px" }}>Không tìm thấy sản phẩm</h1>
    <p style={{ fontSize: 14, color: "#888", margin: "0 0 24px" }}>Sản phẩm bạn tìm kiếm không tồn tại hoặc đã bị gỡ.</p>
    <Link href="/" style={{ color: BRAND_COLOR, fontSize: 14, fontWeight: 700, textDecoration: "none", border: `1px solid ${BRAND_COLOR}`, padding: "10px 24px", borderRadius: 4 }}>
      ← Về trang chủ
    </Link>
  </div>
);

// ─── MAIN PAGE ───────────────────────────────────────────────────────────────
export default function ProductSlugPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : Array.isArray(params?.slug) ? params.slug[0] : "";

  const product = PRODUCTS.find((p) => p.slug === slug);

  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleMenu = () => setMenuOpen((v) => !v);
  const toggleSection = (key: string) =>
    setOpenSection((prev) => (prev === key ? null : key));

  if (!product) return <NotFoundPage />;

  const relatedProducts = getRelatedProducts(slug);
  const productName = product["product-name"];
  const productImage = product["img-link"];
  const productDescription = product.description ?? product.usage[0];
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: productName,
    image: productImage,
    description:
      productDescription ??
      "Sản phẩm Celestetic chính hãng được phân phối độc quyền bởi GAIA Cosmeceuticals tại Việt Nam.",
    brand: {
      "@type": "Brand",
      name: "Celestetic",
    },
    manufacturer: {
      "@type": "Organization",
      name: "Celestetic",
    },
    category: "Dược mỹ phẩm chăm sóc da",
    url: `${SITE_URL}/san-pham/${product.slug}`,
  };

  return (
    <div
      style={{
        width: "100%",
        overflowX: "hidden",
        fontFamily: "var(--font-nunito), sans-serif",
        color: "#1a1a1a",
        backgroundColor: "#fff",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <HamburgerDrawer open={menuOpen} onClose={() => setMenuOpen(false)} activeLabel="SẢN PHẨM" />

      {/* ── TOPBAR ──────────────────────────────────────────────────────── */}
      <header
        style={{
          width: "100%",
          backgroundColor: BRAND_COLOR,
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 50,
          boxSizing: "border-box",
        }}
      >
        <HamburgerButton onClick={toggleMenu} lineColor="#fff" lineHeight={3} expanded={menuOpen} />

        <div
          style={{
            background: "transparent",
            width: 180,
            height: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              color: "#fff",
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: 0,
              lineHeight: 1.1,
              textAlign: "center",
            }}
          >
            cel.estetic
          </span>
        </div>

        <Link
          href={`/lien-he?san-pham=${product.slug}`}
          aria-label={`Liên hệ tư vấn ${productName}`}
          style={{
            width: 40,
            height: 40,
            border: "none",
            background: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
          }}
        >
          <Mail color="#fff" size={24} />
        </Link>
      </header>

      {/* ── BREADCRUMB ───────────────────────────────────────────────────── */}
      <div
        style={{
          padding: "12px 16px",
          fontSize: 11,
          color: "#999",
          display: "flex",
          gap: 6,
          alignItems: "center",
        }}
      >
        <Link href="/" style={{ color: "#999", textDecoration: "none" }}>Trang chủ</Link>
        <span>›</span>
        <Link href="/san-pham" style={{ color: "#999", textDecoration: "none" }}>Sản phẩm</Link>
        <span>›</span>
        <span style={{ color: BRAND_COLOR, fontWeight: 600, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", maxWidth: "50vw" }}>
          {productName}
        </span>
      </div>

      <div className="product-detail-overview">
      <section style={{ position: "relative" }}>
        <CoverImage
          className="product-detail-image"
          src={productImage}
          alt={productName}
          sizes="(min-width: 960px) 52vw, 100vw"
          eager
          imageStyle={{ objectFit: "contain" }}
          containerStyle={{ aspectRatio: "1/1", backgroundColor: "#f7f7f7", width: "100%" }}
        />
      </section>

      {/* ── PRODUCT INFO ───────────────────────────────────────────────────── */}
      <section className="product-detail-info" style={{ padding: "16px 16px 24px" }}>
        {/* Name */}
        <h1 style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.4, margin: "0 0 12px" }}>
          {productName}
        </h1>

        {product.subtitle && (
          <p style={{ color: BRAND_COLOR, fontSize: 14, fontWeight: 700, lineHeight: 1.55, margin: "0 0 8px" }}>
            {product.subtitle}
          </p>
        )}

        {product.volume && (
          <p style={{ color: "#777", fontSize: 12, fontWeight: 700, margin: "0 0 12px", textTransform: "uppercase" }}>
            Dung tích: {product.volume}
          </p>
        )}

        {(productDescription || product.result) && (
          <div style={{ color: "#555", fontSize: 13, lineHeight: 1.75, marginBottom: 20 }}>
            {productDescription && <p style={{ margin: "0 0 8px" }}>{productDescription}</p>}
            {product.result && <p style={{ margin: 0 }}>{product.result}</p>}
          </div>
        )}

        <div className="product-contact-actions">
          <a href={`tel:${COMPANY.phone}`}><Phone size={17} /> Gọi tư vấn</a>
          <Link href={`/lien-he?san-pham=${product.slug}`}><Mail size={17} /> Liên hệ sản phẩm</Link>
        </div>
      </section>
      </div>

      {/* ── ACCORDION ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "16px 16px 8px" }}>
        {[
          {
            key: "ingredients",
            label: "Thành phần",
            content: (
              <div>
                {product.ingredients.map((ing, i) => (
                  <div key={i} style={{ marginBottom: 14 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, margin: "0 0 4px", color: "#1a1a1a" }}>
                      {ing.name}
                    </p>
                    <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, margin: 0 }}>
                      {ing.detail}
                    </p>
                  </div>
                ))}
              </div>
            ),
          },
          {
            key: "usage",
            label: "Công dụng",
            content: (
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {product.usage.map((item, i) => (
                  <li key={i} style={{ fontSize: 13, color: "#555", lineHeight: 1.8, marginBottom: 4 }}>
                    {item}
                  </li>
                ))}
              </ul>
            ),
          },
          {
            key: "application",
            label: "Hướng dẫn sử dụng",
            content: (
              <ol style={{ margin: 0, paddingLeft: 20 }}>
                {product.application.map((step, i) => (
                  <li key={i} style={{ fontSize: 13, color: "#555", lineHeight: 1.8, marginBottom: 4 }}>
                    {step}
                  </li>
                ))}
              </ol>
            ),
          },
        ].map(({ key, label, content }) => (
          <div
            key={key}
            style={{
              backgroundColor: "#f5f5f5",
              borderRadius: 12,
              marginBottom: 10,
              overflow: "hidden",
            }}
          >
            <button
              type="button"
              aria-expanded={openSection === key}
              aria-controls={`product-section-${key}`}
              onClick={() => toggleSection(key)}
              style={{
                width: "100%",
                padding: "18px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "none",
                border: "none",
                fontSize: 15,
                fontWeight: 400,
                color: "#1a1a1a",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              {label}
              <span
                style={{
                  fontSize: 16,
                  color: "#555",
                  transition: "transform 0.2s",
                  transform: openSection === key ? "rotate(180deg)" : "rotate(0deg)",
                  display: "inline-block",
                  lineHeight: 1,
                }}
              >
                ﹀
              </span>
            </button>
            {openSection === key && (
              <div id={`product-section-${key}`} style={{ padding: "0 20px 18px" }}>{content}</div>
            )}
          </div>
        ))}
      </section>

      {/* ── SẢN PHẨM LIÊN QUAN ────────────────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section className="product-related" style={{ padding: "0 3.5vw 48px" }}>
          <SectionTitle>SẢN PHẨM LIÊN QUAN</SectionTitle>
          <div className="product-related-grid" style={{ display: "grid", gap: 12 }}>
            {relatedProducts.map((p) => (
              <RelatedProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      )}

      {/* ── STICKY BUY BAR ───────────────────────────────────────────────── */}
      <div className="product-consult-bar"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          backgroundColor: "#fff",
          borderTop: "1px solid #eee",
          padding: "12px 16px",
          display: "flex",
          gap: 10,
          boxSizing: "border-box",
          zIndex: 50,
          boxShadow: "0 -4px 16px rgba(0,0,0,0.08)",
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span style={{ fontSize: 11, color: "#999" }}>Sản phẩm</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: BRAND_COLOR, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", maxWidth: "40vw" }}>
            {productName}
          </span>
        </div>
        <Link
          href={`/lien-he?san-pham=${product.slug}`}
          style={{
            flex: 2,
            height: 46,
            backgroundColor: BRAND_COLOR,
            color: "#fff",
            border: "none",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 1,
            alignItems: "center",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            textDecoration: "none",
          }}
        >
          NHẬN TƯ VẤN
        </Link>
      </div>

      {/* bottom padding for sticky bar */}
      <div style={{ height: 70 }} />

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <SiteFooter />
    </div>
  );
}
