import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GAIA Cosmeceuticals Vietnam",
  description:
    "Tìm hiểu GAIA Cosmetics Vietnam, đơn vị phân phối Celestetic chính hãng tại Việt Nam và cầu nối giữa thương hiệu dược mỹ phẩm Bỉ với đối tác chuyên nghiệp.",
  alternates: {
    canonical: "/gaia-cosmetics-vietnam",
  },
  openGraph: {
    title: "GAIA Cosmeceuticals Vietnam | Celestetic Vietnam",
    description:
      "GAIA Cosmetics Vietnam đồng hành cùng Celestetic tại Việt Nam trong phân phối sản phẩm và phát triển mạng lưới đối tác.",
    url: "/gaia-cosmetics-vietnam",
  },
};

export default function GaiaCosmeticsVietnamLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
