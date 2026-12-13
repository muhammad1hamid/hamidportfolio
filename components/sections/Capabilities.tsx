import Link from "next/link";
import { servicePillars } from "@/data/services";
import { Arrow } from "@/components/ui/Arrow";
import { ChromeMark } from "@/components/hero/ChromeMark";
import { ResponsiveImage } from "@/components/seo/ResponsiveImage";
import styles from "./Capabilities.module.css";

const artworkSizes: Record<string, { width: number; height: number }> = {
  "web-experiences": { width: 374, height: 301 },
  "growth-engine": { width: 379, height: 302 },
  "smart-systems": { width: 317, height: 309 },
  "ai-conversations": { width: 370, height: 309 },
};

export function Capabilities() {
  return (
    <section
      id="services"
      className={`capabilities wrap ${styles.section}`}
      aria-labelledby="services-title"
    >
      <div className={`capability-heading ${styles.header}`} data-reveal>
        <div className={styles.introduction}>
          <h2 id="services-title" className={styles.heading}>
            The right pieces.
            <em>Working together.</em>
          </h2>
          <p className={`capability-intro ${styles.intro}`}>
            Start with a website, improve how people discover it, or make the
            processes around it easier to run. Each project starts with a clear
            scope.
          </p>
        </div>
        <div className={`capability-signature ${styles.monogram}`}>
          <ChromeMark />
        </div>
      </div>
      <ul className={`pillar-grid ${styles.grid}`}>
        {servicePillars.map((pillar, index) => (
          <li
            key={pillar.id}
            className={`pillar-card pillar-card-${pillar.id} ${styles.card}`}
            data-reveal
            data-reveal-delay={String(index * 0.06)}
          >
            <Link
              className={styles.cardLink}
              href={pillar.href}
              aria-labelledby={`home-${pillar.id}-title`}
              aria-describedby={`home-${pillar.id}-description`}
              data-site-event="service_pillar_click"
              data-site-pillar={pillar.id}
            >
              <div className={styles.copy}>
                <span className={styles.eyebrow}>{pillar.action}</span>
                <h3 className={styles.title} id={`home-${pillar.id}-title`}>
                  {pillar.name}
                </h3>
                <p
                  className={styles.description}
                  id={`home-${pillar.id}-description`}
                >
                  {pillar.summary}
                </p>
              </div>
              <ResponsiveImage
                className={styles.artwork}
                src={`/images/services/editorial/${pillar.id}.webp`}
                {...artworkSizes[pillar.id]}
                alt=""
                aria-hidden="true"
              />
              <span
                className={`pillar-arrow ${styles.arrow}`}
                aria-hidden="true"
              >
                <Arrow diagonal />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/services/"
        className={`service-directory-link ${styles.directory}`}
        data-reveal
      >
        Explore all services <Arrow diagonal />
      </Link>
    </section>
  );
}
