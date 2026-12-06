"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import { COMPANY } from "@/app/data/site";

type ContactProduct = {
  slug: string;
  name: string;
};

export default function ContactProductBanner({ products }: { products: ContactProduct[] }) {
  const searchParams = useSearchParams();
  const slug = searchParams.get("san-pham");
  if (!slug) return null;

  const matched = products.find((item) => item.slug === slug);
  if (!matched) return null;

  const subject = encodeURIComponent(`Tư vấn sản phẩm ${matched.name}`);

  return (
    <div
      style={{
        backgroundColor: "#F6F3F0",
        border: "1px solid #9B704D",
        borderRadius: 8,
        padding: 22,
      }}
    >
      <p style={{ color: "#9B704D", fontSize: 11, fontWeight: 900, letterSpacing: "0.1em", margin: "0 0 6px", textTransform: "uppercase" }}>
        Sản phẩm bạn đang quan tâm
      </p>
      <h2 style={{ color: "#080400", fontSize: 20, fontWeight: 900, margin: "0 0 14px" }}>{matched.name}</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <a
          href={`tel:${COMPANY.phone}`}
          style={{
            alignItems: "center",
            backgroundColor: "#080400",
            borderRadius: 4,
            color: "#FFFFFF",
            display: "inline-flex",
            fontSize: 13,
            fontWeight: 800,
            gap: 8,
            padding: "10px 16px",
            textDecoration: "none",
          }}
        >
          <Phone size={15} /> Gọi tư vấn ngay
        </a>
        <a
          href={`mailto:${COMPANY.email}?subject=${subject}`}
          style={{
            alignItems: "center",
            backgroundColor: "#FFFFFF",
            border: "1px solid #080400",
            borderRadius: 4,
            color: "#080400",
            display: "inline-flex",
            fontSize: 13,
            fontWeight: 800,
            gap: 8,
            padding: "10px 16px",
            textDecoration: "none",
          }}
        >
          <Mail size={15} /> Gửi email tư vấn
        </a>
        <Link
          href={`/san-pham/${matched.slug}`}
          style={{
            alignItems: "center",
            color: "#7F7F7F",
            display: "inline-flex",
            fontSize: 13,
            fontWeight: 700,
            padding: "10px 8px",
            textDecoration: "underline",
          }}
        >
          Xem lại sản phẩm
        </Link>
      </div>
    </div>
  );
}
