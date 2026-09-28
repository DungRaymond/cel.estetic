import type { Metadata } from "next";
import { SITE_URL } from "@/app/data/site";
import { getProducts } from "@/lib/products";

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const products = await getProducts();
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
