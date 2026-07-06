import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Liên hệ",
  description:
    "Thông tin liên hệ CÔNG TY TNHH TM & DV GAIA VIỆT NAM, đơn vị phân phối Celestetic tại Việt Nam: địa chỉ, hotline và email.",
  alternates: {
    canonical: "/lien-he",
  },
  openGraph: {
    title: "Liên hệ GAIA Cosmeceuticals | Celestetic Vietnam",
    description:
      "Liên hệ GAIA Cosmeceuticals để được tư vấn sản phẩm Celestetic, liệu trình chăm da và hợp tác đại lý.",
    url: "/lien-he",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
