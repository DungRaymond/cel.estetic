"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Mail, Phone, Search, X } from "lucide-react";
import { COMPANY, MAIN_NAV } from "@/app/data/site";

const BRAND_COLOR = "#080400";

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

const defaultItems: MenuItem[] = [...MAIN_NAV];

export default function HamburgerDrawer({
  open,
  onClose,
  items = defaultItems,
  activeLabel,
  overlayZIndex = 100,
  drawerZIndex = 101,
}: HamburgerDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;

      const focusableElements = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements?.length) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, [onClose, open]);

  if (!open) return null;

  return (
    <>
      <div
        ref={drawerRef}
        aria-hidden="true"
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

      <div
        id="site-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Điều hướng chính"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "78vw",
          maxWidth: 320,
          height: "100%",
          backgroundColor: "#FFFFFF",
          zIndex: drawerZIndex,
          transform: "translateX(0)",
          padding: "24px 20px",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          boxShadow: "4px 0 24px rgba(0,0,0,0.12)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 14 }}>
            <a aria-label="Gọi GAIA Cosmeceuticals" href={`tel:${COMPANY.phone}`} style={{ color: BRAND_COLOR }}>
              <Phone size={19} />
            </a>
            <a aria-label="Gửi email cho GAIA Cosmeceuticals" href={`mailto:${COMPANY.email}`} style={{ color: BRAND_COLOR }}>
              <Mail size={19} />
            </a>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Đóng menu"
            onClick={onClose}
            style={{ background: "none", border: "none", fontSize: 24, padding: 0, cursor: "pointer", color: "#7F7F7F" }}
          >
            <X size={24} />
          </button>
        </div>

        <nav style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 24 }}>
          {items.map((item) => {
            const active = item.label === activeLabel;

            return (
              <Link key={`${item.href}-${item.label}`} href={item.href} onClick={onClose} style={{ textDecoration: "none", color: "inherit" }}>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: active ? 700 : 300,
                    color: active ? BRAND_COLOR : "#080400",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid #EAEAEA",
                    paddingBottom: 12,
                    cursor: "pointer",
                    fontFamily: "var(--font-be-vietnam-pro), sans-serif",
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
          <form action="/san-pham" method="get" style={{ position: "relative" }} onSubmit={onClose}>
            <input
              name="q"
              type="text"
              placeholder="TÌM KIẾM SẢN PHẨM..."
              aria-label="Tìm kiếm sản phẩm"
              style={{
                width: "100%",
                padding: "12px 40px 12px 0",
                border: "none",
                borderBottom: "1px solid #080400",
                fontSize: 12,
                outline: "none",
                borderRadius: 0,
                boxSizing: "border-box",
                fontFamily: "var(--font-be-vietnam-pro), sans-serif",
              }}
            />
            <button
              type="submit"
              aria-label="Tìm kiếm"
              style={{ background: "none", border: 0, color: BRAND_COLOR, cursor: "pointer", padding: 6, position: "absolute", right: 0, top: 6 }}
            >
              <Search size={19} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
