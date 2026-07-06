import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giới thiệu GAIA Cosmeceuticals",
  description:
    "Tìm hiểu GAIA Cosmeceuticals, nhà phân phối độc quyền Celestetic tại Việt Nam và định hướng phát triển các giải pháp dược mỹ phẩm chuẩn Bỉ.",
  alternates: {
    canonical: "/gioi-thieu",
  },
  openGraph: {
    title: "Giới thiệu GAIA Cosmeceuticals | Celestetic Vietnam",
    description:
      "GAIA Cosmeceuticals là nhà phân phối độc quyền Celestetic tại Việt Nam, đồng hành cùng các giải pháp chăm sóc da chuyên sâu chuẩn Bỉ.",
    url: "/gioi-thieu",
  },
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
