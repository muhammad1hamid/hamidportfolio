import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePages, serviceBySlug } from "@/data/services";
import { enquiryHref, serviceForPath } from "@/data/project-enquiry.mjs";
import { pageMeta, serviceSchema } from "@/data/seo";
import { ContentPage, ProjectCta } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceDecisions } from "@/components/seo/ServiceDecisions";
import { ServiceLocalContext } from "@/components/seo/ServiceLocalContext";
import {
  ServiceBuyerGuide,
  ServiceSectionLinks,
} from "@/components/seo/ServiceBuyerGuide";
import { GrowthEngine } from "@/components/seo/GrowthEngine";
import { WebDevelopmentWork } from "@/components/seo/WebDevelopmentWork";
import { site } from "@/data/site";
import { EditorialFAQ } from "@/components/ui/EditorialFAQ";
import { DeliveryEvidence } from "@/components/seo/DeliveryEvidence";

export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map((service) => ({ service: service.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const service = serviceBySlug((await params).service);
  if (!service) notFound();
  return pageMeta(service.title, service.description, `/${service.slug}/`);
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const service = serviceBySlug((await params).service);
  if (!service) notFound();
  if (service.deliverables) return <GrowthEngine service={service} />;
  const path = `/${service.slug}/`;
  const web = service.slug === "web-development";
  const contactHref = enquiryHref(serviceForPath(path), "services");
  return (
    <ContentPage
      path={path}
      title={service.heading}
      intro={service.intro}
      label={web ? "Independent web development" : service.name}
      byline={web ? site.personName : undefined}
      mainEntity={`${path}#service`}
      fullWidthSections
      crumbs={[
        { label: "Services", href: "/services/" },
        { label: service.name, href: path },
      ]}
    >
      <div className="content-actions hero-page-actions">
        <Link className="button button-accent" href={contactHref}>
          {web ? "Discuss your project" : "Discuss this service"} ↗
        </Link>
        <Link className="text-link" href="/work/">
          {web ? "Explore selected work" : "Explore actual website work"} ↗
        </Link>
      </div>
      <ServiceSectionLinks slug={service.slug} />
      {web ? null : (
        <>
          <ServiceDecisions slug={service.slug} />
          <ServiceLocalContext slug={service.slug} />
        </>
      )}
      <div className="content-two-columns">
        <section>
          <h2 id="problem">The problem to solve</h2>
          <p>{service.problem}</p>
        </section>
        <section>
          <h2 id="audience">Who it suits</h2>
          <p>{service.audience}</p>
        </section>
      </div>
      <section className="content-section">
        <span className="eyebrow">An agreed scope</span>
        <h2 id="service-scope">
          {web
            ? "What I build for Islamabad businesses."
            : "What we can build around."}
        </h2>
        <ul className="feature-grid">
          {service.features.map((feature, i) => (
            <li key={feature}>
              <span aria-hidden="true">0{i + 1}</span>
              <p>{feature}</p>
            </li>
          ))}
        </ul>
      </section>
      {web && (
        <>
          <WebDevelopmentWork />
          <ServiceDecisions slug={service.slug} />
          <ServiceLocalContext slug={service.slug} />
        </>
      )}
      <section className="content-section">
        <h2 id="delivery-process">How the work moves forward</h2>
        <ol className={web ? "content-steps website-steps" : "content-steps"}>
          {service.flow.map((step, i) => (
            <li key={step}>
              <span aria-hidden="true">0{i + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
        {web && (
          <div className="related-links">
            <Link href="/insights/mobile-website-launch-checklist/">
              Mobile launch checks ↗
            </Link>
            <Link href="/blog/business-website-brief/">
              Website brief guide ↗
            </Link>
          </div>
        )}
      </section>
      <div className="content-two-columns">
        <section>
          <h2 id="use-case">A practical use case</h2>
          <p>{service.example}</p>
        </section>
        <section>
          <h2 id="integration-decisions">Tools and integration decisions</h2>
          <p>{service.integration}</p>
        </section>
      </div>
      {web ? null : service.slug === "landing-page-development" ? (
        <aside className="content-proof">
          <h2 id="project-examples">
            See the work, then discuss your direction.
          </h2>
          <p>
            Explore supplied live websites, actual desktop and mobile
            screenshots, and the experience notes behind selected projects.
          </p>
          <Link href="/case-studies/" className="text-link">
            Read project experience notes ↗
          </Link>
          <Link href="/testimonials/" className="text-link">
            Watch client video testimonials ↗
          </Link>
        </aside>
      ) : (
        <aside className="content-proof">
          <h2 id="project-examples">Start with your process.</h2>
          <p>
            Bring an example of the enquiry or task you want to improve. We can
            assess feasibility and define a small pilot. Published website work
            is available in the portfolio; completed automation results are not
            claimed here.
          </p>
          <Link href="/blog/" className="text-link">
            Read practical planning guides ↗
          </Link>
        </aside>
      )}
      {web && <DeliveryEvidence kind="website" />}
      {service.slug === "workflow-automation" && (
        <DeliveryEvidence kind="workflow" />
      )}
      <ServiceBuyerGuide slug={service.slug} />
      <EditorialFAQ
        context={service.slug}
        items={service.faqs.map((faq) => ({
          question: faq.q,
          answer: faq.a,
          links: "links" in faq ? faq.links : undefined,
        }))}
      />
      <section className="content-section">
        <h2 id="connected-services">Connected services</h2>
        <div className="related-links">
          {service.related.map((slug) => {
            const related = serviceBySlug(slug)!;
            return (
              <Link key={slug} href={`/${slug}/`}>
                {related.name} ↗
              </Link>
            );
          })}
        </div>
      </section>
      <ProjectCta contactHref={contactHref} />
      <p className="article-byline">
        Scope discussed with{" "}
        <Link href="/about/">{web ? site.personName : "Hamid"}</Link> ·{" "}
        <Link href="/answers/">Project questions</Link> ·{" "}
        <Link href="/editorial-policy/">Content standards</Link>
      </p>
      <JsonLd data={serviceSchema(service)} />
    </ContentPage>
  );
}
