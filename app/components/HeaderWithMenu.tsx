"use client";

import { useState } from "react";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";

type HeaderWithMenuProps = {
  activeLabel?: string;
};

export default function HeaderWithMenu({ activeLabel }: HeaderWithMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <HamburgerDrawer open={menuOpen} onClose={() => setMenuOpen(false)} activeLabel={activeLabel} />
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen(true)}
        lineColor="#72383D"
        textColor="#72383D"
        style={{ backgroundColor: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 50 }}
      />
    </>
  );
}
