import styles from "./AboutPage.module.css";

export function AboutArtwork({
  name,
  alt,
  sizes,
  className = "",
}: {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const role = name === "role-chess-king";
  return (
    <img
      className={`${styles.artImage} ${className}`}
      src={`/images/about/${name}.webp`}
      srcSet={`/images/about/${name}-480.webp 480w, /images/about/${name}-800.webp 800w, /images/about/${name}.webp ${role ? 1280 : 1200}w`}
      sizes={sizes}
      alt={alt}
      width={role ? 1280 : 1200}
      height={role ? 720 : 900}
      loading="lazy"
      decoding="async"
    />
  );
}
