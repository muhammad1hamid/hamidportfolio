"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ServiceCategory } from "@/data/services-overview";
import { trackGoogleEvent } from "@/data/google-analytics";
import { Arrow } from "@/components/ui/Arrow";
import { ServiceArtwork } from "./ServiceArtwork";
import { ServiceIcon } from "./ServiceIcon";
import styles from "./ServicesPage.module.css";

function CategoryDisclosure({ category }: { category: ServiceCategory }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [expanded, setExpanded] = useState<boolean>();
  useEffect(() => {
    setExpanded(ref.current?.open ?? false);
  }, []);

  return (
    <details
      ref={ref}
      name="services-categories"
      className={styles.disclosure}
      data-service-category={category.id}
      onToggle={(event) => {
        const details = event.currentTarget;
        setExpanded(details.open);
        if (!details.open) return;
        // Native grouping, with a fallback for browsers without details[name].
        details
          .closest("[data-service-grid]")
          ?.querySelectorAll<HTMLDetailsElement>("details[open]")
          .forEach((other) => {
            if (other !== details) other.open = false;
          });
        trackGoogleEvent("services_category_expand", { category: category.id });
      }}
    >
      <summary
        className={styles.cardAction}
        aria-controls={`${category.id}-services`}
        aria-expanded={expanded}
      >
        <Arrow diagonal />
        <span className="sr-only">
          {expanded ? "Collapse" : "Explore"} {category.name} services
        </span>
      </summary>
      <div id={`${category.id}-services`} className={styles.servicePanel}>
        <p className={styles.panelLabel}>Choose your starting point</p>
        <ul>
          {category.services.map((service) => (
            <li key={service.slug}>
              <Link
                href={service.href}
                data-services-action="detail"
                data-service-category={category.id}
                data-service-slug={service.slug}
              >
                <span>
                  <strong>{service.name}</strong>
                  <span>{service.description}</span>
                </span>
                <Arrow diagonal />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export function ServiceCategoryGrid({
  categories,
}: {
  categories: ServiceCategory[];
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const page = gridRef.current?.closest("main[data-services-overview]");
    if (!page) return;
    const onClick = (event: Event) => {
      const anchor = (event.target as Element).closest<HTMLAnchorElement>(
        "a[data-services-action]",
      );
      if (!anchor || !page.contains(anchor)) return;
      const action = anchor.dataset.servicesAction;
      if (action === "detail") {
        const category = categories.find(
          (item) => item.id === anchor.dataset.serviceCategory,
        );
        const service = category?.services.find(
          (item) => item.slug === anchor.dataset.serviceSlug,
        );
        if (category && service)
          trackGoogleEvent("services_detail_click", {
            category: category.id,
            service: service.slug,
          });
      } else if (
        ["grid", "labs", "planner", "comparison", "agency"].includes(
          action || "",
        )
      ) {
        trackGoogleEvent("services_resource_click", { destination: action! });
      }
    };
    page.addEventListener("click", onClick);
    return () => page.removeEventListener("click", onClick);
  }, [categories]);

  return (
    <div className={styles.grid} ref={gridRef} data-service-grid>
      {categories.map((category, index) => (
        <article
          key={category.id}
          id={category.id}
          className={styles.card}
          data-category={category.id}
          aria-labelledby={`${category.id}-title`}
          data-reveal
          data-reveal-delay={(index % 2) * 0.08}
        >
          <div className={styles.cardFace}>
            <div className={styles.cardCopy}>
              <span className={styles.categoryIcon}>
                <ServiceIcon name={category.icon} />
              </span>
              <h3 id={`${category.id}-title`}>{category.name}</h3>
              <p>{category.description}</p>
            </div>
            <ServiceArtwork
              name={category.artwork}
              alt={category.artworkAlt}
              sizes="(min-width: 1440px) 340px, (min-width: 1100px) 28vw, (min-width: 768px) 44vw, 66vw"
              className={styles.cardArtwork}
            />
          </div>
          {category.services.length === 1 ? (
            <Link
              className={styles.cardAction}
              href={category.services[0].href}
              aria-label="Explore Growth Engine"
              data-services-action="detail"
              data-service-category={category.id}
              data-service-slug={category.services[0].slug}
            >
              <Arrow diagonal />
            </Link>
          ) : (
            <CategoryDisclosure category={category} />
          )}
        </article>
      ))}
    </div>
  );
}
