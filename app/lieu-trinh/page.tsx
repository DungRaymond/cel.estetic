import { CheckCircle2 } from "lucide-react";
import HeaderWithMenu from "@/app/components/HeaderWithMenu";
import SiteFooter from "@/app/components/SiteFooter";
import TreatmentPostGrid from "@/app/components/TreatmentPostGrid";
import { getPublishedBlogPosts } from "@/lib/blog-posts";

const BRAND_COLOR = "#080400";
const principles = [
  "Đánh giá nền da trước khi chọn cường độ peel hoặc hoạt chất.",
  "Kết hợp chăm sóc tại cơ sở với routine phục hồi tại nhà.",
  "Ưu tiên chống nắng, dưỡng ẩm và theo dõi phản ứng da sau liệu trình.",
];

export default async function TreatmentsPage() {
  const treatmentPosts = await getPublishedBlogPosts();

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#080400", fontFamily: "var(--font-be-vietnam-pro), sans-serif", minHeight: "100vh" }}>
      <HeaderWithMenu activeLabel="LIỆU TRÌNH" />

      <main>
        <section style={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #EAEAEA", padding: "58px 20px 44px" }}>
          <div style={{ margin: "0 auto", maxWidth: 1080 }}>
            <p style={{ color: BRAND_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.12em", marginBottom: 14, textTransform: "uppercase" }}>
              Celestetic Treatment
            </p>
            <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.02, margin: "0 0 18px", maxWidth: 820 }}>
              Liệu trình chăm da chuyên sâu theo từng tình trạng da
            </h1>
            <p style={{ color: "#7F7F7F", fontSize: 17, lineHeight: 1.8, margin: 0, maxWidth: 760 }}>
              Các phác đồ Celestetic tập trung vào nền da thật: sắc tố, lão hóa, dầu mụn và phục hồi hàng rào bảo vệ da, được cá nhân hóa theo mức đáp ứng của từng khách hàng.
            </p>
          </div>
        </section>

        <section style={{ padding: "34px 20px 62px" }}>
          <TreatmentPostGrid posts={treatmentPosts} />
        </section>

        <section style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid #EAEAEA", padding: "44px 20px 58px" }}>
          <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", margin: "0 auto", maxWidth: 1080 }}>
            <div>
              <h2 style={{ fontSize: 26, fontWeight: 900, margin: "14px 0 10px" }}>Nguyên tắc triển khai</h2>
              <p style={{ color: "#7F7F7F", fontSize: 15, lineHeight: 1.75, margin: 0 }}>
                Một liệu trình tốt không chỉ là tác động mạnh, mà là kiểm soát phản ứng da đủ tinh tế để da cải thiện bền hơn sau mỗi chu kỳ chăm sóc.
              </p>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {principles.map((item) => (
                <div key={item} style={{ alignItems: "flex-start", display: "flex", gap: 12 }}>
                  <CheckCircle2 color={BRAND_COLOR} size={20} style={{ flex: "0 0 auto", marginTop: 2 }} />
                  <p style={{ color: "#080400", fontSize: 15, lineHeight: 1.7, margin: 0 }}>{item}</p>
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
