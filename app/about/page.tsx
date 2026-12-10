import { AboutHero } from "@/components/about/AboutHero";
import {
  AboutApproach,
  AboutProofNote,
  AboutRole,
  AboutServices,
} from "@/components/about/AboutSections";
import { Work } from "@/components/projects/Work";
import { ProjectConversionCTA } from "@/components/shared/ProjectConversionCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import { pageMeta, pageSchema } from "@/data/seo";
import styles from "@/components/about/AboutPage.module.css";

const title = "The person behind the work.";
const intro = `I’m ${site.personName}, an independent developer and the founder of ElevateX. I work from Pakistan with businesses and agencies worldwide.`;
export const metadata = pageMeta(
  "About Hamid — Independent Developer & ElevateX Founder",
  "Meet Muhammad Hamid, a Pakistan-based developer and ElevateX founder working across websites, search and AI visibility, and automation.",
  "/about/",
);
export default function AboutPage() {
  return (
    <main id="main" className={styles.page}>
      <AboutHero />
      <AboutRole />
      <AboutServices />
      <AboutApproach />
      <Work variant="about" />
      <AboutProofNote />
      <div className="wrap">
        <ProjectConversionCTA analyticsContext="about" />
      </div>
      <JsonLd
        data={pageSchema("/about/", title, intro, {
          type: "AboutPage",
          mainEntity: "/#person",
          breadcrumb: true,
        })}
      />
    </main>
  );
}
