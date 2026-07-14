"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import CoverImage from "@/app/components/CoverImage";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";
import SiteFooter from "@/app/components/SiteFooter";
import { blogPosts } from "@/app/data/blog-posts";

const BRAND_COLOR = "#72383D";
const treatmentPosts = blogPosts.filter((post) => post.slug.startsWith("lieu-trinh-"));

const principles = [
  "Đánh giá nền da trước khi chọn cường độ peel hoặc hoạt chất.",
  "Kết hợp chăm sóc tại cơ sở với routine phục hồi tại nhà.",
  "Ưu tiên chống nắng, dưỡng ẩm và theo dõi phản ứng da sau liệu trình.",
];

export default function TreatmentsPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ backgroundColor: "#fbfaf8", color: "#1a1a1a", fontFamily: "var(--font-nunito), sans-serif", minHeight: "100vh" }}>
      <HamburgerDrawer open={menuOpen} onClose={() => setMenuOpen(false)} activeLabel="LIỆU TRÌNH" />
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
            <p style={{ color: BRAND_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.12em", marginBottom: 14, textTransform: "uppercase" }}>
              Celestetic Treatment
            </p>
            <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.02, margin: "0 0 18px", maxWidth: 820 }}>
              Liệu trình chăm da chuyên sâu theo từng tình trạng da
            </h1>
            <p style={{ color: "#555", fontSize: 17, lineHeight: 1.8, margin: 0, maxWidth: 760 }}>
              Các phác đồ Celestetic tập trung vào nền da thật: sắc tố, lão hóa, dầu mụn và phục hồi hàng rào bảo vệ da, được cá nhân hóa theo mức đáp ứng của từng khách hàng.
            </p>
          </div>
        </section>

        <section style={{ padding: "34px 20px 62px" }}>
          <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", margin: "0 auto", maxWidth: 1080 }}>
            {treatmentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{ backgroundColor: "#fff", border: "1px solid #eee", borderRadius: 8, color: "inherit", display: "flex", flexDirection: "column", minHeight: 410, overflow: "hidden", textDecoration: "none" }}
              >
                <CoverImage src={post.image} alt={post.title} sizes="(min-width: 900px) 33vw, 100vw" containerStyle={{ minHeight: 190 }} />
                <div style={{ display: "flex", flex: 1, flexDirection: "column", padding: 20 }}>
                  <p style={{ color: BRAND_COLOR, fontSize: 11, fontWeight: 900, letterSpacing: "0.08em", marginBottom: 12, textTransform: "uppercase" }}>
                    {post.readTime}
                  </p>
                  <h2 style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.25, margin: "0 0 12px" }}>{post.title}</h2>
                  <p style={{ color: "#555", fontSize: 14, lineHeight: 1.65, margin: "0 0 20px" }}>{post.desc}</p>
                  <span style={{ alignItems: "center", color: BRAND_COLOR, display: "inline-flex", fontSize: 13, fontWeight: 900, gap: 8, marginTop: "auto" }}>
                    Xem chi tiết <ArrowRight size={16} strokeWidth={2.4} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section style={{ backgroundColor: "#fff", borderTop: "1px solid #eee", padding: "44px 20px 58px" }}>
          <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", margin: "0 auto", maxWidth: 1080 }}>
            <div>
              <Sparkles color={BRAND_COLOR} size={28} strokeWidth={2.2} />
              <h2 style={{ fontSize: 26, fontWeight: 900, margin: "14px 0 10px" }}>Nguyên tắc triển khai</h2>
              <p style={{ color: "#555", fontSize: 15, lineHeight: 1.75, margin: 0 }}>
                Một liệu trình tốt không chỉ là tác động mạnh, mà là kiểm soát phản ứng da đủ tinh tế để da cải thiện bền hơn sau mỗi chu kỳ chăm sóc.
              </p>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {principles.map((item) => (
                <div key={item} style={{ alignItems: "flex-start", display: "flex", gap: 12 }}>
                  <CheckCircle2 color={BRAND_COLOR} size={20} style={{ flex: "0 0 auto", marginTop: 2 }} />
                  <p style={{ color: "#333", fontSize: 15, lineHeight: 1.7, margin: 0 }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
