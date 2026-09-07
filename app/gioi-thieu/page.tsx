import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeaderWithMenu from "@/app/components/HeaderWithMenu";
import SiteFooter from "@/app/components/SiteFooter";

const values = [
  ["01", "Minh bạch toàn diện", "Celestetic là thương hiệu duy nhất trên thế giới minh bạch hoàn toàn về thành phần hoạt tính được sử dụng và nồng độ của chúng trong từng liệu trình."],
  ["02", "Xuất sắc khoa học", "Kết hợp những thành phần hoạt tính hiệu quả nhất ở nồng độ tối ưu, mang đến giải pháp thẩm mỹ da liễu với kết quả rõ ràng, lâu dài và tức thì."],
  ["03", "Chăm sóc toàn diện", "Phát triển liệu trình không xâm lấn, thiết kế riêng với từng loại da, nhu cầu và mức ngân sách."],
];
const label = { color: "#9B704D", fontSize: 11, fontWeight: 800, letterSpacing: ".2em", margin: "0 0 20px", textTransform: "uppercase" as const };
const heading = { fontSize: "clamp(34px, 5vw, 64px)", fontWeight: 700, letterSpacing: "-.06em", lineHeight: .96, margin: 0 };

export default function AboutPage() {
  return <div style={{ background: "#FFFFFF", color: "#080400", minHeight: "100vh" }}>
    <header style={{ background: "#080400", padding: "13px 20px" }}><HeaderWithMenu activeLabel="GIỚI THIỆU" lineColor="#FFFFFF" textColor="#FFFFFF" style={{ padding: 0 }} /></header>
    <main>
      <section style={{ borderBottom: "1px solid #EAEAEA", padding: "clamp(58px, 10vw, 132px) 20px 90px" }}><div style={{ margin: "0 auto", maxWidth: 1180 }}>
        <p style={label}>CELESTETIC · FROM SCIENCE TO RESULTS</p><h1 style={{ ...heading, fontSize: "clamp(44px, 8vw, 104px)", maxWidth: 900 }}>Nguồn gốc <span style={{ color: "#9B704D" }}>&amp; Tinh Túy</span></h1>
        <div style={{ borderTop: "1px solid #BFBFBF", display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", marginTop: 72, paddingTop: 22 }}><p style={{ color: "#7F7F7F", fontSize: 11, fontWeight: 800, letterSpacing: ".16em", margin: 0, textTransform: "uppercase" }}>01 — Origin</p><div style={{ color: "#333", fontSize: 18, lineHeight: 1.8, maxWidth: 720 }}><p style={{ margin: "0 0 22px" }}>Được thành lập tại Bỉ năm 2013, cel.estetic bắt đầu từ một niềm tin rõ ràng: khoa học luôn có thể tiến xa hơn trong việc giải quyết các vấn đề của làn da. Mỗi công thức được phát triển theo một phương pháp nghiêm ngặt; mỗi kết quả cần dựa trên dữ liệu có thể kiểm chứng.</p><p style={{ margin: 0 }}>Ngày nay, cel.estetic hiện diện tại hơn 30 quốc gia, kết nối nghiên cứu, công nghệ và thẩm mỹ trong một hệ thống giải pháp dành cho người dùng tại nhà và các chuyên gia chăm sóc da.</p></div></div>
      </div></section>
      <section style={{ background: "#080400", color: "#FFFFFF", padding: "clamp(58px,9vw,112px) 20px" }}><div style={{ margin: "0 auto", maxWidth: 1180 }}>
        <div style={{ display: "grid", gap: 52, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}><div><p style={label}>Tầm nhìn &amp; sứ mệnh</p><h2 style={{ ...heading, color: "#FFFFFF" }}>Một chuẩn mực<br />được xây dựng.</h2></div><div style={{ display: "grid", gap: 34 }}><div style={{ borderTop: "1px solid rgba(255,255,255,.3)", paddingTop: 18 }}><p style={label}>Tầm nhìn</p><p style={{ fontSize: 21, lineHeight: 1.5, margin: 0 }}>Chúng tôi hướng đến trở thành chuẩn mực toàn cầu về những giải pháp thẩm mỹ hiệu quả tối ưu.</p></div><div style={{ borderTop: "1px solid rgba(255,255,255,.3)", paddingTop: 18 }}><p style={label}>Sứ mệnh</p><p style={{ color: "#D8D4D0", fontSize: 16, lineHeight: 1.75, margin: 0 }}>Thiết kế và phát triển những giải pháp thẩm mỹ tiên tiến với kết quả được chứng minh bằng khoa học, giúp mỗi khách hàng cảm thấy tự tin và thoải mái hơn với làn da của mình.</p></div></div></div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.25)", marginTop: 88, paddingTop: 26 }}><p style={label}>Giá trị cốt lõi</p><div style={{ display: "grid", gap: 28, gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>{values.map(([number, title, body]) => <article key={number} style={{ borderRight: "1px solid rgba(255,255,255,.18)", paddingRight: 24 }}><p style={{ color: "#9B704D", fontSize: 12, letterSpacing: ".14em", margin: "0 0 34px" }}>{number}</p><h3 style={{ fontSize: 18, margin: "0 0 12px" }}>{title}</h3><p style={{ color: "#A7A3A0", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{body}</p></article>)}</div></div>
      </div></section>
      <section style={{ padding: "clamp(62px,10vw,126px) 20px" }}><div style={{ display: "grid", gap: 44, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", margin: "0 auto", maxWidth: 1180 }}><div><p style={label}>The name</p><h2 style={heading}>Điểm kết nối<br />giữa khoa học<br />và thẩm mỹ.</h2></div><div style={{ alignSelf: "end", borderTop: "1px solid #BFBFBF", paddingTop: 22 }}><p style={{ color: "#333", fontSize: 18, lineHeight: 1.8, margin: 0 }}>“cel” gợi nhắc đến tế bào và nền tảng khoa học. “estetic” đại diện cho thẩm mỹ và vẻ đẹp. Dấu chấm ở giữa không chỉ là lựa chọn đồ họa; đó là tâm điểm liên kết hai lĩnh vực chuyên môn trong cùng một logic chính xác, cân bằng và có phương pháp.</p></div></div></section>
      <section style={{ background: "#EAEAEA", padding: "42px 20px" }}><div style={{ alignItems: "center", display: "flex", flexWrap: "wrap", gap: 18, justifyContent: "space-between", margin: "0 auto", maxWidth: 1180 }}><p style={{ fontSize: 18, margin: 0 }}>Khám phá hệ sinh thái cel.estetic.</p><Link href="/san-pham" style={{ alignItems: "center", color: "#080400", display: "inline-flex", fontSize: 12, fontWeight: 800, gap: 8, letterSpacing: ".12em", textDecoration: "none", textTransform: "uppercase" }}>KHÁM PHÁ SẢN PHẨM <ArrowUpRight size={16} /></Link></div></section>
    </main><SiteFooter />
  </div>;
}