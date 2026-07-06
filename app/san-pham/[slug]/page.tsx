"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import HamburgerButton from "@/app/components/HamburgerButton";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import productsData from "@/app/data/danh-sach.json";

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const BRAND_COLOR = "#72383D";
const BRAND_ORANGE = "#EFE9E1";

// ─── PRODUCT DATABASE ────────────────────────────────────────────────────────
type Ingredient = { name: string; detail: string };

type ProductData = {
  slug: string;
  "img-link": string;
  "product-name": string;
  subtitle?: string;
  volume?: string;
  description?: string;
  result?: string;
  usage: string[];
  ingredients: Ingredient[];
  application: string[];
};

const PRODUCTS = productsData as ProductData[];

// ─── RELATED PRODUCTS (lấy 4 sản phẩm khác với slug hiện tại) ───────────────
const getRelatedProducts = (currentSlug: string) =>
  PRODUCTS.filter((p) => p.slug !== currentSlug).slice(0, 4);

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────
const StarRating = ({ count = 5, size = 12 }: { count?: number; size?: number }) => (
  <div style={{ display: "flex", gap: 2, color: BRAND_ORANGE, fontSize: size }}>
    {Array.from({ length: count }).map((_, i) => (
      <span key={i}>★</span>
    ))}
  </div>
);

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
    <div
      style={{
        width: "100%",
        aspectRatio: "1/1",
        background: "#f7f7f7",
        backgroundImage: `url(${p["img-link"]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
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
  const [quantity, setQuantity] = useState(1);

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
    url: `https://www.celestetic.vn/san-pham/${product.slug}`,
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
        <HamburgerButton onClick={toggleMenu} lineColor="#fff" lineHeight={3} />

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
              letterSpacing: -0.3,
              lineHeight: 1.1,
              textAlign: "center",
            }}
          >
            cel.estetic
          </span>
        </div>

        <button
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
          <svg width="39" height="39" viewBox="0 0 26 26" fill="none" style={{ display: "block", transform: "translateY(-2px)" }} xmlns="http://www.w3.org/2000/svg">
            <path d="M10.5 11.5 C10.5 8.5 11.5 7 13 7 C14.5 7 15.5 8.5 15.5 11.5" stroke="white" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            <path d="M5 12 L21 12 L22.5 24 L3.5 24 Z" fill="white" />
            <line x1="5.2" y1="19.5" x2="20.8" y2="19.5" stroke="#72383D" strokeWidth="0.9" opacity="0.3" />
            <circle cx="13" cy="21.5" r="1.1" fill="#72383D" opacity="0.35" />
          </svg>
        </button>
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

      {/* ── IMAGE GALLERY ─────────────────────────────────────────────────── */}
      <section style={{ position: "relative" }}>
        <div
          style={{
            width: "100%",
            aspectRatio: "1/1",
            backgroundColor: "#f7f7f7",
            backgroundImage: `url(${productImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative",
          }}
        />
      </section>

      {/* ── PRODUCT INFO ───────────────────────────────────────────────────── */}
      <section style={{ padding: "16px 16px 24px" }}>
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

        {/* Rating row */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <StarRating count={5} size={14} />
          <span style={{ fontSize: 12, color: "#666" }}>(Chưa có đánh giá)</span>
        </div>

        {(productDescription || product.result) && (
          <div style={{ color: "#555", fontSize: 13, lineHeight: 1.75, marginBottom: 20 }}>
            {productDescription && <p style={{ margin: "0 0 8px" }}>{productDescription}</p>}
            {product.result && <p style={{ margin: 0 }}>{product.result}</p>}
          </div>
        )}

        {/* Quantity + Add to cart */}
        <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid #e0e0e0",
              height: 48,
            }}
          >
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              style={{ width: 40, height: "100%", border: "none", background: "none", fontSize: 20, cursor: "pointer" }}
            >
              −
            </button>
            <span style={{ width: 32, textAlign: "center", fontSize: 15, fontWeight: 700 }}>
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              style={{ width: 40, height: "100%", border: "none", background: "none", fontSize: 20, cursor: "pointer" }}
            >
              +
            </button>
          </div>

          <button
            style={{
              flex: 1,
              height: 48,
              backgroundColor: BRAND_COLOR,
              color: "#fff",
              border: "none",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1,
              cursor: "pointer",
            }}
          >
            THÊM VÀO GIỎ
          </button>
        </div>

        <button
          style={{
            width: "100%",
            height: 48,
            backgroundColor: "#1a1a1a",
            color: "#fff",
            border: "none",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 1,
            cursor: "pointer",
          }}
        >
          MUA NGAY
        </button>
      </section>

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
          {
            key: "reviews",
            label: "Đánh giá",
            content: (
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.8, margin: 0 }}>
                Chưa có đánh giá nào cho sản phẩm này. Hãy là người đầu tiên chia sẻ trải nghiệm!
              </p>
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
              <div style={{ padding: "0 20px 18px" }}>{content}</div>
            )}
          </div>
        ))}
      </section>

      {/* ── SẢN PHẨM LIÊN QUAN ────────────────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section style={{ padding: "0 3.5vw 48px" }}>
          <SectionTitle>SẢN PHẨM LIÊN QUAN</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {relatedProducts.map((p) => (
              <RelatedProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      )}

      {/* ── STICKY BUY BAR ───────────────────────────────────────────────── */}
      <div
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
        <button
          style={{
            flex: 2,
            height: 46,
            backgroundColor: BRAND_COLOR,
            color: "#fff",
            border: "none",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 1,
            cursor: "pointer",
          }}
        >
          MUA NGAY
        </button>
      </div>

      {/* bottom padding for sticky bar */}
      <div style={{ height: 70 }} />

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer style={{ backgroundColor: "#fff", color: "#1a1a1a" }}>
        <div style={{ padding: "40px 20px 32px" }}>
          <div
            style={{
              width: 180,
              height: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                color: BRAND_COLOR,
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: -0.3,
                lineHeight: 1.1,
                textAlign: "center",
              }}
            >
              cel.estetic
            </span>
          </div>

          <p style={{ fontSize: 15, fontWeight: 900, margin: "0 0 4px", letterSpacing: "0.03em" }}>
            GAIA COSMECEUTICALS
          </p>
          <p style={{ fontSize: 13, fontWeight: 400, margin: "0 0 20px", color: "#444" }}>
            EXCLUSIVE DISTRIBUTOR
          </p>

          <div style={{ fontSize: 13, color: "#444", lineHeight: 1.9, marginBottom: 20 }}>
            <p style={{ margin: 0 }}>Tên công ty: CÔNG TY TNHH TM & DV GAIA VIỆT NAM</p>
            <p style={{ margin: 0 }}>Địa chỉ: Lô TT16-11, KĐT Văn Phú, P. Phú La, Q. Hà Đông, TP Hà Nội</p>
            <p style={{ margin: 0 }}>SĐT: 0932471988</p>
            <p style={{ margin: 0 }}>Email: info@gaiacosmetics.vn</p>
            <p style={{ margin: 0 }}>Mã số thuế: 01xxxxxxxx</p>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid #1a8c3c",
              borderRadius: 4,
              padding: "6px 12px",
              marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 18 }}>✅</span>
            <div>
              <p style={{ fontSize: 9, fontWeight: 700, color: "#1a8c3c", margin: 0, letterSpacing: 1 }}>
                ĐÃ THÔNG BÁO
              </p>
              <p style={{ fontSize: 8, color: "#888", margin: 0 }}>BỘ CÔNG THƯƠNG</p>
            </div>
          </div>

          <div>
            <button
              style={{
                padding: "10px 28px",
                border: `1px solid ${BRAND_COLOR}`,
                background: "none",
                color: BRAND_COLOR,
                fontSize: 14,
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Liên hệ
            </button>
          </div>
        </div>

        <div style={{ height: 1, backgroundColor: "#f0f0f0", margin: "0 20px" }} />

        <div style={{ padding: "32px 20px" }}>
          <p style={{ fontSize: 15, fontWeight: 700, margin: "0 0 14px" }}>Về chúng tôi</p>
          {["Thương hiệu", "Liên hệ", "Blog", "Đại lý"].map((item) => (
            <p key={item} style={{ fontSize: 14, color: "#444", margin: "0 0 12px" }}>{item}</p>
          ))}

          <div style={{ height: 1, backgroundColor: "#f0f0f0", margin: "20px 0" }} />

          <p style={{ fontSize: 15, fontWeight: 700, margin: "0 0 14px" }}>Sản phẩm</p>
          {["Cửa hàng", "Dòng sản phẩm", "Đăng ký đối tác"].map((item) => (
            <p key={item} style={{ fontSize: 14, color: "#444", margin: "0 0 12px" }}>{item}</p>
          ))}

          <div style={{ height: 1, backgroundColor: "#f0f0f0", margin: "20px 0" }} />

          <p style={{ fontSize: 15, fontWeight: 700, margin: "0 0 14px" }}>Hỗ trợ</p>
          {[
            "Câu Hỏi Thường Gặp",
            "Chính sách giao hàng và kiểm tra hàng",
            "Chính sách bảo mật",
            "Chính sách đổi trả",
            "Chính sách thanh toán",
          ].map((item) => (
            <p key={item} style={{ fontSize: 14, color: "#444", margin: "0 0 12px" }}>{item}</p>
          ))}
        </div>

        <div style={{ height: 8, backgroundColor: "#f5f5f5" }} />

        <div style={{ padding: "28px 20px 32px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 24 }}>
            {["f", "◎", "♪"].map((icon) => (
              <span key={icon} style={{ fontSize: 22, cursor: "pointer" }}>{icon}</span>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
            {["COD", "ATM", "VISA", "MC", "JCB", "Apple Pay"].map((method) => (
              <div
                key={method}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: 4,
                  padding: "4px 10px",
                  fontSize: 10,
                  fontWeight: 700,
                  color: "#444",
                  backgroundColor: "#fff",
                  minWidth: 40,
                  textAlign: "center",
                }}
              >
                {method}
              </div>
            ))}
          </div>

          <p style={{ fontSize: 12, color: "#888", margin: 0 }}>
            © 2026 CEL • By GAIA Cosmeceuticals
          </p>
        </div>
      </footer>
    </div>
  );
}
