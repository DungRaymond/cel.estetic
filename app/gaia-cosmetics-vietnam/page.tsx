"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Handshake } from "lucide-react";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import SiteFooter from "@/app/components/SiteFooter";

const BRAND_COLOR = "#72383D";

const commitments = [
  "Phân phối sản phẩm Celestetic chính hãng cho thị trường Việt Nam.",
  "Đồng hành đào tạo, tư vấn liệu trình và kiến thức sản phẩm cho đối tác.",
  "Xây dựng chuẩn trải nghiệm chuyên nghiệp cho phòng khám, spa và đại lý.",
];

export default function GaiaCosmeticsVietnamPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ backgroundColor: "#fbfaf8", color: "#1a1a1a", fontFamily: "var(--font-nunito), sans-serif", minHeight: "100vh" }}>
      <HamburgerDrawer open={menuOpen} onClose={() => setMenuOpen(false)} activeLabel="ĐẠI LÝ" />
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen(true)}
        lineColor={BRAND_COLOR}
        textColor={BRAND_COLOR}
        style={{ backgroundColor: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 50 }}
      />

      <main>
        <section style={{ backgroundColor: "#fff", borderBottom: "1px solid #eee", padding: "58px 20px 44px" }}>
          <div style={{ margin: "0 auto", maxWidth: 1080 }}>
            <Building2 color={BRAND_COLOR} size={30} strokeWidth={2.2} />
            <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.04, margin: "16px 0 16px", maxWidth: 820 }}>
              GAIA Cosmeceuticals Vietnam
            </h1>
            <p style={{ color: "#555", fontSize: 17, lineHeight: 1.8, margin: 0, maxWidth: 760 }}>
              GAIA Cosmeceuticals Vietnam là đơn vị đồng hành cùng Celestetic tại Việt Nam, kết nối sản phẩm dược mỹ phẩm chuẩn Bỉ với hệ thống phòng khám, spa và đối tác phân phối chuyên nghiệp.
            </p>
          </div>
        </section>

        <section style={{ padding: "34px 20px 58px" }}>
          <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", margin: "0 auto", maxWidth: 1080 }}>
            <div style={{ backgroundColor: "#fff", border: "1px solid #eee", borderRadius: 8, padding: 24 }}>
              <BadgeCheck color={BRAND_COLOR} size={28} strokeWidth={2.2} />
              <h2 style={{ fontSize: 24, fontWeight: 900, margin: "16px 0 12px" }}>Vai trò phân phối</h2>
              <p style={{ color: "#555", fontSize: 15, lineHeight: 1.75, margin: 0 }}>
                GAIA tập trung bảo đảm nguồn hàng chính hãng, thông tin sản phẩm rõ ràng và định hướng sử dụng phù hợp với nhu cầu chăm sóc da chuyên sâu.
              </p>
            </div>
            <div style={{ backgroundColor: "#fff", border: "1px solid #eee", borderRadius: 8, padding: 24 }}>
              <Handshake color={BRAND_COLOR} size={28} strokeWidth={2.2} />
              <h2 style={{ fontSize: 24, fontWeight: 900, margin: "16px 0 12px" }}>Hợp tác đại lý</h2>
              <p style={{ color: "#555", fontSize: 15, lineHeight: 1.75, margin: 0 }}>
                Các đối tác quan tâm đến Celestetic có thể liên hệ GAIA để trao đổi về danh mục sản phẩm, định hướng liệu trình và chính sách phân phối.
              </p>
            </div>
          </div>
        </section>

        <section style={{ backgroundColor: "#fff", borderTop: "1px solid #eee", padding: "44px 20px 58px" }}>
          <div style={{ margin: "0 auto", maxWidth: 1080 }}>
            <h2 style={{ fontSize: 28, fontWeight: 900, margin: "0 0 22px" }}>Cam kết đồng hành</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {commitments.map((item) => (
                <p key={item} style={{ borderBottom: "1px solid #eee", color: "#333", fontSize: 16, lineHeight: 1.7, margin: 0, paddingBottom: 14 }}>
                  {item}
                </p>
              ))}
            </div>
            <Link
              href="/lien-he"
              style={{ alignItems: "center", backgroundColor: BRAND_COLOR, borderRadius: 4, color: "#fff", display: "inline-flex", fontSize: 14, fontWeight: 900, gap: 8, marginTop: 26, padding: "13px 18px", textDecoration: "none" }}
            >
              Liên hệ hợp tác <ArrowRight size={16} strokeWidth={2.4} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
