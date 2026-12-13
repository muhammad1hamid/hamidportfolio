import Link from "next/link";
import {
  ProjectMeta,
  ProjectStoryLink,
} from "@/components/projects/ProjectLinks";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { storyProjects } from "@/data/projects";
import { projectDetails } from "@/data/project-details";
import demoProjects from "@/data/demo-projects.json";

const examples = storyProjects.filter(({ id }) =>
  ["lumora-dental", "realnet-property", "bridal-house", "elevate-x"].includes(
    id,
  ),
);

export function WebDevelopmentWork() {
  return (
    <section className="content-section" aria-labelledby="project-examples">
      <h2 id="project-examples">Selected work relevant to your business.</h2>
      <p>
        Try a task your customers might need, such as choosing a treatment or
        saving a property. Each story shows desktop and mobile views.
      </p>
      <div className="story-index-grid">
        {examples.map((project) => {
          const role =
            project.proofType === "self-directed-demo"
              ? demoProjects[project.id as keyof typeof demoProjects].role
              : projectDetails[project.id].role;
          return (
            <article
              className="story-index-item"
              key={project.id}
              data-project={project.slug}
            >
              <ProjectVisual project={project} />
              <div className="project-entry-copy">
                <ProjectMeta project={project} />
                <h3>{project.title}</h3>
                <p>{project.featuredDescription ?? project.description}</p>
                <p>{role}</p>
                <ProjectStoryLink
                  project={project}
                  entry="web_development_evidence"
                />
              </div>
            </article>
          );
        })}
      </div>
      <div className="related-links">
        <Link href="/case-studies/">All project stories ↗</Link>
        <Link href="/testimonials/">Client perspectives ↗</Link>
        <Link href="/insights/hamid-intro-motion/">
          How the HAMID intro works ↗
        </Link>
      </div>
    </section>
  );
}
