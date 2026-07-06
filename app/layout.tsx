import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const nunito = Nunito({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-nunito",
});

const DEFAULT_OG_IMAGE =
  "https://4e570zq8og.ucarecd.net/0090f45e-c830-440f-b1fe-bb4ced5cec2e/-/preview/1000x562/";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.celestetic.vn"),
  title: {
    default: "Celestetic Vietnam | GAIA Cosmeceuticals",
    template: "%s | Celestetic Vietnam",
  },
  description:
    "GAIA Cosmeceuticals là nhà phân phối độc quyền Celestetic tại Việt Nam, mang đến các giải pháp dược mỹ phẩm và liệu trình chăm sóc da chuyên sâu chuẩn Bỉ.",
  applicationName: "Celestetic Vietnam",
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
    url: "https://www.celestetic.vn",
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
  name: "CÔNG TY TNHH TM & DV GAIA VIỆT NAM",
  alternateName: "GAIA COSMECEUTICALS",
  url: "https://www.celestetic.vn",
  email: "info@gaiacosmetics.vn",
  telephone: "0932471988",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lô TT16-11, KĐT Văn Phú",
    addressLocality: "P. Phú La, Q. Hà Đông",
    addressRegion: "TP Hà Nội",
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
      className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
