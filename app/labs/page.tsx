import Link from "next/link";
import { pageMeta, pageSchema } from "@/data/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/ContentPage";
import { ProductPreview } from "@/automation-architect/components/ProductPreview";
import { outreachPath } from "@/data/client-outreach";
export const metadata = pageMeta(
  "HAMID LABS — Practical Business Tools",
  "Explore free planning tools by Muhammad Hamid. Design a business automation workflow or research a prospect and prepare a personal outreach message.",
  "/labs/",
);
export default function LabsPage() {
  return (
    <main id="main" className="aa-labs-page wrap">
      <Breadcrumbs items={[{ label: "HAMID LABS", href: "/labs/" }]} />
      <header className="aa-labs-intro">
        <p className="aa-mark">HAMID LABS</p>
        <h1>
          Useful ideas.
          <br />
          <em>Working tools.</em>
        </h1>
        <p>
          Plan a business automation workflow or prepare outreach for your next
          prospect. Save your work and take it with you.
        </p>
      </header>
      <section className="aa-labs-product">
        <div>
          <p className="aa-overline">Browser-based planning</p>
          <h2>
            AI Business
            <br />
            Automation Architect
          </h2>
          <p>
            Discover where work repeats, design the process, inspect simulated
            outcomes and take away an implementation blueprint.
          </p>
          <Link
            className="aa-button aa-primary"
            href="/labs/automation-architect/"
          >
            Explore the Architect ↗
          </Link>
          <ul>
            <li>No account required</li>
            <li>No mandatory paid API</li>
            <li>Local project ownership</li>
          </ul>
        </div>
        <ProductPreview />
      </section>
      <section className="aa-labs-principles">
        <h2>Client Outreach Planner</h2>
        <p>
          Research a prospect, choose a business opportunity and draft a
          personal message with a five-stage checklist.
        </p>
        <Link href={outreachPath}>Open the Client Outreach Planner ↗</Link>
      </section>
      <section className="aa-labs-principles">
        <h2>Clarity before connection.</h2>
        <p>
          These tools demonstrate planning and software behavior. They do not
          impersonate live integrations, promise results or require you to
          become a lead. Your next useful step should be yours to choose.
        </p>
        <Link href="/ai-automation/">How Hamid scopes actual automation ↗</Link>
      </section>
      <JsonLd
        data={pageSchema(
          "/labs/",
          "HAMID LABS",
          "Browser-based business automation and client outreach planning tools by Hamid.",
          { breadcrumb: true },
        )}
      />
    </main>
  );
}
