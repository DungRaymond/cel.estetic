'use client';

import React from "react";
import Link from "next/link";
import HamburgerButton from "@/app/components/HamburgerButton";
import { MAIN_NAV } from "@/app/data/site";

type Props = {
  onToggleMenu: () => void;
  activeLabel?: string;
  lineColor?: string;
  textColor?: string;
  right?: React.ReactNode;
  style?: React.CSSProperties;
  menuOpen?: boolean;
  showLogo?: boolean;
};

export default function Header({ onToggleMenu, activeLabel, lineColor = "#000", textColor = "#000", right = null, style = {}, menuOpen = false, showLogo = true }: Props) {
  return (
    <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: showLogo ? "space-between" : "flex-end", padding: "14px 16px", boxSizing: "border-box", ...style }}>
      {!showLogo && <span aria-hidden="true" style={{ flex: 1 }} />}
      <div className="site-header-hamburger">
        <HamburgerButton onClick={onToggleMenu} lineColor={lineColor} expanded={menuOpen} />
      </div>
      {showLogo && (
        <div className="site-header-logo" style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <span style={{ color: textColor, fontSize: 24, fontWeight: 900, letterSpacing: 0 }}>cel.estetic</span>
          </Link>
        </div>
      )}
      <nav className="site-header-desktop-nav" aria-label="Điều hướng chính">
        {MAIN_NAV.map((item) => {
          const active = item.label === activeLabel;
          return (
            <Link
              key={`${item.href}-${item.label}`}
              href={item.href}
              style={{
                color: textColor,
                fontSize: 12,
                fontWeight: active ? 900 : 700,
                letterSpacing: "0.04em",
                opacity: active ? 1 : 0.72,
                textDecoration: active ? "underline" : "none",
                textUnderlineOffset: 6,
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      {showLogo && <div style={{ minWidth: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>{right}</div>}
    </div>
  );
}