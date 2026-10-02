"use client";

import { useCallback, useState, useEffect, useRef } from "react";
import Link from "next/link";
import CoverImage from "@/app/components/CoverImage";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import SiteFooter from "@/app/components/SiteFooter";
import awardsData from "../../celestetic-awards.json";

export type HomeProduct = {
  slug: string;
  "img-link": string;
  "product-name": string;
  category: string;
  description?: string;
  usage: string[];
};

export type HomeBlogPost = {
  slug: string;
  tag: string;
  title: string;
  desc: string;
  image: string;
};

type ProductSystemProduct = {
  name: string;
  href: string;
  missing?: boolean;
};

// ─── CONSTANTS ──────────────────────────────────────────────────────────────
const BRAND_COLOR = "#080400";
// const BRAND_ORANGE = "#FFFFFF";

export type HomeHeroBanner = {
  id: string;
  imageUrl: string;
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
};

const productSystems = [
  { color: "#9B704D", title: "Chăm sóc da tại nhà", subtitle: "HOME CARE", description: "Bộ sản phẩm chăm sóc hằng ngày gồm làm sạch, cân bằng, tinh chất, mặt nạ và dưỡng ẩm, giúp duy trì hiệu quả liệu trình chuyên nghiệp.", products: [{ name: "Pure Foamer", href: "/san-pham", missing: true }, { name: "Hydra Mist", href: "/san-pham", missing: true }, { name: "H.A. Perfect", href: "/san-pham", missing: true }, { name: "EGF Perfect", href: "/san-pham/egf-perfect-30ml" }, { name: "C Perfect", href: "/san-pham", missing: true }, { name: "Hydra Care", href: "/san-pham", missing: true }], mechanism: "Làm sạch · Cân bằng · Tinh chất · Mặt nạ · Dưỡng ẩm", img: "https://4e570zq8og.ucarecd.net/a05169c7-bd64-4e4b-92ed-651e944ac28d/-/preview/743x557/", href: "/san-pham" },
  { color: "#FFFFFF", title: "Peel chuyên nghiệp", subtitle: "PEEL 2.0", description: "Peel hóa học bề mặt từ các acid trái cây, được lựa chọn theo tình trạng da và thực hiện trong quy trình chuyên nghiệp có kiểm soát.", products: [{ name: "Flash C Peel", href: "/san-pham", missing: true }, { name: "Hydra Peel", href: "/san-pham", missing: true }, { name: "Pure Peel+", href: "/san-pham", missing: true }, { name: "Whitening Peel+", href: "/san-pham", missing: true }, { name: "Sensitive Peel", href: "/san-pham", missing: true }, { name: "Pure Peel", href: "/san-pham", missing: true }], mechanism: "Dung dịch chuẩn bị · Dung dịch trung hòa", img: "https://4e570zq8og.ucarecd.net/c2cdbc0b-b097-45b3-aafc-13d357dde0fc/-/preview/743x557/", href: "/lieu-trinh" },
  { color: "#080400", title: "Vi kim tái tạo", subtitle: "MICRONEEDLING", description: "C-PEN III kết hợp serum C-EM chuyên biệt, tạo vi kênh kích thích tái tạo tự nhiên và tăng hấp thu hoạt chất cho da, sẹo, sắc tố, nếp nhăn và da đầu.", products: [{ name: "C-PEN III", href: "/san-pham", missing: true }, { name: "C-EM Hyper Pigment", href: "/san-pham", missing: true }, { name: "C-EM EGF Regen", href: "/san-pham/egf-regen-10-ong-x-5ml" }, { name: "C-EM BTX Effect", href: "/san-pham/btx-effect-10-ong-x-5ml" }, { name: "C-EM Hair Growth", href: "/san-pham/hair-growth-10-ong-x-5ml" }], mechanism: "Thiết bị chuyên nghiệp · Serum đặc trị", img: "https://4e570zq8og.ucarecd.net/cd295b7e-602b-40e0-92b8-2ab0cc92ee74/-/preview/743x557/", href: "/lien-he" },
];

const awards = awardsData.awards;

function RecognitionCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animated, setAnimated] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setActiveIndex((current) => current + 1), 2600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeIndex !== awards.length) return;
    const resetTimer = setTimeout(() => {
      setAnimated(false);
      setActiveIndex(0);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimated(true)));
    }, 760);
    return () => clearTimeout(resetTimer);
  }, [activeIndex]);

  return (
    <section className="recognition-section" style={{ background: "#F6F3F0", padding: "72px 20px" }}>
      <div style={{ margin: "0 auto", maxWidth: 1180 }}>
        <h2 className="recognition-mobile-title">Các giải thưởng được ghi nhận</h2>
        <p className="recognition-copy" style={{ color: BRAND_COLOR, fontSize: 11, fontWeight: 900, letterSpacing: "0.16em", margin: "0 0 10px", textTransform: "uppercase" }}>International Recognition</p>
        <h2 className="recognition-copy" style={{ color: "#080400", fontSize: "clamp(30px, 5vw, 52px)", lineHeight: 1.05, margin: "0 0 14px", maxWidth: 720 }}>Được ghi nhận bởi báo chí làm đẹp và hội đồng chuyên gia quốc tế</h2>
        <p className="recognition-copy" style={{ color: "#6f625b", fontSize: 16, lineHeight: 1.7, margin: "0 0 34px", maxWidth: 720 }}>Những ghi nhận quốc tế phản ánh định hướng nhất quán của <strong> Cel.estetic</strong>: công thức dựa trên khoa học, minh bạch về giải pháp và theo đuổi hiệu quả có thể đánh giá.</p>
        <div className="recognition-desktop" style={{ overflow: "hidden", width: "100%" }}>
          <div style={{ display: "flex", gap: 12, transform: "translate3d(calc(50% - 110px - " + activeIndex + " * 232px), 0, 0)", transition: animated ? "transform 720ms cubic-bezier(.22,.61,.36,1)" : "none", willChange: "transform" }}>
            {[...awards, ...awards].map((award, index) => (
              <a
                key={`${award.id}-${index}`}
                href={award.href}
                rel={awardsData.carousel.linkRel}
                target={awardsData.carousel.linkTarget}
                style={{
                  background: "transparent",
                  color: "inherit",
                  display: "flex",
                  flex: "0 0 220px",
                  flexDirection: "column",
                  height: 180,
                  overflow: "hidden",
                  textDecoration: "none",
                }}
              >
                <div style={{ boxSizing: "border-box", height: "100%", width: "100%" }}>
                  <CoverImage
                    src={award.imageUrl}
                    alt={award.imageAlt}
                    sizes="220px"
                    containerStyle={{ height: "100%", width: "100%" }}
                    imageStyle={{ objectFit: "contain" }}
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="recognition-mobile">
          {awards.map((award) => (
            <a key={award.id} href={award.href} rel={awardsData.carousel.linkRel} target={awardsData.carousel.linkTarget}>
              <CoverImage src={award.imageUrl} alt={award.imageAlt} sizes="45vw" containerStyle={{ height: "100%", width: "100%" }} imageStyle={{ objectFit: "contain" }} />
            </a>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 767px) { .recognition-section { padding: 28px 16px !important; } .recognition-copy, .recognition-desktop { display: none !important; } .recognition-mobile-title { color: #080400; font-size: 18px; font-weight: 700; margin: 0 0 16px; text-align: center; } .recognition-mobile { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(2, 100px); gap: 10px; } .recognition-mobile a { display: block; min-width: 0; height: 100px; overflow: hidden; } } @media (min-width: 768px) { .recognition-mobile, .recognition-mobile-title { display: none; } }`}</style>
    </section>
  );
}
// ── SUB-COMPONENTS ──────────────────────────────────────────────────────────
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

const ProductCard = ({ product }: { product: HomeProduct }) => {
  const name = product["product-name"];
  const summary = product.description ?? product.usage[0] ?? "Sản phẩm chăm sóc da chuyên sâu";

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      style={{ color: "inherit", display: "block", marginBottom: 16, textDecoration: "none", width: "100%" }}
    >
      <CoverImage src={product["img-link"]} alt={name} sizes="50vw" imageStyle={{ objectFit: "contain" }} containerStyle={{ aspectRatio: "1/1", background: "#FFFFFF", width: "100%" }} />
      <div style={{ marginTop: 10 }}>
        <p style={{ fontSize: 10, color: BRAND_COLOR, fontWeight: 700, margin: "0 0 4px" }}>
          {product.category}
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
            color: "#7F7F7F",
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
  products: HomeProduct[];
  blogPosts: HomeBlogPost[];
  heroBanners: HomeHeroBanner[];
  activeHeroIndex: number;
  activeBlogIndex: number;
  onHeroDotClick: (index: number) => void;
  onBlogSelect: (index: number) => void;
  onPreviousPost: () => void;
  onNextPost: () => void;
};

const HeroContent = ({ banner }: { banner: HomeHeroBanner }) => {
  if (!banner.eyebrow && !banner.title && !banner.description && !banner.ctaLabel) return null;
  return (
    <div style={{ background: "linear-gradient(180deg, transparent 20%, rgba(0,0,0,.72) 100%)", bottom: 0, color: "#FFFFFF", left: 0, padding: "80px 28px 70px", position: "absolute", width: "100%", zIndex: 1 }}>
      {banner.eyebrow && <p style={{ fontSize: 11, fontWeight: 900, letterSpacing: ".14em", margin: "0 0 8px", textTransform: "uppercase" }}>{banner.eyebrow}</p>}
      {banner.title && <h2 style={{ fontSize: "clamp(24px, 4vw, 42px)", lineHeight: 1.08, margin: "0 0 10px", maxWidth: 560 }}>{banner.title}</h2>}
      {banner.description && <p style={{ fontSize: 14, lineHeight: 1.55, margin: "0 0 16px", maxWidth: 520 }}>{banner.description}</p>}
      {banner.ctaLabel && <span style={{ border: "1px solid rgba(255,255,255,.8)", display: "inline-block", fontSize: 11, fontWeight: 900, padding: "10px 16px", textTransform: "uppercase" }}>{banner.ctaLabel}</span>}
    </div>
  );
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
    <h2 style={{ color: "#080400", fontSize: 34, fontWeight: 900, lineHeight: 1.1, margin: 0 }}>
      {title}
    </h2>
  </div>
);

const DesktopProductCard = ({ product }: { product: HomeProduct }) => {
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
        <CoverImage src={product["img-link"]} alt={name} sizes="(min-width: 960px) 25vw, 50vw" imageStyle={{ objectFit: "contain" }} containerStyle={{ aspectRatio: "1/1", backgroundColor: "#FFFFFF", border: "1px solid #EAEAEA", width: "100%" }} />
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
            {product.category}
          </p>
          <h3
            style={{
              color: "#080400",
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
              color: "#7F7F7F",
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

const ProductSystemProducts = ({ products }: { products: ProductSystemProduct[] }) => (
  <>
    {products.map((product) => (
      <Link
        key={product.name}
        href={product.href}
        style={{
          backgroundColor: product.missing ? "#FFF1E6" : "#FFFFFF",
          border: `1px solid ${product.missing ? "#D97706" : "rgba(8, 4, 0, 0.22)"}`,
          borderRadius: 999,
          color: product.missing ? "#C15D18" : "inherit",
          display: "inline-block",
          fontSize: 12,
          lineHeight: 1.2,
          margin: "2px 5px 2px 0",
          padding: "7px 10px",
          textDecoration: "none",
        }}
      >
        {product.name}
      </Link>
    ))}
  </>
);

const DesktopHome = ({
  products,
  blogPosts,
  heroBanners,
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
        backgroundColor: "#FFFFFF",
        color: "#080400",
        fontFamily: "var(--font-be-vietnam-pro), sans-serif",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          alignItems: "center",
          backgroundColor: "rgba(255,255,255,0.94)",
          borderBottom: "1px solid #EAEAEA",
          display: "flex",
          height: 78,
          justifyContent: "space-between",
          padding: "0 56px",
          position: "sticky",
          top: 0,
          zIndex: 40,
        }}
      >
        <Link href="/" style={{ color: "#080400", fontSize: 26, fontWeight: 900, letterSpacing: 0, textDecoration: "none" }}>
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
              key={`${item.href}-${item.label}`}
              href={item.href}
              style={{ color: "#080400", fontSize: 14, fontWeight: 800, letterSpacing: "0.04em", textDecoration: "none", textTransform: "uppercase" }}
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
              backgroundColor: "#EAEAEA",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "72px 64px",
            }}
          >
            <p style={{ color: BRAND_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.16em", margin: "0 0 16px", textTransform: "uppercase" }}>
              GAIA COSMECEUTICALS · NHÀ PHÂN PHỐI ĐỘC QUYỀN TẠI VIỆT NAM
            </p>
            <h1 style={{ color: "#080400", fontSize: 56, fontWeight: 900, letterSpacing: 0, lineHeight: 1.02, margin: "0 0 22px", maxWidth: 620 }}>
              cel.estetic Vietnam
            </h1>
            <p style={{ color: "#7F7F7F", fontSize: 17, lineHeight: 1.8, margin: "0 0 34px", maxWidth: 560 }}>
              Dược mỹ phẩm cao cấp từ Bỉ, phát triển từ phương pháp khoa học nghiêm ngặt, hướng đến giải pháp chăm sóc da chuyên sâu với cơ chế rõ ràng và kết quả có thể đánh giá. Để lan tỏa thương hiệu cao cấp này, Celestetic hợp tác cùng Gaia - Công ty chịu trách nhiệm phân phối sản phẩm thương hiệu độc quyền tại Việt Nam.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <Link
                href="/san-pham"
                style={{ backgroundColor: BRAND_COLOR, color: "#FFFFFF", fontSize: 13, fontWeight: 900, padding: "14px 24px", textDecoration: "none", textTransform: "uppercase" }}
              >
                KHÁM PHÁ SẢN PHẨM
              </Link>
              <Link
                href="/gioi-thieu"
                style={{ border: "1px solid #080400", color: "#080400", fontSize: 13, fontWeight: 900, padding: "14px 24px", textDecoration: "none", textTransform: "uppercase" }}
              >
                VỀ GAIA VIỆT NAM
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
              {heroBanners.map((banner, index) => (
                <Link
                  key={banner.id}
                  href={banner.href}
                  style={{
                    display: "block",
                    flex: "0 0 auto",
                    height: "100%",
                    position: "relative",
                    width: `${100 / heroBanners.length}%`,
                  }}
                >
                  <CoverImage src={banner.imageUrl} alt="Sản phẩm Celestetic nổi bật" sizes="(min-width: 960px) 55vw, 100vw" eager={index === 0} containerStyle={{ height: "100%", width: "100%" }} imageStyle={{ objectFit: "cover" }} /><HeroContent banner={banner} />
                </Link>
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
                    backgroundColor: index === activeHeroIndex ? "#FFFFFF" : "rgba(255,255,255,0.48)",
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
            <DesktopSectionTitle eyebrow="Hệ thống sản phẩm Celestetic" title="Ba giải pháp cho mọi nhu cầu làn da" />
            <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
              {productSystems.map((routine) => (
                <div key={routine.title}>
                  <Link href={routine.href} style={{ color: "inherit", textDecoration: "none" }}>
                    <article>
                    <CoverImage src={routine.img} alt={routine.title} sizes="33vw" containerStyle={{ aspectRatio: "4/3", backgroundColor: routine.color, marginBottom: 18 }} />
                    <p style={{ color: BRAND_COLOR, fontSize: 11, fontWeight: 900, letterSpacing: "0.1em", margin: "0 0 6px", textTransform: "uppercase" }}>
                      {routine.subtitle}
                    </p>
                    <h3 style={{ fontSize: 21, fontWeight: 900, lineHeight: 1.24, margin: "0 0 10px" }}>{routine.title}</h3>
                    <p style={{ color: "#7F7F7F", fontSize: 14, lineHeight: 1.7, margin: "0 0 12px" }}>{routine.description}</p>
                    </article>
                  </Link>
                  <p style={{ color: "#080400", fontSize: 13, fontWeight: 800, lineHeight: 1.5, margin: 0 }}>
                    <ProductSystemProducts products={routine.products} />
                  </p>
                </div>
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
                <button type="button" onClick={onPreviousPost} aria-label="Bài trước" style={{ background: "#FFFFFF", border: "1px solid #ddd", cursor: "pointer", fontSize: 24, height: 42, width: 42 }}>
                  ‹
                </button>
                <button type="button" onClick={onNextPost} aria-label="Bài tiếp theo" style={{ background: "#FFFFFF", border: "1px solid #ddd", cursor: "pointer", fontSize: 24, height: 42, width: 42 }}>
                  ›
                </button>
              </div>
            </div>

            <div style={{ display: "grid", gap: 28, gridTemplateColumns: "1.15fr 0.85fr" }}>
              <Link href={`/blog/${activeBlog.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                <article>
                  <CoverImage src={activeBlog.image} alt={activeBlog.title} sizes="60vw" containerStyle={{ aspectRatio: "16/9", backgroundColor: "#EAEAEA", marginBottom: 20 }} />
                  <p style={{ color: BRAND_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.12em", margin: "0 0 8px", textTransform: "uppercase" }}>
                    {activeBlog.tag}
                  </p>
                  <h3 style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.2, margin: "0 0 12px" }}>{activeBlog.title}</h3>
                  <p style={{ color: "#7F7F7F", fontSize: 15, lineHeight: 1.75, margin: 0 }}>{activeBlog.desc}</p>
                </article>
              </Link>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {blogPosts.map((post, index) => (
                  <button
                    key={post.slug}
                    type="button"
                    onClick={() => onBlogSelect(index)}
                    style={{
                      backgroundColor: index === activeBlogIndex ? "#EAEAEA" : "#FFFFFF",
                      border: `1px solid ${index === activeBlogIndex ? BRAND_COLOR : "#EAEAEA"}`,
                      cursor: "pointer",
                      padding: 18,
                      textAlign: "left",
                    }}
                  >
                    <p style={{ color: BRAND_COLOR, fontSize: 10, fontWeight: 900, letterSpacing: "0.1em", margin: "0 0 6px", textTransform: "uppercase" }}>
                      {post.tag}
                    </p>
                    <p style={{ color: "#080400", fontSize: 15, fontWeight: 900, lineHeight: 1.35, margin: 0 }}>{post.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <RecognitionCarousel /><SiteFooter />
    </div>
  );
};

// ─── MAIN PAGE ──────────────────────────────────────────────────────────────
type HomeClientProps = {
  products: HomeProduct[];
  blogPosts: HomeBlogPost[];
  heroBanners: HomeHeroBanner[];
};

export default function HomeClient({ products, blogPosts, heroBanners }: HomeClientProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dotIndex, setDotIndex] = useState(0);
  const [blogIndex, setBlogIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [desktopViewport, setDesktopViewport] = useState<boolean | null>(null);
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

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (reducedMotion || !pageVisible) return;
    timerRef.current = setInterval(() => {
      setDotIndex((prev) => (prev + 1) % heroBanners.length);
    }, 4000);
  }, [pageVisible, reducedMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 960px)");
    const updateViewport = () => setDesktopViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [resetTimer]);

  const handleDotClick = (i: number) => { goToSlide(i); resetTimer(); };
  const resetBlogTimer = useCallback(() => {
    if (blogTimerRef.current) clearInterval(blogTimerRef.current);
    if (reducedMotion || !pageVisible) return;
    blogTimerRef.current = setInterval(() => {
      setBlogIndex((prev) => (prev + 1) % blogPosts.length);
    }, 5000);
  }, [blogPosts.length, pageVisible, reducedMotion]);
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
  }, [resetBlogTimer]);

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
      {desktopViewport !== false && (
        <DesktopHome
          products={products}
          blogPosts={blogPosts}
          heroBanners={heroBanners}
          activeHeroIndex={dotIndex}
          activeBlogIndex={blogIndex}
          onHeroDotClick={handleDotClick}
          onBlogSelect={goToPost}
          onPreviousPost={goToPreviousPost}
          onNextPost={goToNextPost}
        />
      )}

      {/* Fix overflow: dùng width 100% thay vì 100vw để tránh scrollbar width gây overflow ngang */}
      {desktopViewport !== true && (
      <div
        className="mobile-home"
        style={{
          width: "100%",
          overflowX: "hidden",
          fontFamily: "var(--font-be-vietnam-pro), sans-serif",
          color: "#080400",
          backgroundColor: "#FFFFFF",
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
            <Link
              key={i}
              href={banner.href}
              style={{
                width: `${100 / heroBanners.length}%`,
                flexShrink: 0,
                display: "block",
                position: "relative",
              }}
            >
              <CoverImage src={banner.imageUrl} alt="Sản phẩm Celestetic nổi bật" sizes="100vw" eager={i === 0} containerStyle={{ height: "100%", width: "100%" }} imageStyle={{ objectFit: "contain" }} /> <HeroContent banner={banner} />
            </Link>
          ))}
        </div>

        {/* Header */}
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", zIndex: 10 }}>
          <Header menuOpen={menuOpen} onToggleMenu={toggleMenu} lineColor="#000" textColor="#000" showLogo={false} style={{ background: "transparent" }} />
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
                backgroundColor: i === dotIndex ? "#FFFFFF" : "rgba(255,255,255,0.5)",
                transition: "width 0.35s ease-out",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </section>

      {/* 4. Các Liệu Trình Chuyên Sâu */}
      <section style={{ padding: "0 3.5vw" }}>
        <SectionTitle>HỆ THỐNG SẢN PHẨM</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {productSystems.map((routine) => (
            <div key={routine.title}>
              <Link href={routine.href} style={{ color: "inherit", display: "block", textDecoration: "none", width: "100%" }}>
                <CoverImage src={routine.img} alt={routine.title} sizes="100vw" containerStyle={{ aspectRatio: "4/3", backgroundColor: routine.color, width: "100%" }} />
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
                    color: "#080400",
                    fontSize: 17,
                    fontWeight: 800,
                    lineHeight: 1.28,
                    margin: 0,
                  }}
                >
                  {routine.title}
                </h3>
                <p style={{ color: "#7F7F7F", fontSize: 13, lineHeight: 1.65, margin: "10px 0 0" }}>
                  {routine.description}
                </p>
                <div style={{ width: 40, height: 2, backgroundColor: BRAND_COLOR, marginTop: 12 }} />
                </div>
              </Link>
              <div style={{ marginTop: 12 }}>
                  <p
                    style={{
                      color: "#080400",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                      margin: "0 0 6px",
                      textTransform: "uppercase",
                    }}
                  >
                    Sản phẩm chủ lực
                  </p>
                  <p style={{ color: "#080400", fontSize: 13, lineHeight: 1.55, margin: 0 }}>
                    <ProductSystemProducts products={routine.products} />
                  </p>
                </div>
                <p style={{ color: "#7F7F7F", fontSize: 13, lineHeight: 1.65, margin: "10px 0 0" }}>
                  <strong style={{ color: "#080400" }}>Cơ chế hoạt động: </strong>
                  {routine.mechanism}
                </p>
              </div>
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
                    backgroundColor: "#EAEAEA",
                    display: "block",
                    flex: "0 0 auto",
                    height: "100%",
                    position: "relative",
                    width: `${100 / blogPosts.length}%`,
                  }}
                >
                  <CoverImage src={post.image} alt={post.title} sizes="100vw" containerStyle={{ height: "100%", width: "100%" }} />
                </Link>
              ))}
            </div>
          </div>

          <div style={{ padding: "20px 0" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: BRAND_COLOR, letterSpacing: 1 }}>
              {blogPosts[blogIndex].tag}
            </span>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: "8px 0" }}>{blogPosts[blogIndex].title}</h3>
            <p style={{ fontSize: 13, color: "#7F7F7F", lineHeight: 1.5, margin: "0 0 20px" }}>{blogPosts[blogIndex].desc}</p>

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
                  border: "1px solid #080400",
                  background: "none",
                  color: "#080400",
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
      <RecognitionCarousel /><SiteFooter />
      </div>
      )}
    </>
  );
}
