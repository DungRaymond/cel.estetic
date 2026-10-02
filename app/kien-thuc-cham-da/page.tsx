import HeaderWithMenu from "@/app/components/HeaderWithMenu";
import SiteFooter from "@/app/components/SiteFooter";
import TreatmentPostGrid from "@/app/components/TreatmentPostGrid";
import { getPublishedBlogPosts } from "@/lib/blog-posts";

export default async function SkinKnowledgePage() {
  const posts = (await getPublishedBlogPosts()).filter((post) => post.tag !== "LIỆU TRÌNH CHĂM DA");

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#080400", fontFamily: "var(--font-be-vietnam-pro), sans-serif", minHeight: "100vh" }}>
      <HeaderWithMenu activeLabel="KIẾN THỨC CHĂM DA" />
      <main>
        <section style={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #EAEAEA", padding: "58px 20px 44px" }}>
          <div style={{ margin: "0 auto", maxWidth: 1080 }}>
            <p style={{ color: "#080400", fontSize: 12, fontWeight: 900, letterSpacing: "0.12em", marginBottom: 14, textTransform: "uppercase" }}>
              Celestetic Skin Knowledge
            </p>
            <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.02, margin: "0 0 18px", maxWidth: 820 }}>
              Kiến thức chăm da
            </h1>
            <p style={{ color: "#7F7F7F", fontSize: 17, lineHeight: 1.8, margin: 0, maxWidth: 760 }}>
              Hướng dẫn chăm sóc da theo từng vấn đề, từ phục hồi, chống lão hóa đến tẩy tế bào chết.
            </p>
          </div>
        </section>
        <section style={{ padding: "34px 20px 62px" }}>
          <TreatmentPostGrid posts={posts} />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}