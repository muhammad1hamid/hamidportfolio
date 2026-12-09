import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/ContentPage";
import { EditorialFAQ } from "@/components/ui/EditorialFAQ";
import { Arrow } from "@/components/ui/Arrow";
import { ResponsiveImage } from "@/components/seo/ResponsiveImage";
import { GrowthJourneys } from "@/components/seo/GrowthJourneys";
import { GrowthAuditPreview } from "@/components/seo/GrowthVisuals";
import { serviceBySlug, type GrowthService } from "@/data/services";
import markets from "@/data/service-markets.json";
import { site } from "@/data/site";
import { projectLinkData } from "@/data/project-events";
import { growthReading, growthWorkstreams } from "@/data/growth-engine";
import { GrowthArtwork } from "./GrowthArtwork";
import { GrowthCta } from "./GrowthCta";
import { GrowthDiagnostic } from "./GrowthDiagnostic";
import { GrowthWorkstreams } from "./GrowthWorkstreams";
import { GrowthInteractions } from "./GrowthInteractions";
import styles from "./GrowthPage.module.css";

function JourneyIcon({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="25"
      height="25"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {index === 0 ? (
        <>
          <circle cx="10" cy="10" r="6" />
          <path d="m15 15 6 6" />
        </>
      ) : index === 1 ? (
        <>
          <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 18l9 5 9-5" />
        </>
      ) : index === 2 ? (
        <path d="M4 21v-8h3v8m4 0V8h3v13m4 0V3h3v18" />
      ) : (
        <path d="m4 13 5 5L21 5" />
      )}
    </svg>
  );
}

function GrowthHero() {
  return (
    <div className={`${styles.container} ${styles.masthead} growth-masthead`}>
      <Breadcrumbs
        items={[
          { label: "Services", href: "/services/" },
          { label: "Growth Engine", href: "/growth/" },
        ]}
      />
      <header className={`${styles.hero} growth-hero`}>
        <div className={`${styles.heroCopy} growth-hero-copy`}>
          <p className={styles.eyebrow}>SERVICES / GROWTH ENGINE</p>
          <h1>
            <span>Be found.</span>
            <span>Be understood.</span>
            <em>Be chosen.</em>
          </h1>
          <p className={styles.heroLead}>
            SEO, AI search visibility and conversion — built around your
            business.
          </p>
          <div className={styles.heroActions}>
            <GrowthCta placement="hero" />
            <a href="#whats-included" className={styles.textLink}>
              Explore the approach <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <GrowthArtwork
          name="hero-visibility"
          alt="A magnifying glass reveals a cobalt-blue chess king among dark pawns, illustrating search visibility."
          sizes="(min-width: 1440px) 790px, (min-width: 768px) 62vw, 100vw"
          className={styles.heroArtwork}
          eager
        />
      </header>
    </div>
  );
}

function GrowthProblem() {
  const problems = [
    [
      "Not showing up",
      "People search, but your business is difficult to find.",
    ],
    [
      "Not being understood",
      "Your offering isn't clear across search or AI experiences.",
    ],
    ["Not converting", "Visitors arrive, but the next step is unclear."],
  ];
  return (
    <section
      className={`${styles.container} ${styles.problem}`}
      aria-labelledby="growth-problem"
      data-reveal
    >
      <div className={styles.sectionIntro}>
        <h2 id="growth-problem">
          A great website
          <br />
          shouldn’t be <em>invisible.</em>
        </h2>
        <p>
          A well-built website is only useful if people can find it, understand
          it and take action. Growth Engine helps identify and address the
          barriers that prevent those things from happening.
        </p>
      </div>
      <dl className={styles.problems}>
        {problems.map(([title, text]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function GrowthDiscoveryJourney() {
  const steps = [
    [
      "Discover",
      "A customer searches for a relevant product, service or solution.",
    ],
    [
      "Understand",
      "Search and AI experiences surface information to help them evaluate options.",
    ],
    [
      "Evaluate",
      "They explore your website, service offering and supporting evidence.",
    ],
    ["Connect", "A clear contact path helps them take the next step."],
  ];
  return (
    <section
      className={`${styles.container} ${styles.journey}`}
      id="sample-journey"
      aria-labelledby="growth-journey-title"
    >
      <div className={styles.journeyIntro} data-reveal>
        <p className={styles.eyebrow}>THE DISCOVERY JOURNEY</p>
        <h2 id="growth-journey-title" data-growth-section="journey">
          <span id="growth-map-title">
            From a question
            <br />
            to a <em>conversation.</em>
          </span>
        </h2>
      </div>
      <ol className={styles.journeySteps}>
        {steps.map(([title, text], index) => (
          <li key={title} data-reveal data-reveal-delay={index * 0.07}>
            <span className={styles.journeyIcon}>
              <JourneyIcon index={index} />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <details className={`${styles.compactDetails} ${styles.buyerExamples}`}>
        <summary>
          See a buyer journey in practice <span aria-hidden="true">+</span>
        </summary>
        <GrowthJourneys />
      </details>
    </section>
  );
}

function GrowthDeliverables({ service }: { service: GrowthService }) {
  return (
    <section
      className={`${styles.container} ${styles.section}`}
      id="deliverables"
      aria-labelledby="growth-delivery-title"
    >
      <div className={styles.sectionIntro} data-reveal>
        <div>
          <p className={styles.eyebrow}>PRACTICAL DELIVERABLES</p>
          <h2 id="growth-delivery-title" data-growth-section="deliverables">
            Know what gets reviewed.
            <br />
            <em>Know what gets shipped.</em>
          </h2>
        </div>
        <p>
          We agree the pages, deliverables and verification before work begins.
          Not every engagement includes every workstream.
        </p>
      </div>
      <dl className={styles.deliveryRows}>
        {growthWorkstreams.map((item) => (
          <div key={item.id}>
            <dt>{item.title}</dt>
            <dd>
              <span>May be reviewed</span>
              {item.review}
            </dd>
            <dd>
              <span>Example output</span>
              {item.output}
            </dd>
          </div>
        ))}
      </dl>
      <details className={`${styles.compactDetails} ${styles.auditDetails}`}>
        <summary>
          See sample findings and how the work is delivered{" "}
          <span aria-hidden="true">+</span>
        </summary>
        <GrowthAuditPreview />
        <dl className={styles.outputRows}>
          {service.outputs.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
        <h3 id="growth-method-title">
          Find the bottleneck. Fix what matters. Measure the change.
        </h3>
        <ol className={styles.methodSteps}>
          {service.process.map((item) => (
            <li key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <p>
          If Search Console has limited history, I document the technical
          baseline and note which reports need more time.
        </p>
        <h3 id="growth-engagement-title">
          Start where your site needs it most.
        </h3>
        <dl className={styles.outputRows}>
          <div>
            <dt>Audit &amp; Roadmap</dt>
            <dd>
              A scoped visibility, content and conversion review with priorities
              and verification steps.
            </dd>
          </div>
          <div>
            <dt>Implementation Sprint</dt>
            <dd>
              A defined set of technical, page or conversion changes, shipped
              and checked.
            </dd>
          </div>
          <div>
            <dt>Ongoing Improvement</dt>
            <dd>
              Agreed review dates, measured experiments and site updates when
              the evidence supports them.
            </dd>
          </div>
        </dl>
      </details>
      <p className={styles.scopeNote}>{service.limits}</p>
    </section>
  );
}

function GrowthEvidence() {
  return (
    <section
      className={`${styles.container} ${styles.evidence}`}
      aria-labelledby="growth-proof-title"
      data-reveal
    >
      <div>
        <p className={styles.eyebrow}>ACTUAL WORK</p>
        <h2 id="growth-proof-title">
          Evidence, not
          <br />
          empty <em>promises.</em>
        </h2>
        <p>
          These self-directed demos show service clarity and working visitor
          paths. They are interface examples, not measured SEO or conversion
          results.
        </p>
        <Link href="/about/" className={styles.textLink}>
          Meet Hamid, independent developer <Arrow diagonal />
        </Link>
      </div>
      <div className={styles.proofProjects}>
        {[
          {
            slug: "bridal-house",
            name: "Bridal House",
            alt: "Bridal House homepage and collection navigation.",
          },
          {
            slug: "editing-julian",
            name: "Editing Julian",
            alt: "Editing Julian homepage and video portfolio.",
          },
        ].map((item) => (
          <Link
            key={item.slug}
            href={`/work/${item.slug}/`}
            {...projectLinkData(item.slug, "growth_evidence", "story")}
          >
            <ResponsiveImage
              src={`/images/projects/${item.slug}.webp`}
              alt={item.alt}
              width={1440}
              height={900}
              sizes="112px"
            />
            <span>
              <strong>{item.name}</strong>
              <small>Self-directed demo</small>
            </span>
            <Arrow diagonal />
          </Link>
        ))}
      </div>
      <div className={styles.proofLinks}>
        <Link href="/work/">
          View relevant work <Arrow diagonal />
        </Link>
        <Link href="/testimonials/">
          Watch client testimonials <Arrow diagonal />
        </Link>
        <a href="/sitemap.xml">
          Published sitemap <Arrow diagonal />
        </a>
        <a href="/robots.txt">
          Crawl rules <Arrow diagonal />
        </a>
      </div>
    </section>
  );
}

function GrowthBusinessTypes({ service }: { service: GrowthService }) {
  return (
    <section
      className={`${styles.container} ${styles.business}`}
      aria-labelledby="growth-audience-title"
      data-reveal
    >
      <div>
        <p className={styles.eyebrow}>YOUR STARTING POINT</p>
        <h2 id="growth-audience-title">
          Different starting points.
          <br />
          <em>One practical approach.</em>
        </h2>
        <p>
          The right scope starts with the website you have, the people you want
          to reach and the work ready to implement.
        </p>
      </div>
      <div className={styles.businessRows}>
        {service.fit.map((item) => (
          <article key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <p className={styles.firstStep}>
              <strong>First step:</strong> {item.firstStep}
            </p>
            {item.id === "agency" ? (
              <Link href="/for-agencies/" className={styles.textLink}>
                Explore agency partnerships <Arrow diagonal />
              </Link>
            ) : (
              <GrowthCta placement={`audience_${item.id}`} inline>
                {item.id === "founder"
                  ? "Discuss a launch"
                  : "Discuss your existing site"}
              </GrowthCta>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function GrowthLocalVisibility() {
  const market = markets.growth;
  return (
    <section
      className={`${styles.container} ${styles.local} service-local-context`}
      aria-labelledby="service-market-title"
      data-reveal
    >
      <div className={styles.sectionIntro}>
        <div>
          <p className={styles.eyebrow}>LOCAL FOCUS</p>
          <h2 id="service-market-title">{market.heading}</h2>
        </div>
        <div>
          <p>{market.summary}</p>
          <p className={styles.localNote}>
            I’m Hamid, an independent developer based in Pakistan. Local search
            work uses genuine service information, accurate business details and
            practical enquiry paths.
          </p>
        </div>
      </div>
      <details className={styles.compactDetails}>
        <summary>
          Local search scope and common questions{" "}
          <span aria-hidden="true">+</span>
        </summary>
        <div className={styles.localAnswers}>
          <h3 id="quote-factors">What shapes the quote?</h3>
          <p>{market.costFactors}</p>
          {market.questions.map((item) => (
            <div key={item.id}>
              <h3 id={item.id}>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </details>
      <div className={styles.inlineLinks}>
        {market.evidence.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
            <Arrow diagonal />
          </Link>
        ))}
      </div>
    </section>
  );
}

function GrowthResources({ service }: { service: GrowthService }) {
  return (
    <section
      className={`${styles.container} ${styles.resources} growth-reading`}
      aria-labelledby="growth-reading-title"
      data-reveal
    >
      <h2 id="growth-reading-title">
        Explore the thinking
        <br />
        <em>behind the work.</em>
      </h2>
      <div>
        <ul>
          {growthReading.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                data-site-event={
                  item.href === "/plan/" ? "planner_open" : undefined
                }
              >
                {item.label}
                <Arrow diagonal />
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.inlineLinks}>
          {service.related.map(serviceBySlug).map(
            (item) =>
              item && (
                <Link key={item.slug} href={`/${item.slug}/`}>
                  {item.displayName}
                  <Arrow diagonal />
                </Link>
              ),
          )}
          <Link href="/services/">
            All services
            <Arrow diagonal />
          </Link>
        </div>
      </div>
    </section>
  );
}

function GrowthFinalCta() {
  return (
    <section
      className={`${styles.container} ${styles.finalCta}`}
      aria-labelledby="growth-close-title"
    >
      <h2 id="growth-close-title">
        Stop blending in.
        <br />
        Start getting <em>found.</em>
      </h2>
      <p>
        Let’s identify what’s limiting your visibility and build a practical
        plan to improve it.
      </p>
      <div>
        <GrowthCta placement="closing" />
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsapp}
          data-contact-context="growth_engine"
        >
          Message on WhatsApp <Arrow diagonal />
        </a>
      </div>
    </section>
  );
}

export function GrowthOverview({ service }: { service: GrowthService }) {
  return (
    <>
      <GrowthInteractions
        resources={[
          ...growthReading.map((item) => item.href),
          "/about/",
          "/work/",
          "/for-agencies/",
          "/services/",
          "/testimonials/",
          "/sitemap.xml",
          "/robots.txt",
          ...service.related.map((slug) => `/${slug}/`),
        ]}
      />
      <GrowthHero />
      <GrowthProblem />
      <section
        id="whats-included"
        className={`${styles.container} ${styles.workstreams}`}
        aria-labelledby="growth-workstreams-title"
      >
        <div className={styles.sectionIntro} data-reveal>
          <div>
            <p className={styles.eyebrow}>THE WORKSTREAMS</p>
            <h2 id="growth-workstreams-title" data-growth-section="workstreams">
              One Growth Engine.
              <br />
              <em>Five practical workstreams.</em>
            </h2>
          </div>
          <p>
            A focused set of services that work together to improve
            discoverability, clarity and the way visitors engage with your
            business.
          </p>
        </div>
        <GrowthWorkstreams />
      </section>
      <GrowthDiscoveryJourney />
      <GrowthDiagnostic />
      <GrowthDeliverables service={service} />
      <GrowthEvidence />
      <GrowthBusinessTypes service={service} />
      <GrowthLocalVisibility />
      <div className={`${styles.container} ${styles.faq}`}>
        <EditorialFAQ
          context="growth"
          titleId="growth-faq-title"
          items={service.faqs.map((faq) => ({
            question: faq.q,
            answer: (
              <>
                {faq.a}
                {faq.source && (
                  <>
                    {" "}
                    <a href={faq.source.url}>{faq.source.label}</a>.
                  </>
                )}
              </>
            ),
          }))}
        />
      </div>
      <GrowthResources service={service} />
      <GrowthFinalCta />
    </>
  );
}
