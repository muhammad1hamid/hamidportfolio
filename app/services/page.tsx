import { JsonLd } from "@/components/seo/JsonLd";
import { ServicesOverview } from "@/components/services/ServicesOverview";
import styles from "@/components/services/ServicesPage.module.css";
import { pageMeta, pageSchema } from "@/data/seo";

const title = "Web Development, SEO & AI Automation Services | Hamid";
const description =
  "Explore Hamid’s services for building a website, improving search and AI visibility, automating work and helping customers get answers.";
export const metadata = pageMeta(title, description, "/services/");

export default function ServicesPage() {
  return (
    <main id="main" className={styles.page} data-services-overview>
      <ServicesOverview />
      <JsonLd
        data={pageSchema("/services/", title, description, {
          type: "CollectionPage",
          breadcrumb: true,
        })}
      />
    </main>
  );
}
