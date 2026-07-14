"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import SiteFooter from "@/app/components/SiteFooter";
import { COMPANY } from "@/app/data/site";

const BRAND_COLOR = "#72383D";

const contactItems = [
  {
    icon: MapPin,
    label: "Địa chỉ",
    value: COMPANY.address,
  },
  {
    icon: Phone,
    label: "SĐT",
    value: COMPANY.phone,
    href: `tel:${COMPANY.phone}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
  },
];

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ backgroundColor: "#fbfaf8", color: "#1a1a1a", fontFamily: "var(--font-nunito), sans-serif", minHeight: "100vh" }}>
      <HamburgerDrawer open={menuOpen} onClose={() => setMenuOpen(false)} activeLabel="LIÊN HỆ" />
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen(true)}
        lineColor={BRAND_COLOR}
        textColor={BRAND_COLOR}
        style={{ backgroundColor: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 50 }}
      />

      <main>
        <section style={{ backgroundColor: "#fff", borderBottom: "1px solid #eee", padding: "58px 20px 44px" }}>
          <div style={{ margin: "0 auto", maxWidth: 980 }}>
            <p style={{ color: BRAND_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.12em", marginBottom: 14, textTransform: "uppercase" }}>
              GAIA Cosmeceuticals
            </p>
            <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.04, margin: "0 0 16px" }}>
              Liên hệ
            </h1>
            <p style={{ color: "#555", fontSize: 17, lineHeight: 1.8, margin: 0, maxWidth: 720 }}>
              Kết nối với GAIA Cosmeceuticals để được tư vấn sản phẩm Celestetic, liệu trình chăm da chuyên sâu hoặc thông tin hợp tác đại lý.
            </p>
          </div>
        </section>

        <section style={{ padding: "34px 20px 62px" }}>
          <div style={{ display: "grid", gap: 18, margin: "0 auto", maxWidth: 980 }}>
            <div style={{ backgroundColor: "#fff", border: "1px solid #eee", borderRadius: 8, padding: 24 }}>
              <ShieldCheck color={BRAND_COLOR} size={28} strokeWidth={2.2} />
              <h2 style={{ fontSize: 24, fontWeight: 900, margin: "14px 0 6px" }}>{COMPANY.legalName}</h2>
              <p style={{ color: "#555", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
                Đơn vị phân phối Celestetic chính hãng tại Việt Nam.
              </p>
            </div>

            <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <Icon color={BRAND_COLOR} size={24} strokeWidth={2.2} />
                    <p style={{ color: "#777", fontSize: 12, fontWeight: 900, letterSpacing: "0.08em", margin: "16px 0 8px", textTransform: "uppercase" }}>
                      {item.label}
                    </p>
                    <p style={{ color: "#222", fontSize: 16, fontWeight: 800, lineHeight: 1.55, margin: 0 }}>{item.value}</p>
                  </>
                );

                if (item.href) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      style={{ backgroundColor: "#fff", border: "1px solid #eee", borderRadius: 8, color: "inherit", minHeight: 176, padding: 22, textDecoration: "none" }}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <div key={item.label} style={{ backgroundColor: "#fff", border: "1px solid #eee", borderRadius: 8, minHeight: 176, padding: 22 }}>
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
