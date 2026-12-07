import Link from "next/link";
import { ResponsiveImage } from "@/components/seo/ResponsiveImage";
import { Arrow } from "@/components/ui/Arrow";
import { representativePortrait } from "@/data/social-preview";
import { projects } from "@/data/projects";
import styles from "./HumanBehindWork.module.css";

const featuredProject = projects.find(
  (project) => project.id === "bridal-house",
)!;

function WireframeNote() {
  return (
    <div
      className={styles.wireframe}
      aria-hidden="true"
      data-reveal
      data-human-wireframe
    >
      <span>First, the idea.</span>
      <svg viewBox="0 0 190 152" fill="none">
        <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
          <path d="m13 14 163 1-1 121-164-2 2-120ZM13 29h162" />
          <circle cx="22" cy="22" r="1.5" />
          <circle cx="29" cy="22" r="1.5" />
          <circle cx="36" cy="22" r="1.5" />
          <path d="m24 42 57 1-1 43-57-1 1-43Zm1 1 55 42m0-42L25 84m67-39 70 1m-70 9h60m-60 10h65m-65 10h43m-111 26 139 1m-139 10 112 1" />
          <rect x="93" y="82" width="34" height="10" rx="2" />
        </g>
        <path
          d="m149 130 18-8m-6-1 6 1-3 6"
          stroke="#c34b20"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function SearchConcept() {
  return (
    <figure
      className={styles.analytics}
      role="img"
      aria-label="Illustrative SEO concept: a sample line graph and plus 68 percent organic traffic. Example data, not a measured client result."
      data-ui
      data-reveal
      data-reveal-delay="0.12"
    >
      <figcaption>Illustrative SEO concept</figcaption>
      <div className={styles.analyticsTabs} aria-hidden="true">
        <span>Performance</span>
        <span>SEO</span>
        <span>Automation</span>
      </div>
      <svg viewBox="0 0 240 82" fill="none" aria-hidden="true">
        <path d="M7 71H234" stroke="#56544d" strokeWidth="0.8" />
        <path
          d="m8 66 19-4 14-9 20 2 15-12 17 2 19-8 15 2 20-15 15 3 23-13 17 2 24-11"
          stroke="#ff8651"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="226" cy="5" r="3" fill="#ff8651" />
      </svg>
      <div className={styles.metric} aria-hidden="true">
        <strong>+68%</strong>
        <span>
          Organic traffic <small>Sample data</small>
        </span>
      </div>
    </figure>
  );
}

function ProcessNote() {
  return (
    <div
      className={styles.checklist}
      aria-hidden="true"
      data-reveal
      data-reveal-delay="0.2"
    >
      <span>A considered approach</span>
      <ul>
        {["Strategy", "Development", "Results"].map((label) => (
          <li key={label}>
            <svg viewBox="0 0 20 20" fill="none">
              <path
                d="m3 3 14 1-1 13-13-1L3 3Zm2 7 4 4 7-9"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {label}
          </li>
        ))}
      </ul>
      <svg className={styles.paperUnderline} viewBox="0 0 110 8" fill="none">
        <path
          d="M2 5c30-3 67-4 106-3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function HumanBehindWork() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-title"
      data-human-behind-work
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow} data-reveal>
            The human behind the work
          </p>
          <h2
            id="about-title"
            className={styles.heading}
            data-reveal
            data-reveal-delay="0.04"
          >
            <span>Beyond the screen.</span>
            <em>Behind the work.</em>
          </h2>
          <p
            className={styles.description}
            data-reveal
            data-reveal-delay="0.08"
          >
            I’m Hamid. An independent developer who works closely with
            businesses and agencies to build, improve and automate digital
            products that create real impact.
          </p>
          <div className={styles.actions} data-reveal data-reveal-delay="0.12">
            <Link href="/about/" className={styles.cta}>
              Behind the work <Arrow diagonal />
            </Link>
            <Link
              href="/for-agencies/"
              className={styles.agencyLink}
              data-agency-placement="founder"
              data-agency-destination="agency_page"
            >
              For agencies <Arrow diagonal />
            </Link>
          </div>
        </div>

        <div className={styles.collage}>
          <span className={styles.watermark} aria-hidden="true">
            HAMID
          </span>
          <div className={styles.orangePanel} aria-hidden="true" data-reveal />
          <WireframeNote />

          <Link
            href={featuredProject.detailUrl!}
            className={styles.project}
            aria-label="Explore Bridal House, a self-directed website demo"
            data-reveal
            data-reveal-delay="0.08"
          >
            <div className={styles.projectInner}>
              <div className={styles.projectLabel}>
                <span>{featuredProject.title}</span>
                <Arrow diagonal />
              </div>
              <ResponsiveImage
                src={featuredProject.thumbnail}
                alt="The actual Bridal House website demo, showing its bridal couture homepage."
                width={1440}
                height={960}
                sizes="(max-width: 1000px) 180px, 280px"
              />
              <span className={styles.projectProof}>Self-directed demo</span>
            </div>
          </Link>

          <div
            className={styles.plan}
            data-human-plan
            aria-hidden="true"
            data-reveal
            data-reveal-delay="0.16"
          >
            <span>Plan</span>
            <span>→ Build</span>
            <span>→ Optimize</span>
            <span>→ Automate</span>
            <svg viewBox="0 0 120 12" fill="none">
              <path
                d="M3 9c29-8 67-8 114-6"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className={styles.portrait} data-reveal data-reveal-delay="0.04">
            <ResponsiveImage
              src="/images/hamid-hero-warm.webp"
              srcSet="/images/responsive/hamid-hero-warm-320.webp 320w, /images/responsive/hamid-hero-warm-480.webp 480w, /images/responsive/hamid-hero-warm-640.webp 640w, /images/responsive/hamid-hero-warm-768.webp 768w, /images/responsive/hamid-hero-warm-960.webp 960w, /images/hamid-hero-warm.webp 1100w"
              alt={representativePortrait.alt}
              width={1100}
              height={1100}
              sizes="(max-width: 600px) 106vw, (max-width: 1000px) 550px, (max-width: 1440px) 50vw, 720px"
              data-human-portrait
            />
          </div>

          <SearchConcept />
          <ProcessNote />
        </div>

        <p className={styles.location} data-reveal>
          <Arrow diagonal />
          <span>Based in Pakistan · Working worldwide</span>
        </p>
      </div>
    </section>
  );
}
