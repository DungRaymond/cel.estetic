import Link from "next/link";
import { ArrowUpRight, Award, FlaskConical, Leaf, ShieldCheck } from "lucide-react";
import HeaderWithMenu from "@/app/components/HeaderWithMenu";
import SiteFooter from "@/app/components/SiteFooter";

const BLACK = "#080400";
const BROWN = "#9B704D";
const SILVER = "#BFBFBF";
const LIGHT = "#EAEAEA";

const criteria = [
  { icon: ShieldCheck, number: "01", title: "Hiệu quả có cơ sở", text: "Hiệu quả được kiểm chứng qua tiêu chuẩn nghiên cứu và trải nghiệm thực tế trên nhiều nền da." },
  { icon: Award, number: "02", title: "Chuẩn mực quốc tế", text: "Sản phẩm đạt chứng nhận từ các tổ chức uy tín, với quy trình kiểm soát chất lượng nghiêm ngặt." },
  { icon: FlaskConical, number: "03", title: "Khoa học tiên tiến", text: "Công nghệ dược mỹ phẩm hiện đại được chọn lọc để tạo ra giải pháp điều trị có định hướng." },
  { icon: Leaf, number: "04", title: "Lành tính và phù hợp", text: "Cân bằng giữa hiệu quả và sự an toàn, phù hợp với đặc điểm làn da người Việt." },
];

export default function AboutPage() {
  return (
    <div style={{ background: "#fff", color: BLACK, minHeight: "100vh", overflowX: "hidden" }}>
      <header style={{ background: BLACK, padding: "13px 20px" }}>
        <HeaderWithMenu activeLabel="GIỚI THIỆU" lineColor="#fff" textColor="#fff" overlayZIndex={40} drawerZIndex={50} style={{ padding: 0 }} />
      </header>

      <main>
        <section style={{ background: "#fff", borderBottom: "1px solid #e5e5e5", padding: "clamp(44px, 8vw, 108px) 20px 76px" }}>
          <div style={{ margin: "0 auto", maxWidth: 1180 }}>
            <div style={{ alignItems: "flex-start", display: "grid", gap: 44, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
              <div>
                <p style={{ color: BROWN, fontSize: 11, fontWeight: 800, letterSpacing: ".22em", margin: "0 0 25px", textTransform: "uppercase" }}>GAIA Cosmeceuticals · Vietnam</p>
                <h1 style={{ fontFamily: "var(--font-be-vietnam-pro), sans-serif", fontSize: "clamp(48px, 9vw, 116px)", fontWeight: 800, letterSpacing: "-.075em", lineHeight: .86, margin: 0, maxWidth: 760 }}>
                  Đẹp hơn<br /><span style={{ color: BROWN }}>từ nền da.</span>
                </h1>
              </div>
              <div style={{ borderLeft: "1px solid #d4d4d4", marginTop: 8, paddingLeft: 25 }}>
                <p style={{ color: "#777", fontSize: 11, fontWeight: 800, letterSpacing: ".18em", lineHeight: 1.5, margin: "0 0 35px", textTransform: "uppercase" }}>Sứ mệnh<br />& tầm nhìn</p>
                <p style={{ color: "#4d4d4d", fontSize: 15, lineHeight: 1.75, margin: 0 }}>Dược mỹ phẩm có định hướng. Khoa học, minh bạch và được thiết kế cho làn da Việt.</p>
              </div>
            </div>
            <div style={{ alignItems: "flex-end", borderTop: "1px solid #d8d8d8", display: "flex", gap: 20, justifyContent: "space-between", marginTop: 72, paddingTop: 16 }}>
              <span style={{ color: "#777", fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase" }}>01 — About Gaia</span>
              <span style={{ color: SILVER, fontSize: 11, letterSpacing: ".12em" }}>CEL ESTETIC VIETNAM</span>
            </div>
          </div>
        </section>

        <section style={{ background: BLACK, color: "#fff", padding: "clamp(52px, 8vw, 105px) 20px" }}>
          <div style={{ margin: "0 auto", maxWidth: 1180 }}>
            <div style={{ display: "grid", gap: "55px 90px", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
              <div>
                <p style={{ color: BROWN, fontSize: 11, fontWeight: 800, letterSpacing: ".2em", margin: "0 0 22px", textTransform: "uppercase" }}>The point of difference</p>
                <h2 style={{ fontSize: "clamp(32px, 4vw, 54px)", fontWeight: 500, letterSpacing: "-.05em", lineHeight: 1.02, margin: 0 }}>Một tiêu chuẩn<br />được chọn lọc.</h2>
              </div>
              <div>
                <p style={{ color: "#fff", fontSize: "clamp(19px, 2.3vw, 28px)", fontWeight: 400, letterSpacing: "-.025em", lineHeight: 1.35, margin: 0, maxWidth: 720 }}>Mang trong mình sứ mệnh nâng tầm vẻ đẹp và sức khỏe làn da Việt, Gaia hướng tới việc trở thành thương hiệu dược mỹ phẩm dẫn đầu về chất lượng và sự tin cậy.</p>
                <p style={{ color: "#a7a3a0", fontSize: 14, lineHeight: 1.85, margin: "26px 0 0", maxWidth: 630 }}>Từ những công thức được nghiên cứu kỹ lưỡng đến trải nghiệm chăm sóc được cá nhân hóa, mỗi lựa chọn đều bắt đầu từ một câu hỏi đơn giản: điều gì thực sự tốt cho làn da?</p>
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,.22)", display: "grid", gap: 0, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", marginTop: 86 }}>
              {criteria.map(({ icon: Icon, number, title, text }) => (
                <article key={number} style={{ borderRight: "1px solid rgba(255,255,255,.16)", minHeight: 230, padding: "24px 22px 20px 0" }}>
                  <div style={{ alignItems: "center", color: BROWN, display: "flex", justifyContent: "space-between", marginBottom: 44 }}>
                    <span style={{ fontSize: 11, letterSpacing: ".14em" }}>{number}</span>
                    <Icon size={20} strokeWidth={1.25} />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.25, margin: "0 0 12px" }}>{title}</h3>
                  <p style={{ color: "#9b9793", fontSize: 13, lineHeight: 1.65, margin: 0, maxWidth: 220 }}>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "clamp(58px, 9vw, 110px) 20px" }}>
          <div style={{ alignItems: "start", display: "grid", gap: "50px 100px", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", margin: "0 auto", maxWidth: 1180 }}>
            <div>
              <p style={{ color: BROWN, fontSize: 11, fontWeight: 800, letterSpacing: ".2em", margin: "0 0 18px", textTransform: "uppercase" }}>Our brands</p>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 700, letterSpacing: "-.065em", lineHeight: .95, margin: 0 }}>Khoa học<br />cho làn da.</h2>
            </div>
            <div>
              <div style={{ borderBottom: "1px solid #d4d4d4", paddingBottom: 25 }}>
                <p style={{ color: BROWN, fontSize: 12, fontWeight: 800, letterSpacing: ".18em", margin: "0 0 12px", textTransform: "uppercase" }}>Celestetic · Belgium</p>
                <p style={{ color: "#4d4d4d", fontSize: 17, lineHeight: 1.75, margin: 0, maxWidth: 670 }}>Dược mỹ phẩm cao cấp đến từ Bỉ, kết hợp hoạt chất tiên tiến với các liệu trình chăm sóc da chuyên sâu, cá nhân hóa theo từng tình trạng da.</p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 25 }}>
                {["Phục hồi", "Làm sáng", "Chống lão hóa", "Điều trị mụn"].map((item) => <span key={item} style={{ border: "1px solid #bfbfbf", borderRadius: 999, color: "#555", fontSize: 12, padding: "10px 15px" }}>{item}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section style={{ background: "#EAEAEA", padding: "48px 20px" }}>
          <div style={{ alignItems: "center", display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "space-between", margin: "0 auto", maxWidth: 1180 }}>
            <p style={{ color: BLACK, fontSize: 18, fontWeight: 500, letterSpacing: "-.02em", margin: 0 }}>Bắt đầu từ một nền da khỏe.</p>
            <Link href="/san-pham" style={{ alignItems: "center", color: BLACK, display: "inline-flex", fontSize: 12, fontWeight: 800, gap: 8, letterSpacing: ".12em", textDecoration: "none", textTransform: "uppercase" }}>Khám phá sản phẩm <ArrowUpRight size={16} /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
