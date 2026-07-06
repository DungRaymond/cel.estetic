import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sản phẩm Celestetic",
  description:
    "Danh mục sản phẩm Celestetic chính hãng được phân phối độc quyền bởi GAIA Cosmeceuticals tại Việt Nam.",
  alternates: {
    canonical: "/san-pham",
  },
  openGraph: {
    title: "Sản phẩm Celestetic | GAIA Cosmeceuticals",
    description:
      "Khám phá các sản phẩm chăm sóc da Celestetic chính hãng tại Việt Nam.",
    url: "/san-pham",
  },
};

export default function ProductsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
