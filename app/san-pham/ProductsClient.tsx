"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import CoverImage from "@/app/components/CoverImage";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import SiteFooter from "@/app/components/SiteFooter";
import { PRODUCT_CATEGORIES, type ProductCategory, type ProductData } from "@/app/data/products";

const BRAND_COLOR = "#080400";
const SOFT_BG = "#EAEAEA";

const filters: { label: string; value: "all" | ProductCategory }[] = [
  { label: "Tất cả", value: "all" },
  { label: "Perfect", value: "Perfect" },
  { label: "Peel", value: "Peel" },
  { label: "Ampoule", value: "Ampoule" },
];

function parseCategoryParam(raw: string | null): "all" | ProductCategory {
  if (!raw) return "all";
  const normalized = raw.trim().toLowerCase();
  const matched = PRODUCT_CATEGORIES.find((cat) => cat.toLowerCase() === normalized);
  return matched ?? "all";
}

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
        <CoverImage
          src={product["img-link"]}
          alt={name}
          sizes="(min-width: 1100px) 260px, (min-width: 720px) 33vw, 50vw"
          imageStyle={{ objectFit: "contain" }}
          containerStyle={{ aspectRatio: "1/1", backgroundColor: "#FFFFFF", border: "1px solid #EAEAEA", borderRadius: 8, width: "100%" }}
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
            {product.category}
          </p>
          <h2
            style={{
              color: "#080400",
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
              color: "#7F7F7F",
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

export default function ProductsClient({ initialProducts }: { initialProducts: ProductData[] }) {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [activeFilter, setActiveFilter] = useState<"all" | ProductCategory>(() =>
    parseCategoryParam(searchParams.get("category")),
  );

  if (searchKey !== prevSearchKey) {
    setPrevSearchKey(searchKey);
    setQuery(searchParams.get("q") ?? "");
    setActiveFilter(parseCategoryParam(searchParams.get("category")));
  }

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return initialProducts.filter((product) => {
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
      const matchesFilter = activeFilter === "all" || product.category === activeFilter;

      return matchesQuery && matchesFilter;
    });
  }, [activeFilter, initialProducts, query]);

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        color: "#080400",
        fontFamily: "var(--font-be-vietnam-pro), sans-serif",
        minHeight: "100vh",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      <HamburgerDrawer open={menuOpen} onClose={() => setMenuOpen(false)} activeLabel="SẢN PHẨM" />
      <Header
        activeLabel="SẢN PHẨM"
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        lineColor={BRAND_COLOR}
        textColor={BRAND_COLOR}
        style={{ backgroundColor: "#FFFFFF", position: "sticky", top: 0, zIndex: 50 }}
      />

      <main>
        <section className="catalog-container" style={{ backgroundColor: SOFT_BG, padding: "28px 16px 24px" }}>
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
          <p style={{ color: "#7F7F7F", fontSize: 14, lineHeight: 1.7, margin: 0, maxWidth: 560 }}>
            Danh mục chăm sóc da chuyên sâu được phân phối độc quyền bởi GAIA Cosmeceuticals tại Việt Nam.
          </p>
        </section>

        <section className="catalog-container" style={{ padding: "18px 16px 12px" }}>
          <label
            htmlFor="product-search"
            style={{
              border: "1px solid #EAEAEA",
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
                color: "#080400",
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
                    backgroundColor: active ? BRAND_COLOR : "#FFFFFF",
                    border: `1px solid ${active ? BRAND_COLOR : "#EAEAEA"}`,
                    borderRadius: 8,
                    color: active ? "#FFFFFF" : "#080400",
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

        <section className="catalog-container" style={{ padding: "12px 16px 48px" }}>
          <div style={{ color: "#777", fontSize: 12, marginBottom: 14 }}>
            {visibleProducts.length} sản phẩm
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid"
              style={{
                display: "grid",
                gap: "22px 12px",
              }}
            >
              {visibleProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div style={{ backgroundColor: "#FFFFFF", borderRadius: 8, padding: "28px 18px", textAlign: "center" }}>
              <p style={{ color: "#080400", fontSize: 15, fontWeight: 800, margin: "0 0 8px" }}>
                Không tìm thấy sản phẩm
              </p>
              <p style={{ color: "#7F7F7F", fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                Thử từ khóa khác hoặc chọn lại bộ lọc.
              </p>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
