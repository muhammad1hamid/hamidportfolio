import Image from "next/image";
import artwork from "@/data/services-artwork.json";

export type ServiceArtworkName = keyof typeof artwork;

export function ServiceArtwork({
  name,
  alt,
  sizes,
  className,
  eager = false,
}: {
  name: ServiceArtworkName;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  const asset = artwork[name];
  const candidates = [
    ...asset.variants.map((variant) => `${variant.src} ${variant.width}w`),
    `${asset.src} ${asset.width}w`,
  ].join(", ");

  return (
    <picture className={className}>
      <source type="image/webp" srcSet={candidates} sizes={sizes} />
      <Image
        src={asset.src}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        unoptimized
      />
    </picture>
  );
}
