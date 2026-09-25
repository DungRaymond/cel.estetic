import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import CoverImage from "@/app/components/CoverImage";
import HeaderWithMenu from "@/app/components/HeaderWithMenu";
import SiteFooter from "@/app/components/SiteFooter";
import { getPublishedBlogPosts } from "@/lib/blog-posts";

const BRAND_COLOR = "#080400";

export default async function BlogPage() {
  const postsFromRepository = await getPublishedBlogPosts();
  const featured = postsFromRepository[0];
  const posts = postsFromRepository.slice(1);

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#080400", fontFamily: "var(--font-be-vietnam-pro), sans-serif", minHeight: "100vh" }}>
      <HeaderWithMenu activeLabel="KIẾN THỨC CHĂM DA" />

      <main>
        <section style={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #EAEAEA", padding: "54px 20px 34px" }}>
          <div style={{ margin: "0 auto", maxWidth: 1080 }}>
            {/* <BookOpen color={BRAND_COLOR} size={30} strokeWidth={2.2} /> */}
            <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.04, margin: "16px 0 14px" }}>
              Kiến thức chăm da
            </h1>
            <p style={{ color: "#7F7F7F", fontSize: 17, lineHeight: 1.8, margin: 0, maxWidth: 760 }}>
              Các hướng dẫn thực tế về phục hồi da, peel tại nhà, làm sáng, chống lão hóa và liệu trình chuyên sâu cho từng tình trạng da.
            </p>
          </div>
        </section>

        {featured && (
          <section style={{ padding: "32px 20px 22px" }}>
            <Link
              href={`/blog/${featured.slug}`}
              style={{ backgroundColor: "#FFFFFF", border: "1px solid #EAEAEA", borderRadius: 8, color: "inherit", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", margin: "0 auto", maxWidth: 1080, overflow: "hidden", textDecoration: "none" }}
            >
              <CoverImage src={featured.image} alt={featured.title} sizes="(min-width: 720px) 50vw, 100vw" eager containerStyle={{ minHeight: 280 }} />
              <div style={{ padding: "28px 24px" }}>
                <p style={{ color: BRAND_COLOR, fontSize: 12, fontWeight: 900, letterSpacing: "0.1em", marginBottom: 14, textTransform: "uppercase" }}>
                  Bài nổi bật
                </p>
                <h2 style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.1, margin: "0 0 16px" }}>{featured.title}</h2>
                <p style={{ color: "#7F7F7F", fontSize: 15, lineHeight: 1.75, margin: "0 0 24px" }}>{featured.desc}</p>
                <span style={{ alignItems: "center", color: BRAND_COLOR, display: "inline-flex", fontSize: 13, fontWeight: 900, gap: 8 }}>
                  Đọc bài viết <ArrowRight size={16} strokeWidth={2.4} />
                </span>
              </div>
            </Link>
          </section>
        )}

        <section style={{ padding: "12px 20px 62px" }}>
          <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", margin: "0 auto", maxWidth: 1080 }}>
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{ backgroundColor: "#FFFFFF", border: "1px solid #EAEAEA", borderRadius: 8, color: "inherit", display: "flex", flexDirection: "column", minHeight: 360, overflow: "hidden", textDecoration: "none" }}
              >
                <CoverImage src={post.image} alt={post.title} sizes="(min-width: 900px) 33vw, 100vw" containerStyle={{ minHeight: 160 }} />
                <div style={{ display: "flex", flex: 1, flexDirection: "column", padding: 18 }}>
                  <p style={{ color: BRAND_COLOR, fontSize: 11, fontWeight: 900, letterSpacing: "0.08em", marginBottom: 10, textTransform: "uppercase" }}>
                    {post.tag}
                  </p>
                  <h2 style={{ fontSize: 19, fontWeight: 900, lineHeight: 1.28, margin: "0 0 10px" }}>{post.title}</h2>
                  <p style={{ color: "#7F7F7F", fontSize: 14, lineHeight: 1.6, margin: "0 0 18px" }}>{post.desc}</p>
                  <span style={{ alignItems: "center", color: BRAND_COLOR, display: "inline-flex", fontSize: 13, fontWeight: 900, gap: 8, marginTop: "auto" }}>
                    Xem thêm <ArrowRight size={15} strokeWidth={2.4} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
