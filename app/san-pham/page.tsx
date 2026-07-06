"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import productsData from "@/app/data/danh-sach.json";

const BRAND_COLOR = "#72383D";
const SOFT_BG = "#F7F3EF";

type ProductData = {
  slug: string;
  "img-link": string;
  "product-name": string;
  subtitle?: string;
  volume?: string;
  description?: string;
  usage: string[];
};

const PRODUCTS = productsData as ProductData[];

const filters = [
  { label: "Tất cả", value: "all" },
  { label: "Perfect", value: "perfect" },
  { label: "Peel", value: "peel" },
  { label: "Ampoule", value: "ong" },
];

const getProductType = (name: string) => {
  const normalized = name.toLowerCase();

  if (normalized.includes("perfect")) return "Perfect";
  if (normalized.includes("peel")) return "Peel";
  if (normalized.includes("ống") || normalized.includes("ong")) return "Ampoule";

  return "Skincare";
};

const ProductCard = ({ product }: { product: ProductData }) => {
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
            backgroundColor: "#f6f6f6",
            backgroundImage: `url(${product["img-link"]})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            border: "1px solid #eee",
            borderRadius: 8,
            overflow: "hidden",
            width: "100%",
          }}
        />
        <div style={{ paddingTop: 10 }}>
          <p
            style={{
              color: BRAND_COLOR,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.08em",
              margin: "0 0 5px",
              textTransform: "uppercase",
            }}
          >
            {getProductType(name)}
          </p>
          <h2
            style={{
              color: "#1a1a1a",
              display: "-webkit-box",
              fontSize: 13,
              fontWeight: 700,
              lineHeight: 1.35,
              margin: "0 0 6px",
              minHeight: 36,
              overflow: "hidden",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
            }}
          >
            {name}
          </h2>
          <p
            style={{
              color: "#666",
              display: "-webkit-box",
              fontSize: 12,
              lineHeight: 1.5,
              margin: 0,
              minHeight: 36,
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

export default function ProductsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const name = product["product-name"].toLowerCase();
      const subtitle = product.subtitle?.toLowerCase() ?? "";
      const description = product.description?.toLowerCase() ?? "";
      const usage = product.usage.join(" ").toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 ||
        name.includes(normalizedQuery) ||
        subtitle.includes(normalizedQuery) ||
        description.includes(normalizedQuery) ||
        usage.includes(normalizedQuery);
      const matchesFilter =
        activeFilter === "all" ||
        name.includes(activeFilter) ||
        (activeFilter === "ong" && name.includes("ống"));

      return matchesQuery && matchesFilter;
    });
  }, [activeFilter, query]);

  return (
    <div
      style={{
        backgroundColor: "#fff",
        color: "#1a1a1a",
        fontFamily: "var(--font-nunito), sans-serif",
        minHeight: "100vh",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      <HamburgerDrawer open={menuOpen} onClose={() => setMenuOpen(false)} activeLabel="SẢN PHẨM" />
      <Header
        onToggleMenu={() => setMenuOpen((open) => !open)}
        lineColor={BRAND_COLOR}
        textColor={BRAND_COLOR}
        style={{ backgroundColor: "#fff", position: "sticky", top: 0, zIndex: 50 }}
      />

      <main>
        <section style={{ backgroundColor: SOFT_BG, padding: "28px 16px 24px" }}>
          <p
            style={{
              color: BRAND_COLOR,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.12em",
              margin: "0 0 8px",
              textTransform: "uppercase",
            }}
          >
            GAIA COSMECEUTICALS
          </p>
          <h1 style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.1, margin: "0 0 12px" }}>
            Sản phẩm
          </h1>
          <p style={{ color: "#555", fontSize: 14, lineHeight: 1.7, margin: 0, maxWidth: 560 }}>
            Danh mục chăm sóc da chuyên sâu được phân phối độc quyền bởi GAIA Cosmeceuticals tại Việt Nam.
          </p>
        </section>

        <section style={{ padding: "18px 16px 12px" }}>
          <label
            htmlFor="product-search"
            style={{
              border: "1px solid #e5e0dc",
              borderRadius: 8,
              display: "flex",
              gap: 10,
              height: 46,
              padding: "0 14px",
              alignItems: "center",
            }}
          >
            <span style={{ color: BRAND_COLOR, fontSize: 16 }}>⌕</span>
            <input
              id="product-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm sản phẩm"
              style={{
                border: "none",
                color: "#1a1a1a",
                flex: 1,
                font: "inherit",
                fontSize: 14,
                minWidth: 0,
                outline: "none",
              }}
            />
          </label>

          <div
            style={{
              display: "flex",
              gap: 8,
              marginTop: 14,
              overflowX: "auto",
              paddingBottom: 2,
            }}
          >
            {filters.map((filter) => {
              const active = filter.value === activeFilter;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  style={{
                    backgroundColor: active ? BRAND_COLOR : "#fff",
                    border: `1px solid ${active ? BRAND_COLOR : "#e5e0dc"}`,
                    borderRadius: 8,
                    color: active ? "#fff" : "#333",
                    cursor: "pointer",
                    flex: "0 0 auto",
                    fontSize: 12,
                    fontWeight: 700,
                    height: 34,
                    padding: "0 14px",
                  }}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </section>

        <section style={{ padding: "12px 16px 48px" }}>
          <div style={{ color: "#777", fontSize: 12, marginBottom: 14 }}>
            {visibleProducts.length} sản phẩm
          </div>

          {visibleProducts.length > 0 ? (
            <div
              style={{
                display: "grid",
                gap: "22px 12px",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              }}
            >
              {visibleProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div style={{ backgroundColor: "#fafafa", borderRadius: 8, padding: "28px 18px", textAlign: "center" }}>
              <p style={{ color: "#1a1a1a", fontSize: 15, fontWeight: 800, margin: "0 0 8px" }}>
                Không tìm thấy sản phẩm
              </p>
              <p style={{ color: "#666", fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                Thử từ khóa khác hoặc chọn lại bộ lọc.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
