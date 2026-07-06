import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiến thức chăm da",
  description:
    "Blog kiến thức chăm da từ Celestetic Vietnam và GAIA Cosmeceuticals: phục hồi da, peel, làm sáng, chống lão hóa và liệu trình chuyên sâu.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Kiến thức chăm da | Celestetic Vietnam",
    description:
      "Tổng hợp bài viết chăm da và liệu trình chuyên sâu từ Celestetic Vietnam.",
    url: "/blog",
  },
};

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
