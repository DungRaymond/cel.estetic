import type { Metadata } from "next";
import productsData from "@/app/data/danh-sach.json";
import { SITE_URL } from "@/app/data/site";

type ProductData = {
  slug: string;
  "img-link": string;
  "product-name": string;
  subtitle?: string;
  volume?: string;
  description?: string;
  usage: string[];
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

const products = productsData as ProductData[];

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return {
      title: "Không tìm thấy sản phẩm",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const name = product["product-name"];
  const description =
    product.description ??
    product.usage[0] ??
    "Sản phẩm Celestetic chính hãng được phân phối độc quyền bởi GAIA Cosmeceuticals tại Việt Nam.";
  const url = `${SITE_URL}/san-pham/${product.slug}`;

  return {
    title: name,
    description,
    alternates: {
      canonical: `/san-pham/${product.slug}`,
    },
    openGraph: {
      title: `${name} | Celestetic Vietnam`,
      description,
      url,
      type: "website",
      images: [
        {
          url: product["img-link"],
          alt: name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} | Celestetic Vietnam`,
      description,
      images: [product["img-link"]],
    },
  };
}

export default function ProductSlugLayout({ children }: Props) {
  return children;
}
