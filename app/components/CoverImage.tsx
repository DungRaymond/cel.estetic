import Image from "next/image";
import type { CSSProperties } from "react";

type CoverImageProps = {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  containerStyle?: CSSProperties;
  imageStyle?: CSSProperties;
  className?: string;
};

export default function CoverImage({
  src,
  alt,
  sizes,
  eager = false,
  fetchPriority = "auto",
  containerStyle,
  imageStyle,
  className,
}: CoverImageProps) {
  return (
    <div className={className} style={{ overflow: "hidden", position: "relative", ...containerStyle }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : fetchPriority}
        style={{ objectFit: "cover", ...imageStyle }}
      />
    </div>
  );
}
