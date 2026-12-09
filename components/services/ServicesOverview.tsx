import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/ContentPage";
import { Arrow } from "@/components/ui/Arrow";
import { enquiryHref } from "@/data/project-enquiry.mjs";
import { serviceCategories } from "@/data/services-overview";
import { site } from "@/data/site";
import { ServiceArtwork } from "./ServiceArtwork";
import { ServiceCategoryGrid } from "./ServiceCategoryGrid";
import { ServiceIcon } from "./ServiceIcon";
import styles from "./ServicesPage.module.css";

const contactHref = enquiryHref("", "services");

function ServicesHero() {
  return (
    <header className={styles.hero}>
      <div className={`${styles.container} ${styles.breadcrumbs}`}>
        <Breadcrumbs items={[{ label: "Services", href: "/services/" }]} />
      </div>
      <div className={`${styles.container} ${styles.heroContent}`}>
        <p className={`${styles.eyebrow} ${styles.heroEyebrow}`}>
          SERVICES / HAMID
        </p>
        <h1>
          <span>Digital solutions</span>
          <span>
            for real business <em>growth.</em>
          </span>
        </h1>
        <p className={styles.heroDescription}>
          Websites, search visibility, automation and AI assistants — built to
          help your business attract, engage and grow.
        </p>
        <div className={styles.heroActions}>
          <Link
            className={`${styles.button} ${styles.primary}`}
            href={contactHref}
          >
            Discuss your project <Arrow diagonal />
          </Link>
          <a
            className={`${styles.button} ${styles.secondary}`}
            href="#our-services"
            data-services-action="grid"
          >
            Explore services <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <ServiceArtwork
        name="hero-hamid-sculpture"
        alt=""
        sizes="(min-width: 1100px) 510px, 320px"
        className={styles.heroArtwork}
        eager
      />
    </header>
  );
}

function ServicesProcess() {
  const steps = [
    {
      name: "Understand",
      description: "Your goals and challenges.",
      icon: "chat" as const,
    },
    {
      name: "Build",
      description: "Design and develop the right solution.",
      icon: "layers" as const,
    },
    {
      name: "Grow",
      description: "Optimize, support and improve.",
      icon: "trend" as const,
    },
  ];
  return (
    <section
      className={`${styles.container} ${styles.process}`}
      aria-labelledby="services-process-title"
    >
      <div className={styles.processHeading} data-reveal>
        <p className={styles.eyebrow}>THE PROCESS</p>
        <h2 id="services-process-title">
          A clear path
          <br />
          from idea to <em>impact.</em>
        </h2>
        <p className={styles.processNote}>
          Ongoing support and improvements are agreed as part of your scope.
        </p>
      </div>
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step.name} data-reveal data-reveal-delay={index * 0.08}>
            <span className={styles.stepIcon}>
              <ServiceIcon name={step.icon} />
            </span>
            <div>
              <h3>
                <span>{`0${index + 1}`}</span> {step.name}
              </h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ServicesResources() {
  return (
    <aside
      className={`${styles.container} ${styles.resources}`}
      aria-label="Service planning resources"
      data-reveal
    >
      <p>Not sure where to begin?</p>
      <ul>
        <li>
          <Link
            href="/plan/"
            data-services-action="planner"
            data-site-event="planner_open"
          >
            Find your starting scope <Arrow diagonal />
          </Link>
        </li>
        <li>
          <Link
            href="/blog/ai-agent-chatbot-workflow/"
            data-services-action="comparison"
          >
            Compare chatbots, agents and workflows <Arrow diagonal />
          </Link>
        </li>
        <li>
          <Link
            href="/for-agencies/"
            id="services-agency-title"
            data-services-action="agency"
            data-agency-placement="services"
            data-agency-destination="agency_page"
          >
            Development for agencies <Arrow diagonal />
          </Link>
        </li>
      </ul>
      <p className={styles.location}>
        Based in Pakistan. Working with Islamabad businesses and remote teams
        worldwide.
      </p>
    </aside>
  );
}

function ServicesLabs() {
  return (
    <section
      className={`${styles.container} ${styles.labs}`}
      aria-labelledby="services-labs-title"
      data-reveal
    >
      <div className={styles.labsCopy}>
        <p className={styles.eyebrow}>HAMID LABS</p>
        <h2 id="services-labs-title">
          Try the tools <em>yourself.</em>
        </h2>
        <p>
          Interactive, practical tools to plan, test and design what your
          business actually needs.
        </p>
        <Link
          href="/labs/"
          className={`${styles.button} ${styles.secondary}`}
          data-services-action="labs"
        >
          Explore HAMID Labs <Arrow diagonal />
        </Link>
        <p className={styles.labsNote}>
          Browser-based planning tools and simulations. Artwork shows a workflow
          concept.
        </p>
      </div>
      <ServiceArtwork
        name="hamid-labs-workflow"
        alt="Concept illustration of an angled automation workspace with connected workflow steps."
        sizes="(min-width: 1440px) 690px, (min-width: 768px) 52vw, 90vw"
        className={styles.labsArtwork}
      />
    </section>
  );
}

function ServicesFinalCta() {
  return (
    <section className={styles.finalCta} aria-labelledby="services-cta-title">
      <div className={`${styles.container} ${styles.finalInner}`}>
        <h2 id="services-cta-title" data-reveal>
          Let’s build
          <br />
          what’s <em>next.</em>
        </h2>
        <p data-reveal data-reveal-delay="0.08">
          Have an idea, a challenge or a business goal in mind? Let’s turn it
          into a practical, high-performing solution.
        </p>
        <div
          className={styles.finalActions}
          data-reveal
          data-reveal-delay="0.16"
        >
          <Link
            className={`${styles.button} ${styles.darkButton}`}
            href={contactHref}
          >
            Discuss a project <Arrow diagonal />
          </Link>
          <a
            className={styles.whatsapp}
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Prefer WhatsApp? <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}

export function ServicesOverview() {
  return (
    <>
      <ServicesHero />
      <section
        className={`${styles.container} ${styles.services}`}
        id="our-services"
        aria-labelledby="services-grid-title"
      >
        <div className={styles.sectionHeading} data-reveal>
          <p className={styles.eyebrow}>OUR SERVICES</p>
          <h2 id="services-grid-title">
            What I can do
            <br className={styles.mobileBreak} /> for your business.
          </h2>
        </div>
        <ServiceCategoryGrid categories={serviceCategories} />
      </section>
      <ServicesProcess />
      <ServicesResources />
      <ServicesLabs />
      <ServicesFinalCta />
    </>
  );
}
