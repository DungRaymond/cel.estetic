import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { COMPANY, SITE_URL } from "@/app/data/site";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const DEFAULT_OG_IMAGE =
  "https://4e570zq8og.ucarecd.net/0090f45e-c830-440f-b1fe-bb4ced5cec2e/-/preview/1000x562/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Celestetic Vietnam | GAIA Cosmeceuticals",
    template: "%s | Celestetic Vietnam",
  },
  description:
    "GAIA Cosmeceuticals là nhà phân phối độc quyền Celestetic tại Việt Nam, mang đến các giải pháp dược mỹ phẩm và liệu trình chăm sóc da chuyên sâu chuẩn Bỉ.",
  applicationName: "Celestetic Vietnam",
  category: "beauty",
  formatDetection: { telephone: true },
  authors: [{ name: "GAIA Cosmeceuticals" }],
  creator: "GAIA Cosmeceuticals",
  publisher: "GAIA Cosmeceuticals",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "Celestetic Vietnam",
    "GAIA Cosmeceuticals",
    "CÔNG TY TNHH TM & DV GAIA VIỆT NAM",
    "Celestetic Việt Nam",
    "nhà phân phối độc quyền Celestetic",
    "dược mỹ phẩm Bỉ",
    "chăm sóc da chuyên sâu",
  ],
  openGraph: {
    title: "Celestetic Vietnam | GAIA Cosmeceuticals",
    description:
      "GAIA Cosmeceuticals là nhà phân phối độc quyền Celestetic tại Việt Nam, cung cấp sản phẩm và liệu trình chăm sóc da chuyên sâu chuẩn Bỉ.",
    url: SITE_URL,
    siteName: "Celestetic Vietnam",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1000,
        height: 562,
        alt: "Celestetic Vietnam by GAIA Cosmeceuticals",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Celestetic Vietnam | GAIA Cosmeceuticals",
    description:
      "GAIA Cosmeceuticals là nhà phân phối độc quyền Celestetic tại Việt Nam.",
    images: [DEFAULT_OG_IMAGE],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.legalName,
  alternateName: COMPANY.brandName,
  url: SITE_URL,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address,
    addressLocality: "Hà Đông",
    addressRegion: "Hà Nội",
    addressCountry: "VN",
  },
  brand: {
    "@type": "Brand",
    name: "Celestetic",
  },
  description:
    "GAIA Cosmeceuticals là nhà phân phối độc quyền Celestetic tại Việt Nam.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "Celestetic Vietnam", url: SITE_URL, inLanguage: "vi-VN" }) }} />
      </body>
    </html>
  );
}
