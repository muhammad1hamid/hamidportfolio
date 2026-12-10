import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { aboutServices } from "@/data/about-services";
import { site } from "@/data/site";
import { AboutArtwork } from "./AboutArtwork";
import styles from "./AboutPage.module.css";

export function AboutRole() {
  return (
    <section className={styles.role} aria-labelledby="about-role-title">
      <div className={`wrap ${styles.roleInner}`}>
        <div className={styles.roleArt} data-reveal>
          <AboutArtwork
            name="role-chess-king"
            alt="A prominent orange chess king stands among dark pawns, representing independent thinking and practical execution."
            sizes="(max-width: 700px) 100vw, 62vw"
          />
        </div>
        <div className={styles.roleCopy}>
          <p className={styles.label} data-reveal>
            My role
          </p>
          <h2 id="about-role-title" data-reveal>
            <span>A builder who turns</span>
            <span>ideas into real,</span>
            <em>working products.</em>
          </h2>
          <p data-reveal>
            I collaborate directly with businesses and agencies to plan, build
            and deliver reliable digital solutions — with clear communication
            and practical execution.
          </p>
          <div className={styles.textLinks} data-reveal>
            <a href="#independent-practice">
              More about me <Arrow diagonal />
            </a>
            <Link
              href="/for-agencies/"
              data-agency-placement="founder"
              data-agency-destination="agency_page"
            >
              For agencies <Arrow diagonal />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutServices() {
  return (
    <section
      className={`wrap ${styles.services}`}
      aria-labelledby="about-services-title"
    >
      <div className={styles.servicesIntro}>
        <p className={styles.label} data-reveal>
          What I do
        </p>
        <h2 id="about-services-title" data-reveal>
          Build.
          <br />
          Improve.
          <br />
          <em>Support.</em>
        </h2>
        <p data-reveal>
          Practical digital solutions that help businesses improve their
          websites, become easier to discover and work more efficiently.
        </p>
      </div>
      <div className={styles.serviceGrid}>
        {aboutServices.map((service, index) => (
          <Link
            className={styles.serviceCard}
            href={service.href}
            key={service.title}
            data-reveal
            data-reveal-delay={String(index * 0.06)}
          >
            <div className={styles.servicePicture}>
              <AboutArtwork
                name={service.artwork}
                alt={service.alt}
                sizes="(max-width: 600px) 90vw, (max-width: 1000px) 29vw, 25vw"
              />
            </div>
            <div className={styles.serviceCopy}>
              <div>
                <h3>{service.title}</h3>
                <span className={styles.cardArrow} aria-hidden="true">
                  <Arrow diagonal />
                </span>
              </div>
              <p>{service.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function AboutApproach() {
  return (
    <section
      id="independent-practice"
      className={`wrap ${styles.approach}`}
      aria-labelledby="about-approach-title"
    >
      <div className={styles.approachIntro}>
        <p className={styles.label} data-reveal>
          My approach
        </p>
        <h2 id="about-approach-title" data-reveal>
          A practical,
          <br />
          focused approach.
        </h2>
        <p data-reveal>
          I keep the process straightforward, communication clear, and the work
          aligned with your goals. You work directly with the person building
          your solution.
        </p>
      </div>
      <div className={styles.approachDetails}>
        <ul className={styles.principles}>
          {[
            "Direct involvement from start to finish.",
            "Clear scope, practical recommendations and realistic timelines.",
            "A dependable technical partnership, with ongoing support where agreed.",
          ].map((principle) => (
            <li key={principle} data-reveal>
              <span aria-hidden="true">✓</span>
              {principle}
            </li>
          ))}
        </ul>
        <div className={styles.collaboration} id="working-together" data-reveal>
          <p>
            {site.meetingNote} We agree the scope, access, review stages and
            handover before work begins. Business automation is scoped around
            the way your team operates.
          </p>
          <div className={styles.textLinks}>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <Arrow diagonal />
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram <Arrow diagonal />
            </a>
            <a href={site.agency.url} target="_blank" rel="noopener noreferrer">
              ElevateX Lab <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutProofNote() {
  return (
    <div className={`wrap ${styles.proof}`} id="portfolio-proof">
      <p>
        The portfolio includes self-directed design and development demos,
        interface notes and my official agency website, ElevateX Lab. Sample
        business details and illustrative results in demos are not client
        outcomes.
      </p>
      <div className={styles.textLinks}>
        <Link href="/case-studies/">
          Project walkthroughs <Arrow diagonal />
        </Link>
        <Link href="/testimonials/">
          Client perspectives <Arrow diagonal />
        </Link>
        <Link href="/editorial-policy/">
          How examples are presented <Arrow diagonal />
        </Link>
        <Link href="/plan/" data-site-event="planner_open">
          Prepare a project brief <Arrow diagonal />
        </Link>
      </div>
    </div>
  );
}
