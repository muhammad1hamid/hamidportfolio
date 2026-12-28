import type { Metadata } from "next";
import Link from "next/link";
import { ResponsiveImage } from "@/components/seo/ResponsiveImage";
import { Arrow } from "@/components/ui/Arrow";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found — Hamid",
  description:
    "This page could not be found. Explore Hamid’s services, portfolio or contact page.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main id="main" className={styles.page}>
      <div className={styles.tv}>
        <ResponsiveImage
          src="/images/no-signal.svg"
          alt="404 on a vintage orange television"
          width={400}
          height={290}
          loading="eager"
        />
        <span className={styles.screen} aria-hidden="true" />
      </div>
      <h1>
        Lost the <em>signal.</em>
      </h1>
      <p>That page couldn’t be found. Try the homepage or explore my work.</p>
      <div className={styles.actions}>
        <Link href="/" className="button button-accent">
          Back home <Arrow diagonal />
        </Link>
        <Link href="/work/" className={styles.work} prefetch={false}>
          View work <Arrow diagonal />
        </Link>
      </div>
      <nav className={styles.links} aria-label="Find another page">
        <Link href="/services/">
          Services <Arrow diagonal />
        </Link>
        <Link href="/contact/">
          Contact <Arrow diagonal />
        </Link>
      </nav>
    </main>
  );
}
