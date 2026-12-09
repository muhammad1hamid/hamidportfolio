import Image from "next/image";
import { preload } from "react-dom";
import artwork from "@/data/growth-artwork.json";

export type GrowthArtworkName = keyof typeof artwork;
export function GrowthArtwork({
  name,
  alt,
  sizes,
  className,
  eager = false,
}: {
  name: GrowthArtworkName;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  const asset = artwork[name];
  const candidates = [
    ...asset.variants.map((item) => `${item.src} ${item.width}w`),
    `${asset.src} ${asset.width}w`,
  ].join(", ");
  if (eager)
    preload(asset.src, {
      as: "image",
      imageSrcSet: candidates,
      imageSizes: sizes,
      fetchPriority: "high",
    });
  return (
    <picture className={className}>
      <source type="image/webp" sizes={sizes} srcSet={candidates} />
      <Image
        src={asset.src}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding={eager ? "sync" : "async"}
        unoptimized
      />
    </picture>
  );
}
