import type { ImgHTMLAttributes } from "react";

export function ResponsiveImage({
  src,
  alt,
  sizes,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }) {
  const portrait = src === "/images/hamid-hero.webp";
  const representative = src === "/images/social/hamid-portrait-square-v1.jpg";
  const project =
    src.startsWith("/images/projects/") && !src.includes("-mobile");
  const filename = src.split("/").pop()!.replace(".webp", "");
  const projectSourceWidth = Number(props.width) || 1440;
  const srcSet = representative
    ? `/images/social/hamid-portrait-square-v1-480.jpg 480w, /images/social/hamid-portrait-square-v1-768.jpg 768w, ${src} 1100w`
    : portrait
      ? `/images/responsive/${filename}-480.webp 480w, /images/responsive/${filename}-768.webp 768w, ${src} 1100w`
      : project
        ? `/images/responsive/${filename}-640.webp 640w, /images/responsive/${filename}-960.webp 960w, ${src} ${projectSourceWidth}w`
        : undefined;
  return (
    <img
      src={src}
      alt={alt}
      srcSet={srcSet}
      sizes={sizes}
      decoding="async"
      loading="lazy"
      {...props}
    />
  );
}
