"use client";

import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";

type HeaderWithMenuProps = {
  activeLabel?: string;
  lineColor?: string;
  textColor?: string;
  right?: ReactNode;
  style?: CSSProperties;
  overlayZIndex?: number;
  drawerZIndex?: number;
};

export default function HeaderWithMenu({
  activeLabel,
  lineColor = "#080400",
  textColor = "#080400",
  right,
  style = { backgroundColor: "#FFFFFF", borderBottom: "1px solid #EAEAEA", position: "sticky", top: 0, zIndex: 50 },
  overlayZIndex,
  drawerZIndex,
}: HeaderWithMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <HamburgerDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeLabel={activeLabel}
        overlayZIndex={overlayZIndex}
        drawerZIndex={drawerZIndex}
      />
      <Header
        activeLabel={activeLabel}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen(true)}
        lineColor={lineColor}
        textColor={textColor}
        right={right}
        style={style}
      />
    </>
  );
}
