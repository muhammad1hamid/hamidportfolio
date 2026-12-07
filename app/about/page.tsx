import Link from "next/link";
import { About } from "@/components/sections/About";
import { site } from "@/data/site";
import { pageMeta } from "@/data/seo";
import { ContentPage, ProjectCta } from "@/components/seo/ContentPage";
export const metadata = pageMeta(
  "About Hamid — Independent Developer & ElevateX Founder",
  "Meet Muhammad Hamid, a Pakistan-based developer and ElevateX founder working across websites, search and AI visibility, and automation.",
  "/about/",
);
export default function AboutPage() {
  return (
    <ContentPage
      path="/about/"
      title="The person behind the work."
      intro={`I’m ${site.personName}, an independent developer and the founder of ElevateX. I work from Pakistan with businesses and agencies worldwide.`}
      label="About"
      type="AboutPage"
      mainEntity="/#person"
    >
      <About />
      <section className="content-section">
        <h2 id="working-together">
          Working together in Islamabad and remotely.
        </h2>
        <p>{site.meetingNote}</p>
        <p>
          Start with your current website or process and the change you need. We
          agree the scope, access, review stages and handover for the project.
        </p>
        <Link className="text-link" href="/services/">
          Explore services for your business ↗
        </Link>
      </section>
      <section className="content-section">
        <h2 id="independent-practice">Work with a builder, directly.</h2>
        <p>
          My work connects visual direction with practical implementation:
          websites that explain an offer, pages that answer the questions buyers
          search for, and automation grounded in the way a team operates.
        </p>
        <div className="related-links">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            {site.personName} on LinkedIn ↗
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Hamid on Instagram ↗
          </a>
          <a href={site.agency.url} target="_blank" rel="noopener noreferrer">
            ElevateX ↗
          </a>
        </div>
      </section>
      <section className="content-section">
        <h2 id="portfolio-proof">Explore before we talk.</h2>
        <p>
          The portfolio includes actual website captures and live links. Project
          walkthroughs explain visible features and visitor journeys.
          Self-directed demos identify my confirmed contribution on their
          project pages; their fictional business details and sample results are
          not client outcomes. ElevateX Lab is my official agency website.
          Client video testimonials have their own watch pages, separate from
          the demos.
        </p>
        <div className="related-links">
          <Link href="/work/">Website portfolio ↗</Link>
          <Link href="/work/realnet-property/">
            RealNet design and development demo ↗
          </Link>
          <Link href="/work/elevate-x/">My official agency website ↗</Link>
          <Link href="/services/">Explore services ↗</Link>
          <Link href="/growth/">Search and AI visibility ↗</Link>
          <Link href="/testimonials/">Client video testimonials ↗</Link>
          <Link href="/editorial-policy/">How examples are presented</Link>
          <Link href="/plan/" data-site-event="planner_open">
            Prepare a project brief
          </Link>
        </div>
      </section>
      <ProjectCta />
    </ContentPage>
  );
}
