import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CoverImage from "@/app/components/CoverImage";
import SiteFooter from "@/app/components/SiteFooter";
import { getPublishedBlogPosts, getPublishedBlogPostBySlug } from "@/lib/blog-posts";
import { SITE_URL } from "@/app/data/site";

const BRAND_COLOR = "#080400";
type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPublishedBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Bài viết không tồn tại",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: post.title,
    description: post.desc,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Celestetic Vietnam`,
      description: post.desc,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Celestetic Vietnam`,
      description: post.desc,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);

  if (!post) notFound();

  return (
    <main
      style={{
        backgroundColor: "#FFFFFF",
        color: "#080400",
        fontFamily: "var(--font-be-vietnam-pro), sans-serif",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          alignItems: "center",
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #EAEAEA",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "space-between",
          padding: "14px 16px",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <Link href="/" style={{ color: BRAND_COLOR, fontSize: 13, fontWeight: 800, textDecoration: "none" }}>
          ← Trang chủ
        </Link>
        <Link href="/san-pham" style={{ color: "#7F7F7F", fontSize: 13, fontWeight: 700, textDecoration: "none" }}>
          Sản phẩm
        </Link>
      </header>

      <section style={{ background: post.gradient, minHeight: 360, position: "relative" }}>
        <CoverImage src={post.image} alt={post.title} sizes="100vw" eager containerStyle={{ inset: 0, position: "absolute" }} />
        <div
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.58) 100%)",
            inset: 0,
            position: "absolute",
          }}
        />
        <div
          style={{
            bottom: 0,
            boxSizing: "border-box",
            color: "#FFFFFF",
            left: 0,
            padding: "28px 18px",
            position: "absolute",
            width: "100%",
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: "0.12em",
              margin: "0 0 8px",
              textTransform: "uppercase",
            }}
          >
            {post.tag}
          </p>
          <h1 style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.12, margin: "0 0 10px" }}>
            {post.title}
          </h1>
          <p style={{ fontSize: 12, margin: 0, opacity: 0.86 }}>{post.readTime}</p>
        </div>
      </section>

      <article style={{ boxSizing: "border-box", margin: "0 auto", maxWidth: 760, padding: "28px 18px 56px" }}>
        <p style={{ color: "#444", fontSize: 16, lineHeight: 1.75, margin: "0 0 28px" }}>
          {post.intro}
        </p>

        {post.sections.map((section) => (
          <section key={section.heading} style={{ marginBottom: 28 }}>
            <h2 style={{ color: BRAND_COLOR, fontSize: 19, fontWeight: 900, lineHeight: 1.3, margin: "0 0 10px" }}>
              {section.heading}
            </h2>
            <p style={{ color: "#444", fontSize: 15, lineHeight: 1.8, margin: 0 }}>
              {section.image && <img src={section.image} alt={section.heading} />}
              {section.image && <img src={section.image} alt={section.heading} />}
              {section.body}
            </p>
          </section>
        ))}

        <div
          style={{
            backgroundColor: "#EAEAEA",
            borderLeft: `4px solid ${BRAND_COLOR}`,
            borderRadius: 8,
            marginTop: 34,
            padding: "18px 16px",
          }}
        >
          <p style={{ color: "#080400", fontSize: 14, fontWeight: 800, margin: "0 0 6px" }}>
            Gợi ý từ GAIA Cosmeceuticals
          </p>
          <p style={{ color: "#7F7F7F", fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            Nếu da đang kích ứng kéo dài hoặc có bệnh lý da liễu, hãy gặp chuyên gia trước khi thêm hoạt chất mới vào routine.
          </p>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
