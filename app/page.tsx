"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import { blogPosts } from "@/app/data/blog-posts";
import productsData from "@/app/data/danh-sach.json";

// ─── CONSTANTS ──────────────────────────────────────────────────────────────
const BRAND_COLOR = "#72383D";
const BRAND_ORANGE = "#EFE9E1";
const CONTACT_BUTTON_COLOR = "#c2996b";

// Hero carousel images + links (Uploadcare)
const heroBanners = [
  { url: "https://4e570zq8og.ucarecd.net/cda23bc6-7503-47f9-b951-c5cbe18f22d0/-/preview/", href: "/san-pham/egf-regen-10-ong-x-5ml" },
  { url: "https://4e570zq8og.ucarecd.net/10fe7864-885c-4ead-85e9-08e8127cf74e/-/preview/800x1000/", href: "/san-pham/active-peel-50ml" },
  { url: "https://4e570zq8og.ucarecd.net/ddf78850-f5f2-48ff-abcc-4dfeacb5fdc6/-/preview/1000x666/", href: "/san-pham/sensitive-perfect-30ml" },
];

// ─── DATA ────────────────────────────────────────────────────────────────────
const routines = [
  {
    color: "#F0E6D3",
    title: "Liệu trình Đặc trị Nám & Tăng sắc tố",
    subtitle: "Whitening Treatment",
    description:
      "Giải pháp cốt lõi dành cho làn da thâm, sạm, tàn nhang hoặc nám sâu nhờ cơ chế ức chế melanin đa tầng.",
    products: [
      "Whitening Peel / Whitening Peel +",
      "Whitening Perfect Serum",
    ],
    mechanism:
      "Loại bỏ lớp sừng nhiễm sắc tố bề mặt, kích hoạt nguyên bào sợi FGF để làm dày da và hỗ trợ ngăn tăng sắc tố sau viêm.",
    img: "https://4e570zq8og.ucarecd.net/21ca7bae-cf11-4604-8565-c248ae74eaf8/-/preview/",
    href: "/blog/lieu-trinh-dac-tri-nam-tang-sac-to",
  },
  {
    color: BRAND_ORANGE,
    title: "Liệu trình Peel Căng bóng & Đảo chiều lão hóa",
    subtitle: "Flash C & Anti-Aging",
    description:
      "Liệu trình tái cấu trúc bề mặt da, hướng đến hiệu ứng căng bóng, tráng gương và mịn màng trong thời gian ngắn.",
    products: [
      "Flash C Peel",
      "C Perfect / Global Perfect Serum",
    ],
    mechanism:
      "DMAE phối hợp cùng các acid dịu nhẹ giúp cải thiện độ chảy xệ bên dưới biểu bì, trong khi Vitamin C hỗ trợ chống oxy hóa và tăng sinh collagen, elastin.",
    img: "https://4e570zq8og.ucarecd.net/802736cc-f903-402e-92d4-54d3f7cd8dc6/-/preview/",
    href: "/blog/lieu-trinh-peel-cang-bong-chong-lao-hoa",
  },
  {
    color: BRAND_COLOR,
    title: "Liệu trình Điều tiết dầu & Sạch sâu mụn viêm",
    subtitle: "Pure Treatment",
    description:
      "Thiết kế cho nền da dầu mụn, tập trung xử lý bít tắc lỗ chân lông và các ổ viêm cứng đầu.",
    products: [
      "Pure Peel / Pure Peel Plus",
      "Pure Perfect Serum & Pure Repair Cream",
    ],
    mechanism:
      "BHA thẩm thấu sâu vào nang lông để dọn keratin dư thừa và bã nhờn; Azelaic Acid hỗ trợ kiểm soát C. acnes và giảm mẩn đỏ hậu viêm.",
    img: "https://4e570zq8og.ucarecd.net/05dbb4f0-e868-417e-819c-9ff4663e56d0/-/preview/",
    href: "/blog/lieu-trinh-dieu-tiet-dau-sach-sau-mun-viem",
  },
];

type ProductData = {
  slug: string;
  "img-link": string;
  "product-name": string;
  subtitle?: string;
  volume?: string;
  description?: string;
  usage: string[];
};

const products = (productsData as ProductData[]).slice(0, 8);

const footerCompanyDetails = [
  "Địa chỉ: Lô TT16-11, KĐT Văn Phú, P. Phú La, Q. Hà Đông, TP Hà Nội",
  "SĐT: 0932471988",
  "Email: info@gaiacosmetics.vn",
  "Mã số thuế / Ngày cấp: Đang cập nhật",
  "Nơi cấp: Đang cập nhật",
];

const footerColumns = [
  {
    title: "Về chúng tôi",
    links: [
      { label: "Thương hiệu", href: "/gioi-thieu" },
      { label: "Liên hệ", href: "/lien-he" },
      { label: "Blog", href: "/blog" },
      { label: "Phòng khám và Spa", href: "/gaia-cosmetics-vietnam" },
    ],
  },
  {
    title: "Sản phẩm",
    links: [
      { label: "Cửa hàng", href: "/san-pham" },
      { label: "Dòng sản phẩm", href: "/san-pham" },
      { label: "Đăng ký đối tác", href: "/gaia-cosmetics-vietnam" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { label: "Câu Hỏi Thường Gặp", href: "/lien-he" },
      { label: "Chính sách giao hàng và kiểm tra hàng", href: "/lien-he" },
      { label: "Chính sách bảo mật", href: "/lien-he" },
      { label: "Chính sách đổi trả", href: "/lien-he" },
      { label: "Chính sách thanh toán", href: "/lien-he" },
    ],
  },
];

const getProductType = (name: string) => {
  const normalized = name.toLowerCase();

  if (normalized.includes("perfect")) return "Perfect";
  if (normalized.includes("peel")) return "Peel";
  if (normalized.includes("ống") || normalized.includes("ong")) return "Ampoule";

  return "Skincare";
};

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

const ProductCard = ({ product }: { product: ProductData }) => {
  const name = product["product-name"];
  const summary = product.description ?? product.usage[0] ?? "Sản phẩm chăm sóc da chuyên sâu";

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      style={{ color: "inherit", display: "block", marginBottom: 16, textDecoration: "none", width: "100%" }}
    >
      <div
        style={{
          width: "100%",
          aspectRatio: "1/1",
          background: "#f7f7f7",
          backgroundImage: `url(${product["img-link"]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      />
      <div style={{ marginTop: 10 }}>
        <p style={{ fontSize: 10, color: BRAND_COLOR, fontWeight: 700, margin: "0 0 4px" }}>
          {getProductType(name)}
        </p>
        <p
          style={{
            fontSize: 13,
            fontWeight: 400,
            margin: "0 0 6px",
            height: 36,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {name}
        </p>
        <p
          style={{
            color: "#666",
            display: "-webkit-box",
            fontSize: 12,
            lineHeight: 1.45,
            margin: 0,
            minHeight: 34,
            overflow: "hidden",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
          }}
        >
          {summary}
        </p>
      </div>
    </Link>
  );
};

type DesktopHomeProps = {
  activeHeroIndex: number;
  activeBlogIndex: number;
  onHeroDotClick: (index: number) => void;
  onBlogSelect: (index: number) => void;
  onPreviousPost: () => void;
  onNextPost: () => void;
};

const DesktopSectionTitle = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <div style={{ marginBottom: 30 }}>
    <p
      style={{
        color: BRAND_COLOR,
        fontSize: 12,
        fontWeight: 900,
        letterSpacing: "0.16em",
        margin: "0 0 8px",
        textTransform: "uppercase",
      }}
    >
      {eyebrow}
    </p>
    <h2 style={{ color: "#1a1a1a", fontSize: 34, fontWeight: 900, lineHeight: 1.1, margin: 0 }}>
      {title}
    </h2>
  </div>
);

const DesktopProductCard = ({ product }: { product: ProductData }) => {
  const name = product["product-name"];
  const summary = product.description ?? product.usage[0] ?? "Sản phẩm chăm sóc da chuyên sâu";

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      style={{
        color: "inherit",
        display: "block",
        textDecoration: "none",
      }}
    >
      <article>
        <div
          style={{
            aspectRatio: "1/1",
            backgroundColor: "#f6f3ef",
            backgroundImage: `url(${product["img-link"]})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            border: "1px solid #eee7e0",
            width: "100%",
          }}
        />
        <div style={{ paddingTop: 14 }}>
          <p
            style={{
              color: BRAND_COLOR,
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: "0.1em",
              margin: "0 0 6px",
              textTransform: "uppercase",
            }}
          >
            {getProductType(name)}
          </p>
          <h3
            style={{
              color: "#1a1a1a",
              display: "-webkit-box",
              fontSize: 15,
              fontWeight: 800,
              lineHeight: 1.35,
              margin: "0 0 8px",
              minHeight: 40,
              overflow: "hidden",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
            }}
          >
            {name}
          </h3>
          <p
            style={{
              color: "#666",
              display: "-webkit-box",
              fontSize: 13,
              lineHeight: 1.55,
              margin: 0,
              minHeight: 40,
              overflow: "hidden",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
            }}
          >
            {summary}
          </p>
        </div>
      </article>
    </Link>
  );
};

const DesktopHome = ({
  activeHeroIndex,
  activeBlogIndex,
  onHeroDotClick,
  onBlogSelect,
  onPreviousPost,
  onNextPost,
}: DesktopHomeProps) => {
  const activeBlog = blogPosts[activeBlogIndex];

  return (
    <div
      className="desktop-home"
      style={{
        backgroundColor: "#fff",
        color: "#1a1a1a",
        fontFamily: "var(--font-nunito), sans-serif",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          alignItems: "center",
          backgroundColor: "rgba(255,255,255,0.94)",
          borderBottom: "1px solid #f0ece8",
          display: "flex",
          height: 78,
          justifyContent: "space-between",
          padding: "0 56px",
          position: "sticky",
          top: 0,
          zIndex: 40,
        }}
      >
        <Link href="/" style={{ color: "#1a1a1a", fontSize: 26, fontWeight: 900, letterSpacing: -0.4, textDecoration: "none" }}>
          cel.estetic
        </Link>
        <nav style={{ alignItems: "center", display: "flex", gap: 30 }}>
          {[
            { label: "Trang chủ", href: "/" },
            { label: "Giới thiệu", href: "/gioi-thieu" },
            { label: "Sản phẩm", href: "/san-pham" },
            { label: "Liệu trình", href: "/lieu-trinh" },
            { label: "Kiến thức", href: "/blog" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              style={{ color: "#333", fontSize: 14, fontWeight: 800, letterSpacing: "0.04em", textDecoration: "none", textTransform: "uppercase" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/san-pham"
          style={{
            border: `1px solid ${BRAND_COLOR}`,
            color: BRAND_COLOR,
            fontSize: 12,
            fontWeight: 900,
            padding: "12px 18px",
            textDecoration: "none",
            textTransform: "uppercase",
          }}
        >
          Xem sản phẩm
        </Link>
      </header>

      <main>
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(360px, 0.9fr) minmax(520px, 1.1fr)",
            minHeight: "calc(100vh - 78px)",
          }}
        >
          <div
            style={{
              alignItems: "flex-start",
              backgroundColor: "#f8f4f1",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "72px 64px",
            }}
          >
            <p style={{ color: BRAND_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.16em", margin: "0 0 16px", textTransform: "uppercase" }}>
              GAIA COSMECEUTICALS · Exclusive Distributor
            </p>
            <h1 style={{ color: "#1a1a1a", fontSize: 56, fontWeight: 900, letterSpacing: 0, lineHeight: 1.02, margin: "0 0 22px", maxWidth: 620 }}>
              Celestetic Vietnam
            </h1>
            <p style={{ color: "#555", fontSize: 17, lineHeight: 1.8, margin: "0 0 34px", maxWidth: 560 }}>
              GAIA Cosmeceuticals là nhà phân phối độc quyền Celestetic tại Việt Nam, mang đến sản phẩm dược mỹ phẩm và liệu trình chăm sóc da chuyên sâu chuẩn Bỉ.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <Link
                href="/san-pham"
                style={{ backgroundColor: BRAND_COLOR, color: "#fff", fontSize: 13, fontWeight: 900, padding: "14px 24px", textDecoration: "none", textTransform: "uppercase" }}
              >
                Khám phá sản phẩm
              </Link>
              <Link
                href="/gioi-thieu"
                style={{ border: "1px solid #1a1a1a", color: "#1a1a1a", fontSize: 13, fontWeight: 900, padding: "14px 24px", textDecoration: "none", textTransform: "uppercase" }}
              >
                Về GAIA
              </Link>
            </div>
          </div>

          <div style={{ backgroundColor: BRAND_COLOR, minHeight: 620, overflow: "hidden", position: "relative" }}>
            <div
              style={{
                display: "flex",
                height: "100%",
                inset: 0,
                position: "absolute",
                transform: `translateX(-${activeHeroIndex * (100 / heroBanners.length)}%)`,
                transition: "transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                width: `${heroBanners.length * 100}%`,
              }}
            >
              {heroBanners.map((banner) => (
                <Link
                  key={banner.href}
                  href={banner.href}
                  style={{
                    backgroundImage: `url(${banner.url})`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    display: "block",
                    flex: "0 0 auto",
                    height: "100%",
                    width: `${100 / heroBanners.length}%`,
                  }}
                />
              ))}
            </div>
            <div style={{ bottom: 34, display: "flex", gap: 10, left: 36, position: "absolute", zIndex: 2 }}>
              {heroBanners.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Chọn banner ${index + 1}`}
                  onClick={() => onHeroDotClick(index)}
                  style={{
                    backgroundColor: index === activeHeroIndex ? "#fff" : "rgba(255,255,255,0.48)",
                    border: "none",
                    cursor: "pointer",
                    height: 4,
                    padding: 0,
                    width: index === activeHeroIndex ? 42 : 24,
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="lieu-trinh" style={{ padding: "86px 56px 0" }}>
          <div style={{ margin: "0 auto", maxWidth: 1240 }}>
            <DesktopSectionTitle eyebrow="Treatment Protocols" title="Các liệu trình chuyên sâu" />
            <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
              {routines.map((routine) => (
                <Link key={routine.href} href={routine.href} style={{ color: "inherit", textDecoration: "none" }}>
                  <article>
                    <div
                      style={{
                        aspectRatio: "4/3",
                        backgroundColor: routine.color,
                        backgroundImage: `url(${routine.img})`,
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        marginBottom: 18,
                      }}
                    />
                    <p style={{ color: BRAND_COLOR, fontSize: 11, fontWeight: 900, letterSpacing: "0.1em", margin: "0 0 6px", textTransform: "uppercase" }}>
                      {routine.subtitle}
                    </p>
                    <h3 style={{ fontSize: 21, fontWeight: 900, lineHeight: 1.24, margin: "0 0 10px" }}>{routine.title}</h3>
                    <p style={{ color: "#555", fontSize: 14, lineHeight: 1.7, margin: "0 0 12px" }}>{routine.description}</p>
                    <p style={{ color: "#333", fontSize: 13, fontWeight: 800, lineHeight: 1.5, margin: 0 }}>
                      {routine.products.join(" · ")}
                    </p>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "86px 56px 0" }}>
          <div style={{ margin: "0 auto", maxWidth: 1240 }}>
            <DesktopSectionTitle eyebrow="Best Sellers" title="Sản phẩm bán chạy" />
            <div style={{ display: "grid", gap: "34px 20px", gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
              {products.map((product) => (
                <DesktopProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section id="kien-thuc" style={{ padding: "86px 56px 96px" }}>
          <div style={{ margin: "0 auto", maxWidth: 1240 }}>
            <div style={{ alignItems: "end", display: "flex", justifyContent: "space-between", marginBottom: 30 }}>
              <DesktopSectionTitle eyebrow="Skincare Journal" title="Kiến thức chăm da" />
              <div style={{ display: "flex", gap: 10, marginBottom: 4 }}>
                <button type="button" onClick={onPreviousPost} aria-label="Bài trước" style={{ background: "#fff", border: "1px solid #ddd", cursor: "pointer", fontSize: 24, height: 42, width: 42 }}>
                  ‹
                </button>
                <button type="button" onClick={onNextPost} aria-label="Bài tiếp theo" style={{ background: "#fff", border: "1px solid #ddd", cursor: "pointer", fontSize: 24, height: 42, width: 42 }}>
                  ›
                </button>
              </div>
            </div>

            <div style={{ display: "grid", gap: 28, gridTemplateColumns: "1.15fr 0.85fr" }}>
              <Link href={`/blog/${activeBlog.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                <article>
                  <div
                    style={{
                      aspectRatio: "16/9",
                      backgroundColor: "#f8f4f1",
                      backgroundImage: `url(${activeBlog.image})`,
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                      marginBottom: 20,
                    }}
                  />
                  <p style={{ color: BRAND_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.12em", margin: "0 0 8px", textTransform: "uppercase" }}>
                    {activeBlog.tag}
                  </p>
                  <h3 style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.2, margin: "0 0 12px" }}>{activeBlog.title}</h3>
                  <p style={{ color: "#555", fontSize: 15, lineHeight: 1.75, margin: 0 }}>{activeBlog.desc}</p>
                </article>
              </Link>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {blogPosts.map((post, index) => (
                  <button
                    key={post.slug}
                    type="button"
                    onClick={() => onBlogSelect(index)}
                    style={{
                      backgroundColor: index === activeBlogIndex ? "#f8f4f1" : "#fff",
                      border: `1px solid ${index === activeBlogIndex ? BRAND_COLOR : "#eee"}`,
                      cursor: "pointer",
                      padding: 18,
                      textAlign: "left",
                    }}
                  >
                    <p style={{ color: BRAND_COLOR, fontSize: 10, fontWeight: 900, letterSpacing: "0.1em", margin: "0 0 6px", textTransform: "uppercase" }}>
                      {post.tag}
                    </p>
                    <p style={{ color: "#1a1a1a", fontSize: 15, fontWeight: 900, lineHeight: 1.35, margin: 0 }}>{post.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="lien-he" style={{ backgroundColor: "#fff", borderTop: "1px solid #eee", color: "#222", padding: "58px 56px 34px" }}>
        <div
          style={{
            alignItems: "start",
            display: "grid",
            gap: 42,
            gridTemplateColumns: "minmax(360px, 1.8fr) minmax(150px, 0.75fr) minmax(150px, 0.75fr) minmax(220px, 1fr)",
            margin: "0 auto",
            maxWidth: 1240,
          }}
        >
          <div>
            <div style={{ marginBottom: 24 }}>
              <Image
                src="/gaia_logo_teal.svg"
                alt="GAIA Cosmeceuticals"
                width={150}
                height={146}
                style={{ display: "block", height: "auto", width: 150 }}
              />
            </div>

            <p style={{ color: "#222", fontSize: 14, fontWeight: 800, lineHeight: 1.6, margin: "0 0 18px", textTransform: "uppercase" }}>
              CÔNG TY TNHH TM & DV GAIA VIỆT NAM
            </p>

            <div style={{ color: "#333", fontSize: 13, lineHeight: 1.9, marginBottom: 22 }}>
              {footerCompanyDetails.map((detail) => (
                <p key={detail} style={{ margin: "0 0 4px" }}>
                  {detail}
                </p>
              ))}
            </div>

            <Image
              src="/bocongthuong.png"
              alt="Đã đăng ký Bộ Công Thương"
              width={190}
              height={53}
              style={{ display: "block", height: "auto", marginBottom: 22, width: 190 }}
            />

            <div>
              <a
                href="tel:0932471988"
                style={{
                  backgroundColor: CONTACT_BUTTON_COLOR,
                  color: "#fff",
                  display: "inline-flex",
                  fontSize: 13,
                  fontWeight: 800,
                  justifyContent: "center",
                  minWidth: 132,
                  padding: "13px 24px",
                  textDecoration: "none",
                  textTransform: "uppercase",
                }}
              >
                Liên hệ
              </a>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 style={{ color: "#000", fontSize: 15, fontWeight: 900, margin: "0 0 18px" }}>
                {column.title}
              </h3>
              <nav style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    style={{ color: "#333", fontSize: 14, lineHeight: 1.45, textDecoration: "none" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
};

// ─── MAIN PAGE ──────────────────────────────────────────────────────────────
export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dotIndex, setDotIndex] = useState(0);
  const [blogIndex, setBlogIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const touchStartX = useRef<number>(0);
  const isDragging = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const blogTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const toggleMenu = () => setMenuOpen((o) => !o);

  const goToSlide = (i: number) => {
    const clamped = Math.max(0, Math.min(heroBanners.length - 1, i));
    setDotIndex(clamped);
    setDragOffset(0);
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDotIndex((prev) => (prev + 1) % heroBanners.length);
    }, 4000);
  };

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const handleDotClick = (i: number) => { goToSlide(i); resetTimer(); };
  const resetBlogTimer = () => {
    if (blogTimerRef.current) clearInterval(blogTimerRef.current);
    blogTimerRef.current = setInterval(() => {
      setBlogIndex((prev) => (prev + 1) % blogPosts.length);
    }, 5000);
  };
  const goToPreviousPost = () => {
    setBlogIndex((prev) => (prev === 0 ? blogPosts.length - 1 : prev - 1));
    resetBlogTimer();
  };
  const goToNextPost = () => {
    setBlogIndex((prev) => (prev + 1) % blogPosts.length);
    resetBlogTimer();
  };
  const goToPost = (index: number) => {
    setBlogIndex(index);
    resetBlogTimer();
  };

  useEffect(() => {
    resetBlogTimer();
    return () => { if (blogTimerRef.current) clearInterval(blogTimerRef.current); };
  }, []);

  // Touch handlers
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    isDragging.current = true;
    setDragging(true);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const delta = e.touches[0].clientX - touchStartX.current;
    setDragOffset(delta);
  };
  const onTouchEnd = () => {
    isDragging.current = false;
    setDragging(false);
    const threshold = 50;
    if (dragOffset < -threshold && dotIndex < heroBanners.length - 1) {
      goToSlide(dotIndex + 1);
      resetTimer();
    } else if (dragOffset > threshold && dotIndex > 0) {
      goToSlide(dotIndex - 1);
      resetTimer();
    } else {
      setDragOffset(0);
    }
  };

  return (
    <>
      <DesktopHome
        activeHeroIndex={dotIndex}
        activeBlogIndex={blogIndex}
        onHeroDotClick={handleDotClick}
        onBlogSelect={goToPost}
        onPreviousPost={goToPreviousPost}
        onNextPost={goToNextPost}
      />

      {/* Fix overflow: dùng width 100% thay vì 100vw để tránh scrollbar width gây overflow ngang */}
      <div
        className="mobile-home"
        style={{
          width: "100%",
          overflowX: "hidden",
          fontFamily: "var(--font-nunito), sans-serif",
          color: "#1a1a1a",
          backgroundColor: "#fff",
        }}
      >
        <HamburgerDrawer open={menuOpen} onClose={() => setMenuOpen(false)} activeLabel="TRANG CHỦ" />

      {/* 3. Hero Banner — Slide carousel */}
      <section
        style={{
          width: "100%",
          aspectRatio: "1/1.33",
          backgroundColor: BRAND_COLOR,
          position: "relative",
          overflow: "hidden",
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Slide strip — tất cả ảnh xếp ngang, dịch chuyển bằng translateX */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            width: `${heroBanners.length * 100}%`,
            transform: `translateX(calc(${-(dotIndex * 100 / heroBanners.length)}% + ${dragOffset / heroBanners.length}px))`,
            transition: dragging ? "none" : "transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            willChange: "transform",
          }}
        >
          {heroBanners.map((banner, i) => (
            <a
              key={i}
              href={banner.href}
              style={{
                width: `${100 / heroBanners.length}%`,
                flexShrink: 0,
                backgroundImage: `url(${banner.url})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "block",
              }}
            />
          ))}
        </div>

        {/* Header */}
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", zIndex: 10 }}>
          <Header onToggleMenu={toggleMenu} lineColor="#000" textColor="#000" style={{ background: "transparent" }} />
        </div>

        {/* Dot indicators — nền xám mờ + border radius */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            display: "flex",
            gap: 8,
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.22)",
            padding: "6px 12px",
            borderRadius: 20,
          }}
        >
          {heroBanners.map((_, i) => (
            <div
              key={i}
              onClick={() => handleDotClick(i)}
              style={{
                width: i === dotIndex ? 22 : 7,
                height: 7,
                borderRadius: 4,
                backgroundColor: i === dotIndex ? "#fff" : "rgba(255,255,255,0.5)",
                transition: "width 0.35s ease-out",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </section>

      {/* 4. Các Liệu Trình Chuyên Sâu */}
      <section style={{ padding: "0 3.5vw" }}>
        <SectionTitle>CÁC LIỆU TRÌNH CHUYÊN SÂU</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {routines.map((routine) => (
            <Link
              key={routine.href}
              href={routine.href}
              style={{ color: "inherit", display: "block", textDecoration: "none", width: "100%" }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "16/9",
                  backgroundColor: routine.color,
                  backgroundImage: `url(${routine.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  overflow: "hidden",
                }}
              />
              <div style={{ marginTop: 16 }}>
                <p
                  style={{
                    color: BRAND_COLOR,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    lineHeight: 1.4,
                    margin: "0 0 6px",
                    textTransform: "uppercase",
                  }}
                >
                  {routine.subtitle}
                </p>
                <h3
                  style={{
                    color: "#1a1a1a",
                    fontSize: 17,
                    fontWeight: 800,
                    lineHeight: 1.28,
                    margin: 0,
                  }}
                >
                  {routine.title}
                </h3>
                <p style={{ color: "#555", fontSize: 13, lineHeight: 1.65, margin: "10px 0 0" }}>
                  {routine.description}
                </p>
                <div style={{ width: 40, height: 2, backgroundColor: BRAND_COLOR, marginTop: 12 }} />
                <div style={{ marginTop: 12 }}>
                  <p
                    style={{
                      color: "#1a1a1a",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                      margin: "0 0 6px",
                      textTransform: "uppercase",
                    }}
                  >
                    Sản phẩm chủ lực
                  </p>
                  <p style={{ color: "#333", fontSize: 13, lineHeight: 1.55, margin: 0 }}>
                    {routine.products.join(" · ")}
                  </p>
                </div>
                <p style={{ color: "#666", fontSize: 13, lineHeight: 1.65, margin: "10px 0 0" }}>
                  <strong style={{ color: "#1a1a1a" }}>Cơ chế hoạt động: </strong>
                  {routine.mechanism}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Sản Phẩm Bán Chạy */}
      <section style={{ padding: "0 3.5vw" }}>
        <SectionTitle>SẢN PHẨM BÁN CHẠY</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* 6. Kiến Thức Chăm Da (Carousel) */}
      <section style={{ padding: "0 3.5vw 60px" }}>
        <SectionTitle>KIẾN THỨC CHĂM DA</SectionTitle>
        <div style={{ position: "relative" }}>
          <button
            onClick={goToPreviousPost}
            style={{ position: "absolute", left: -10, top: "25%", zIndex: 2, background: "none", border: "none", fontSize: 24, cursor: "pointer" }}
          >
            ‹
          </button>
          <button
            onClick={goToNextPost}
            style={{ position: "absolute", right: -10, top: "25%", zIndex: 2, background: "none", border: "none", fontSize: 24, cursor: "pointer" }}
          >
            ›
          </button>

          <div
            style={{
              width: "100%",
              aspectRatio: "1/0.525",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                height: "100%",
                transform: `translateX(-${blogIndex * (100 / blogPosts.length)}%)`,
                transition: "transform 0.45s ease",
                width: `${blogPosts.length * 100}%`,
              }}
            >
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  style={{
                    backgroundColor: "#f8f4f1",
                    backgroundImage: `url(${post.image})`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    display: "block",
                    flex: "0 0 auto",
                    height: "100%",
                    width: `${100 / blogPosts.length}%`,
                  }}
                />
              ))}
            </div>
          </div>

          <div style={{ padding: "20px 0" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: BRAND_COLOR, letterSpacing: 1 }}>
              {blogPosts[blogIndex].tag}
            </span>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: "8px 0" }}>{blogPosts[blogIndex].title}</h3>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.5, margin: "0 0 20px" }}>{blogPosts[blogIndex].desc}</p>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 8 }}>
                {blogPosts.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Chọn bài viết ${i + 1}`}
                    onClick={() => goToPost(i)}
                    style={{
                      width: 24,
                      height: 2,
                      backgroundColor: i === blogIndex ? BRAND_COLOR : "#ddd",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  />
                ))}
              </div>
              <Link
                href={`/blog/${blogPosts[blogIndex].slug}`}
                style={{
                  padding: "8px 24px",
                  border: "1px solid #1a1a1a",
                  background: "none",
                  color: "#1a1a1a",
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: "pointer",
                  textDecoration: "none",
                }}
              >
                XEM THÊM
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer style={{ backgroundColor: "#fff", borderTop: "1px solid #eee", color: "#222", padding: "42px 18px 28px" }}>
        <div style={{ marginBottom: 24 }}>
          <Image
            src="/gaia_logo_teal.svg"
            alt="GAIA Cosmeceuticals"
            width={132}
            height={129}
            style={{ display: "block", height: "auto", width: 132 }}
          />
        </div>

        <p style={{ color: "#222", fontSize: 13, fontWeight: 800, lineHeight: 1.55, margin: "0 0 16px", textTransform: "uppercase" }}>
          CÔNG TY TNHH TM & DV GAIA VIỆT NAM
        </p>

        <div style={{ color: "#333", fontSize: 12, lineHeight: 1.85, marginBottom: 20 }}>
          {footerCompanyDetails.map((detail) => (
            <p key={detail} style={{ margin: "0 0 4px" }}>
              {detail}
            </p>
          ))}
        </div>

        <Image
          src="/bocongthuong.png"
          alt="Đã đăng ký Bộ Công Thương"
          width={160}
          height={45}
          style={{ display: "block", height: "auto", marginBottom: 20, width: 160 }}
        />

        <div style={{ marginBottom: 30 }}>
          <a
            href="tel:0932471988"
            style={{
              backgroundColor: CONTACT_BUTTON_COLOR,
              color: "#fff",
              display: "inline-flex",
              fontSize: 12,
              fontWeight: 800,
              justifyContent: "center",
              minWidth: 122,
              padding: "12px 22px",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            Liên hệ
          </a>
        </div>

        <div style={{ display: "grid", gap: 28, marginBottom: 30 }}>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 style={{ color: "#000", fontSize: 15, fontWeight: 900, margin: "0 0 14px" }}>
                {column.title}
              </h3>
              <nav style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    style={{ color: "#333", fontSize: 13, lineHeight: 1.45, textDecoration: "none" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid #eee", color: "#777", fontSize: 10, paddingTop: 18, textAlign: "center" }}>
          © 2026 GAIA COSMECEUTICALS. ALL RIGHTS RESERVED.
        </div>
      </footer>
      </div>
    </>
  );
}
