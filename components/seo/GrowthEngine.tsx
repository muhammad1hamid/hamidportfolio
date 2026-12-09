import type { GrowthService } from "@/data/services";
import { pageSchema, serviceSchema } from "@/data/seo";
import { JsonLd } from "./JsonLd";
import { GrowthOverview } from "@/components/growth/GrowthOverview";
import styles from "@/components/growth/GrowthPage.module.css";

export function GrowthEngine({ service }: { service: GrowthService }) {
  return (
    <main
      id="main"
      className={`${styles.page} growth-page`}
      data-growth-overview
    >
      <GrowthOverview service={service} />
      <JsonLd
        data={pageSchema("/growth/", service.title, service.description, {
          mainEntity: "/growth/#service",
          breadcrumb: true,
        })}
      />
      <JsonLd data={serviceSchema(service, service.descriptor)} />
    </main>
  );
}
