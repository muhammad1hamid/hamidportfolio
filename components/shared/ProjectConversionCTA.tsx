import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { Arrow } from "@/components/ui/Arrow";
import styles from "./ProjectConversionCTA.module.css";

type Tracking = Record<`data-${string}`, string>;

export function ProjectConversionCTA({
  title = "Let’s scope your next move.",
  text = "Share your goal, current setup and any references. I’ll help identify the work needed before we agree on scope and timing.",
  contactHref = "/contact/",
  whatsappMessage,
  primaryLabel,
  headingId = "project-conversion-title",
  analyticsContext,
  primaryData,
  secondaryData,
  className = "",
}: {
  title?: ReactNode;
  text?: string;
  contactHref?: string;
  whatsappMessage?: string;
  primaryLabel?: string;
  headingId?: string;
  analyticsContext?: string;
  primaryData?: Tracking;
  secondaryData?: Tracking;
  className?: string;
}) {
  const whatsapp = whatsappMessage
    ? `${site.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`
    : site.whatsapp;
  const button = (
    <>
      <span>
        {primaryLabel ||
          (whatsappMessage ? "Discuss on WhatsApp" : "Discuss your project")}
      </span>
      <span className={styles.arrow}>
        <Arrow diagonal />
      </span>
    </>
  );
  return (
    <section
      className={`${styles.cta} content-cta ${className}`}
      aria-labelledby={headingId}
      data-project-conversion
      data-cta-context={analyticsContext}
    >
      <div className={styles.copy}>
        <p className={styles.eyebrow} data-reveal>
          A clear next step
        </p>
        <h2
          id={headingId}
          className={styles.title}
          data-reveal
          data-reveal-delay="0.06"
        >
          {title}
        </h2>
        <p className={styles.description} data-reveal data-reveal-delay="0.1">
          {text}
        </p>
        <div className={styles.actions} data-reveal data-reveal-delay="0.14">
          {whatsappMessage ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
              data-contact-context="insight"
              {...primaryData}
            >
              {button}
            </a>
          ) : (
            <Link
              href={contactHref}
              className={styles.primary}
              {...primaryData}
            >
              {button}
            </Link>
          )}
          {whatsappMessage ? (
            <Link href={contactHref} className={styles.secondary}>
              Contact details <Arrow diagonal />
            </Link>
          ) : (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
              {...secondaryData}
            >
              Message on WhatsApp <Arrow diagonal />
            </a>
          )}
        </div>
      </div>
      <div
        className={styles.artwork}
        aria-hidden="true"
        data-reveal
        data-reveal-delay="0.12"
      >
        <img
          src="/images/shared/project-cta-dartboard.webp"
          srcSet="/images/shared/project-cta-dartboard-480.webp 480w, /images/shared/project-cta-dartboard-800.webp 800w, /images/shared/project-cta-dartboard.webp 1200w"
          sizes="(max-width: 600px) 85vw, (max-width: 900px) 46vw, 560px"
          alt=""
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
