import { OutreachPlanner } from "@/components/outreach/OutreachPlanner";
import { Breadcrumbs } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  outreachDescription,
  outreachName,
  outreachPath,
} from "@/data/client-outreach";
import { experienceMeta } from "@/data/experience";
import { absolute, pageSchema } from "@/data/seo";

export const metadata = experienceMeta(outreachPath);

const application = outreachPath + "#application";

export default function ClientOutreachPlannerPage() {
  return (
    <>
      <OutreachPlanner
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "HAMID LABS", href: "/labs/" },
              { label: outreachName, href: outreachPath },
            ]}
          />
        }
      />
      <JsonLd
        data={pageSchema(outreachPath, outreachName, outreachDescription, {
          mainEntity: application,
          breadcrumb: true,
        })}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": absolute(application),
          name: outreachName,
          url: absolute(outreachPath),
          description: outreachDescription,
          applicationCategory: "BusinessApplication",
          browserRequirements:
            "JavaScript. Browser storage is required to resume a saved plan.",
          operatingSystem: "Modern web browser",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          creator: { "@id": absolute("/#person") },
          featureList: [
            "Guided prospect research and online presence audit",
            "Opportunity worksheet with a primary opportunity",
            "Personalized outreach drafts and follow-up planning",
            "Browser-local workspaces and printable reports",
          ],
        }}
      />
    </>
  );
}
