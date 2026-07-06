import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Liệu trình chăm da chuyên sâu",
  description:
    "Khám phá các liệu trình chăm da Celestetic chuyên sâu cho nám, lão hóa, dầu mụn và phục hồi nền da, được GAIA Cosmeceuticals phân phối tại Việt Nam.",
  alternates: {
    canonical: "/lieu-trinh",
  },
  openGraph: {
    title: "Liệu trình chăm da Celestetic | GAIA Cosmeceuticals",
    description:
      "Các liệu trình chăm da chuyên sâu chuẩn Bỉ cho từng tình trạng da: tăng sắc tố, lão hóa, dầu mụn và phục hồi.",
    url: "/lieu-trinh",
  },
};

export default function TreatmentsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
