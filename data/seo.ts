import type { Metadata } from "next";
import { site } from "./site";
import { servicePages } from "./services";
import { articles } from "./articles";
import { insights, insightPath } from "./insights";
import { storyProjects } from "./projects";
import { projectDetails } from "./project-details";
import experiencePages from "./experience-pages.json";
import {
  homepageSocial,
  representativePortrait,
  socialImageFor,
} from "./social-preview";

export const absolute = (path: string) => new URL(path, `${site.url}/`).href;
export const pageMeta = (
  title: string,
  description: string,
  path: string,
  image?: string,
  articleDate?: string,
  modifiedDate = articleDate,
): Metadata => {
  const preview = socialImageFor(path);
  const social =
    path === "/"
      ? homepageSocial
      : path === "/web-development/"
        ? {
            title: "Web Developer in Islamabad — Muhammad Hamid",
            description:
              "Explore Muhammad Hamid’s website projects, compare build options and plan a custom website or landing page for your Islamabad business.",
          }
        : { title, description };
  const { title: socialTitle, description: socialDescription } = social;
  const imageUrl = absolute(image || preview.image);
  const imageType = /\.png$/i.test(imageUrl) ? "image/png" : "image/jpeg";
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: site.noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url: absolute(path),
      type: articleDate ? "article" : "website",
      siteName: "HAMID",
      locale: "en_US",
      ...(articleDate
        ? {
            publishedTime: articleDate,
            modifiedTime: modifiedDate,
            authors: [absolute("/about/")],
          }
        : {}),
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          type: imageType,
          width: 1200,
          height: 630,
          alt: preview.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description:
        path === "/" ? homepageSocial.twitterDescription : socialDescription,
      images: [{ url: imageUrl, alt: preview.alt }],
    },
  };
};

export const publicRoutes: {
  path: string;
  modified?: string;
}[] = [
  { path: "/" },
  ...experiencePages.map((page) => ({ path: page.path })),
  ...[
    "services",
    "for-agencies",
    "about",
    "contact",
    "privacy",
    "work",
    "case-studies",
    "blog",
    "insights",
  ].map((slug) => ({ path: `/${slug}/` })),
  ...servicePages.map((service) => ({
    path: `/${service.slug}/`,
  })),
  ...storyProjects.map((project) => ({
    path: project.detailUrl,
    modified: projectDetails[project.id]?.reviewedAt,
  })),
  ...articles.map((article) => ({
    path: `/blog/${article.slug}/`,
    modified: article.modified || article.date,
  })),
  ...insights.map((insight) => ({
    path: insightPath(insight.slug),
    modified: insight.modified || insight.date,
  })),
];

export const entityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": absolute("/#person"),
      name: site.personName,
      alternateName: site.name,
      url: absolute("/about/"),
      image: absolute(representativePortrait.image),
      jobTitle: site.role,
      description: site.description,
      homeLocation: { "@type": "Country", name: "Pakistan" },
      sameAs: [site.linkedin, site.instagram, site.youtube],
      knowsAbout: site.expertise,
      worksFor: { "@id": absolute("/#organization") },
      affiliation: { "@id": `${site.agency.url}#organization` },
    },
    {
      "@type": "Organization",
      "@id": absolute("/#organization"),
      name: site.name,
      url: absolute("/"),
      description:
        "Hamid's independent web development, search and AI visibility, and automation practice, based in Pakistan and working remotely with businesses and agencies.",
      logo: absolute("/apple-touch-icon.png"),
      founder: { "@id": absolute("/#person") },
      areaServed: [
        { "@type": "City", name: site.serviceArea },
        { "@type": "Country", name: "Pakistan" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.telephone,
        email: site.email,
        contactType: "Project enquiries",
        url: site.whatsapp,
      },
    },
    {
      "@type": "Organization",
      "@id": `${site.agency.url}#organization`,
      name: site.agency.name,
      alternateName: site.agency.alternateName,
      url: site.agency.url,
      founder: { "@id": absolute("/#person") },
    },
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: site.name,
      url: absolute("/"),
      description: site.description,
      publisher: { "@id": absolute("/#organization") },
      inLanguage: "en",
    },
  ],
};

export function pageSchema(
  path: string,
  name: string,
  description: string,
  {
    type = "WebPage",
    mainEntity,
    breadcrumb = false,
  }: { type?: string; mainEntity?: string; breadcrumb?: boolean } = {},
) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": absolute(`${path}#webpage`),
    url: absolute(path),
    name,
    description,
    isPartOf: { "@id": absolute("/#website") },
    about: { "@id": absolute(mainEntity || "/#organization") },
    ...(breadcrumb && {
      breadcrumb: { "@id": absolute(`${path}#breadcrumb`) },
    }),
    primaryImageOfPage: {
      "@type": "ImageObject",
      "@id": absolute(`${path === "/about/" ? "/" : path}#primaryimage`),
      url: absolute(
        path === "/" || path === "/about/"
          ? representativePortrait.image
          : socialImageFor(path).image,
      ),
      width:
        path === "/" || path === "/about/"
          ? representativePortrait.width
          : 1200,
      height:
        path === "/" || path === "/about/"
          ? representativePortrait.height
          : 630,
      caption:
        path === "/" || path === "/about/"
          ? representativePortrait.alt
          : socialImageFor(path).alt,
    },
    ...(mainEntity && { mainEntity: { "@id": absolute(mainEntity) } }),
    inLanguage: "en",
  };
}

export function serviceSchema(
  service: { slug: string; name: string; description: string },
  serviceType = service.name,
) {
  const path = `/${service.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absolute(`${path}#service`),
    name: service.name,
    serviceType,
    description: service.description,
    url: absolute(path),
    provider: {
      "@id": absolute(
        service.slug === "web-development" ? "/#person" : "/#organization",
      ),
    },
    areaServed: [
      { "@type": "City", name: site.serviceArea },
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Place", name: "Remote / worldwide" },
    ],
    mainEntityOfPage: { "@id": absolute(`${path}#webpage`) },
  };
}
