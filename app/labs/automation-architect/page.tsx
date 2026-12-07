import Link from "next/link";
import { pageMeta, pageSchema, absolute } from "@/data/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/ContentPage";
import { EditorialFAQ } from "@/components/ui/EditorialFAQ";
import { ProductPreview } from "@/automation-architect/components/ProductPreview";
import { industries } from "@/automation-architect/data/industries";
export const metadata = pageMeta(
  "Free Business Automation Planner — AI Automation Architect | Hamid",
  "Discover automation opportunities, edit workflows, simulate business requests and estimate operational time value. Free browser-local planning with PDF and JSON exports.",
  "/labs/automation-architect/",
);
const studio = "/labs/automation-architect/studio/";
export default function ArchitectPage() {
  return (
    <main id="main" className="aa-product-page">
      <div className="wrap">
        <Breadcrumbs
          items={[
            { label: "Labs", href: "/labs/" },
            {
              label: "Automation Architect",
              href: "/labs/automation-architect/",
            },
          ]}
        />
        <section className="aa-product-hero">
          <div className="aa-product-copy">
            <p className="aa-mark">
              HAMID LABS / INTERACTIVE BUSINESS INTELLIGENCE
            </p>
            <h1>
              Build a smarter
              <br />
              <em>way to work.</em>
            </h1>
            <p>
              Discover your biggest automation opportunities, design intelligent
              workflows, and create a personalized implementation blueprint —
              without writing a single line of code.
            </p>
            <div className="aa-actions">
              <a href={studio} rel="external" className="aa-button aa-primary">
                Build my automation plan <span aria-hidden="true">↗</span>
              </a>
              <a
                href={`${studio}?demo=restaurant`}
                rel="external"
                className="aa-button"
              >
                Explore a demo ↗
              </a>
            </div>
            <ul className="aa-trust">
              <li>Free to explore</li>
              <li>No account required</li>
              <li>Personalized workflows</li>
              <li>Downloadable blueprint</li>
            </ul>
          </div>
          <ProductPreview />
        </section>
        <section className="aa-product-intro">
          <h2>
            What deserves
            <br />
            <em>your attention?</em>
          </h2>
          <div>
            <p>
              Repeated questions. Requests copied between systems. A booking
              that still needs someone to confirm it.
            </p>
            <p>
              The Architect helps you separate a useful automation from a
              process that first needs a clearer owner, a better source or a
              simpler rule. AI is one option, not the answer to every task.
            </p>
            <Link href="/ai-agents/">
              Compare real AI-agent implementation scope ↗
            </Link>
          </div>
        </section>
        <section className="aa-how">
          <header>
            <p className="aa-overline">How the Architect works</p>
            <h2>Make the process visible.</h2>
          </header>
          <ol>
            <li>
              <strong>Understand the business</strong>
              <p>
                Choose one of twelve industries and describe the actual
                channels, workload and bottlenecks.
              </p>
            </li>
            <li>
              <strong>Choose an approach</strong>
              <p>
                Inspect why a rule, integration, AI-assisted step, dashboard or
                human process is recommended.
              </p>
            </li>
            <li>
              <strong>Design and test</strong>
              <p>
                Edit nodes and branches, then traverse the graph with supported,
                missing and unavailable scenarios.
              </p>
            </li>
            <li>
              <strong>Keep the blueprint</strong>
              <p>
                Review assumptions, readiness and implementation dependencies.
                Export a PDF, editable JSON or SVG diagram.
              </p>
            </li>
          </ol>
        </section>
        <section className="aa-industry-cases">
          <div>
            <p className="aa-overline">
              Different operations. Relevant starting points.
            </p>
            <h2>
              A plan for
              <br />
              <em>your kind of work.</em>
            </h2>
            <p>
              Industry questions and templates change with the selected
              business. Healthcare examples stay strictly administrative.
            </p>
          </div>
          <ul>
            {industries.map((i) => (
              <li key={i.id}>
                <strong>{i.name}</strong>
                <p>{i.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="aa-examples">
          <header>
            <h2>Try a complete sample blueprint.</h2>
            <p>
              Every demo is editable, synthetic and connected to the same studio
              engine. Opening one never silently replaces a saved project.
            </p>
          </header>
          <div>
            {[
              {
                id: "restaurant",
                title: "From enquiry to table request",
                text: "Inspect sample availability, missing details and a floor-team handoff.",
              },
              {
                id: "real-estate",
                title: "A better property enquiry",
                text: "Edit a budget condition and see the actual graph take a different path.",
              },
              {
                id: "clinic",
                title: "Reception, with clear boundaries",
                text: "Plan administrative requests and staff confirmation. No medical advice.",
              },
            ].map((example) => (
              <a
                key={example.id}
                href={`${studio}?demo=${example.id}`}
                rel="external"
              >
                <span>{example.title}</span>
                <p>{example.text}</p>
                <b>Open sample ↗</b>
              </a>
            ))}
          </div>
        </section>
        <section className="aa-value-explanation">
          <h2>
            Estimate the impact.
            <br />
            <em>Keep the assumptions.</em>
          </h2>
          <div>
            <p>
              Daily volume, task time, coverage, review effort and operating
              cost determine the calculator. Blank inputs stay unknown. Negative
              estimates remain negative.
            </p>
            <p>
              Time value is potential operating capacity, not guaranteed cash
              savings. Compare conservative, base and optimistic assumptions
              without inventing a return.
            </p>
            <a href={studio} rel="external" className="aa-button">
              Explore the impact calculator ↗
            </a>
          </div>
        </section>
      </div>
      <EditorialFAQ
        context="automation-architect"
        items={[
          {
            question: "Is this a generative AI application?",
            answer:
              "It designs AI-assisted systems using a deterministic, explainable planning engine and structured knowledge base. It does not call a language model or pretend fixed-rule responses are generated AI.",
          },
          {
            question: "Does it connect my accounts?",
            answer:
              "No. Every external operation is a labelled simulation. A real implementation needs the appropriate official provider, account authorization, permissions and a separate operating-cost review.",
          },
          {
            question: "Is the planner free to use?",
            answer:
              "The initial tool requires no account, paid AI API or additional software subscription. Existing website hosting limits still apply. Real connected systems may have provider or usage charges.",
          },
          {
            question: "Where is my project saved?",
            answer:
              "The studio stores a modest project in your browser. It does not automatically synchronize across devices. Download JSON as a backup, and avoid entering customer records, medical information or credentials.",
          },
          {
            question: "Are the estimates guaranteed?",
            answer:
              "No. The impact calculation uses your assumptions and shows the formulas. Readiness is a transparent planning assessment from your answers, not an independently validated benchmark.",
          },
          {
            question: "Can I plan and export on a phone?",
            answer:
              "Yes. The studio includes a mobile step explorer with explicit editing and connection controls, plus a touch canvas. PDF, JSON and workflow SVG exports do not require an email address.",
          },
        ]}
      />
      <section className="aa-product-final wrap">
        <h2>
          Your business.
          <br />
          <em>A clearer next step.</em>
        </h2>
        <p>Make the first plan useful before adding a real connection.</p>
        <a href={studio} rel="external" className="aa-button aa-primary">
          Build my automation plan ↗
        </a>
        <Link href="/contact/?source=architect&service=ai-automation">
          Discuss implementation with Hamid ↗
        </Link>
      </section>
      <JsonLd
        data={pageSchema(
          "/labs/automation-architect/",
          "AI Business Automation Architect",
          "A free browser-local automation planner and workflow simulation tool.",
          {
            mainEntity: "/labs/automation-architect/#application",
            breadcrumb: true,
          },
        )}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": absolute("/labs/automation-architect/#application"),
          name: "AI Business Automation Architect",
          url: absolute("/labs/automation-architect/"),
          applicationCategory: "BusinessApplication",
          operatingSystem: "Modern web browser",
          browserRequirements:
            "JavaScript and a modern browser; local storage is optional with JSON backup",
          description:
            "Deterministic business automation planning, editable workflows, simulated execution and assumption-based operational estimates.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          creator: { "@id": absolute("/#person") },
          featureList: [
            "Business discovery",
            "Explainable recommendations",
            "Editable workflow graph",
            "Deterministic simulation",
            "Impact calculator",
            "PDF and JSON export",
          ],
        }}
      />
    </main>
  );
}
