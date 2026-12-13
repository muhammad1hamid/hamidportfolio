import Link from "next/link";
import { Work } from "@/components/projects/Work";
import { Arrow } from "@/components/ui/Arrow";
import { pageMeta, pageSchema } from "@/data/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/ContentPage";
import { projects, storyProjects } from "@/data/projects";
import { CurveExperience } from "@/components/curve/CurveExperience";
import { ProjectConversionCTA } from "@/components/shared/ProjectConversionCTA";

const title = `Website Portfolio — ${projects.length} Projects & Previews | Hamid`;
const description = `Browse ${projects.length} website experiences with real desktop and mobile captures, original website links and ${storyProjects.length} documented project stories.`;
export const metadata = pageMeta(title, description, "/work/");

export default function WorkPage() {
  return (
    <main id="main" className="archive-page curve-page">
      <CurveExperience>
        <div className="archive-heading wrap">
          <Breadcrumbs items={[{ label: "Work", href: "/work/" }]} />
          <div className="section-marker">
            <span>Work / The archive</span>
          </div>
          <h1>
            The work.
            <br />
            <em>The thinking behind it.</em>
          </h1>
          <p>
            Browse {projects.length} website experiences. Compare desktop and
            mobile captures, open live previews where available, or explore the
            decisions behind a project.{" "}
            <Link className="text-link" href="/web-development/">
              See how I build business websites ↗
            </Link>
          </p>
          <Link className="archive-stories-link" href="/case-studies/">
            <span>
              <strong>Go behind the work</strong>
              <small>
                {storyProjects.length} project stories with design decisions and
                visitor journeys
              </small>
            </span>
            <Arrow diagonal />
          </Link>
        </div>
        <Work archive />
        <div className="wrap">
          <ProjectConversionCTA analyticsContext="work_archive" />
        </div>
      </CurveExperience>
      <JsonLd
        data={pageSchema("/work/", title, description, {
          type: "CollectionPage",
          breadcrumb: true,
        })}
      />
    </main>
  );
}
