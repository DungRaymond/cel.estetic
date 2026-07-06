"use client";

import Link from "next/link";

const BRAND_COLOR = "#72383D";

type MenuItem = {
  label: string;
  href: string;
};

type HamburgerDrawerProps = {
  open: boolean;
  onClose: () => void;
  items?: MenuItem[];
  activeLabel?: string;
  overlayZIndex?: number;
  drawerZIndex?: number;
};

const defaultItems: MenuItem[] = [
  { label: "TRANG CHỦ", href: "/" },
  { label: "GIỚI THIỆU", href: "/gioi-thieu" },
  { label: "SẢN PHẨM", href: "/san-pham" },
  { label: "LIỆU TRÌNH", href: "/lieu-trinh" },
  { label: "KIẾN THỨC CHĂM DA", href: "/blog" },
  { label: "ĐẠI LÝ", href: "/gaia-cosmetics-vietnam" },
  { label: "LIÊN HỆ", href: "/lien-he" },
];

export default function HamburgerDrawer({
  open,
  onClose,
  items = defaultItems,
  activeLabel,
  overlayZIndex = 100,
  drawerZIndex = 101,
}: HamburgerDrawerProps) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.6)",
            zIndex: overlayZIndex,
          }}
        />
      )}

      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "78vw",
          maxWidth: 320,
          height: "100%",
          backgroundColor: "#fff",
          zIndex: drawerZIndex,
          transition: "transform 0.4s ease-in-out",
          transform: open ? "translateX(0)" : "translateX(-100%)",
          padding: "24px 20px",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          boxShadow: "4px 0 24px rgba(0,0,0,0.12)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 16 }}>
            <span style={{ fontSize: 18, color: BRAND_COLOR }}>f</span>
            <span style={{ fontSize: 18, color: BRAND_COLOR }}>▶</span>
          </div>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            style={{ background: "none", border: "none", fontSize: 24, padding: 0, cursor: "pointer", color: "#555" }}
          >
            ✕
          </button>
        </div>

        <nav style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 24 }}>
          {items.map((item) => {
            const active = item.label === activeLabel;

            return (
              <Link key={item.label} href={item.href} onClick={onClose} style={{ textDecoration: "none", color: "inherit" }}>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: active ? 700 : 300,
                    color: active ? BRAND_COLOR : "#1a1a1a",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid #f0f0f0",
                    paddingBottom: 12,
                    cursor: "pointer",
                    fontFamily: "var(--font-nunito), sans-serif",
                  }}
                >
                  {item.label}
                  {item.label === "KIẾN THỨC CHĂM DA" && <span>›</span>}
                </div>
              </Link>
            );
          })}
        </nav>

        <div style={{ marginTop: "auto" }}>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="TÌM KIẾM SẢN PHẨM..."
              style={{
                width: "100%",
                padding: "12px 40px 12px 0",
                border: "none",
                borderBottom: "1px solid #333",
                fontSize: 12,
                outline: "none",
                borderRadius: 0,
                boxSizing: "border-box",
                fontFamily: "var(--font-nunito), sans-serif",
              }}
            />
            <span style={{ position: "absolute", right: 0, top: 12 }}>🔍</span>
          </div>
        </div>
      </div>
    </>
  );
}
