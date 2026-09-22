'use client';

import React from "react";
import Link from "next/link";
import HamburgerButton from "@/app/components/HamburgerButton";

type Props = {
  onToggleMenu: () => void;
  lineColor?: string;
  textColor?: string;
  right?: React.ReactNode;
  style?: React.CSSProperties;
  menuOpen?: boolean;
  showLogo?: boolean;
};

export default function Header({ onToggleMenu, lineColor = "#000", textColor = "#000", right = null, style = {}, menuOpen = false, showLogo = true }: Props) {
  return (
    <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: showLogo ? "space-between" : "flex-end", padding: "14px 16px", boxSizing: "border-box", ...style }}>
      {!showLogo && <span aria-hidden="true" style={{ flex: 1 }} />}
      <HamburgerButton onClick={onToggleMenu} lineColor={lineColor} expanded={menuOpen} />
      {showLogo && <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
        <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
          <span style={{ color: textColor, fontSize: 24, fontWeight: 900, letterSpacing: 0 }}>cel.estetic</span>
        </Link>
      </div>}
      {showLogo && <div style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>{right}</div>}
    </div>
  );
}