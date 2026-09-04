import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HeaderWithMenu from "@/app/components/HeaderWithMenu";
import SiteFooter from "@/app/components/SiteFooter";
import { getSupportPage, supportPages } from "@/app/data/support-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return supportPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getSupportPage(slug);
  if (!page) return { title: "Không tìm thấy nội dung", robots: { index: false, follow: false } };

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/ho-tro/${page.slug}` },
    openGraph: { title: `${page.title} | Celestetic Vietnam`, description: page.description, url: `/ho-tro/${page.slug}` },
  };
}

export default async function SupportPage({ params }: Props) {
  const { slug } = await params;
  const page = getSupportPage(slug);
  if (!page) notFound();

  return (
    <div style={{ background: "#FFFFFF", color: "#080400", fontFamily: "var(--font-be-vietnam-pro), sans-serif", minHeight: "100vh" }}>
      <HeaderWithMenu />
      <main>
        <header className="support-hero">
          <p>Hỗ trợ khách hàng</p>
          <h1>{page.title}</h1>
          <div>{page.description}</div>
        </header>
        <article className="support-content">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
