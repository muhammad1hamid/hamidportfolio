import Link from "next/link";
import { absolute, pageSchema } from "@/data/seo";
import { JsonLd } from "./JsonLd";
import { EditorialPageFlow } from "@/components/ui/EditorialPageFlow";

type Crumb = { label: string; href: string };
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const crumbs = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {crumbs.map((item, i) => (
            <li key={item.href}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === crumbs.length - 1 ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": absolute(`${items.at(-1)?.href || "/"}#breadcrumb`),
          itemListElement: crumbs.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            item: absolute(item.href),
          })),
        }}
      />
    </>
  );
}
export function ContentPage({
  path,
  title,
  intro,
  afterTitle,
  label,
  byline = "Hamid",
  crumbs,
  children,
  type,
  mainEntity,
  className,
  fullWidthSections = false,
}: {
  path: string;
  title: string;
  intro: string;
  afterTitle?: React.ReactNode;
  label: string;
  byline?: string;
  crumbs?: Crumb[];
  children: React.ReactNode;
  type?: string;
  mainEntity?: string;
  className?: string;
  fullWidthSections?: boolean;
}) {
  const content = (
    <>
      <Breadcrumbs items={crumbs || [{ label, href: path }]} />
      <header className="content-hero">
        <span className="eyebrow">
          <i className="accent-dot" /> {label} / {byline}
        </span>
        <h1>{title}</h1>
        {afterTitle}
        <p>{intro}</p>
      </header>
      {children}
      <JsonLd
        data={pageSchema(path, title, intro, {
          type,
          mainEntity,
          breadcrumb: true,
        })}
      />
    </>
  );
  return (
    <main
      id="main"
      className={`content-page${fullWidthSections ? "" : " wrap"}${className ? ` ${className}` : ""}`}
    >
      {fullWidthSections ? (
        <EditorialPageFlow>{content}</EditorialPageFlow>
      ) : (
        content
      )}
    </main>
  );
}
// Compatibility export: all existing page callers share the canonical banner.
export { ProjectConversionCTA as ProjectCta } from "@/components/shared/ProjectConversionCTA";
