import { Breadcrumbs } from "@/components/seo/ContentPage";
import { site } from "@/data/site";
import styles from "./AboutPage.module.css";

function IdentityIcon({ type }: { type: "location" | "builder" | "people" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="27"
      height="27"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "location" ? (
        <>
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.7" />
        </>
      ) : type === "builder" ? (
        <>
          <path d="m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5" />
        </>
      ) : (
        <>
          <circle cx="9" cy="7" r="3" />
          <path d="M2 21v-4a5 5 0 0 1 10 0v4M16 4a3 3 0 0 1 0 6m1 4a5 5 0 0 1 5 5v2" />
        </>
      )}
    </svg>
  );
}

export function AboutHero() {
  return (
    <header className={styles.hero}>
      <div className={styles.ribbon} aria-hidden="true" />
      <div className={`wrap ${styles.heroInner}`}>
        <Breadcrumbs items={[{ label: "About", href: "/about/" }]} />
        <div className={styles.heroCopy}>
          <p className={styles.heroLabel}>About / Hamid</p>
          <h1 className={styles.heroTitle}>
            <span>The person</span>
            <span>behind the</span>
            <em>work.</em>
          </h1>
          <p className={styles.heroLead}>
            I’m {site.personName}, an independent developer and the founder of
            ElevateX. I work from Pakistan with businesses and agencies
            worldwide.
          </p>
          <ul className={styles.identity} aria-label="About Hamid">
            <li>
              <IdentityIcon type="location" />
              <div>
                <strong>Based in Pakistan</strong>
                <span>Working worldwide</span>
              </div>
            </li>
            <li>
              <IdentityIcon type="builder" />
              <div>
                <strong>Independent builder</strong>
                <span>Founder of ElevateX</span>
              </div>
            </li>
            <li>
              <IdentityIcon type="people" />
              <div>
                <strong>Direct collaboration</strong>
                <span>With businesses & agencies</span>
              </div>
            </li>
          </ul>
        </div>
        <div className={styles.portrait}>
          <img
            src="/images/hamid-hero-warm.webp"
            srcSet="/images/responsive/hamid-hero-warm-320.webp 320w, /images/responsive/hamid-hero-warm-480.webp 480w, /images/responsive/hamid-hero-warm-640.webp 640w, /images/responsive/hamid-hero-warm-768.webp 768w, /images/responsive/hamid-hero-warm-960.webp 960w, /images/hamid-hero-warm.webp 1100w"
            sizes="(max-width: 600px) 100vw, (max-width: 1000px) 58vw, 690px"
            width={1100}
            height={1100}
            alt="Muhammad Hamid, independent developer and founder of ElevateX."
            loading="eager"
            fetchPriority="high"
            decoding="async"
            data-authentic-portrait
          />
        </div>
      </div>
    </header>
  );
}
