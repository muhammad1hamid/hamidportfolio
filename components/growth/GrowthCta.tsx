import Link from "next/link";
import { growthContactHref } from "@/data/growth-engine";
import { Arrow } from "@/components/ui/Arrow";
import styles from "./GrowthPage.module.css";

export function GrowthCta({
  placement,
  children = "Discuss your growth",
  inline = false,
}: {
  placement: string;
  children?: React.ReactNode;
  inline?: boolean;
}) {
  return (
    <Link
      href={growthContactHref}
      className={inline ? styles.textLink : styles.primary}
      data-site-event="growth_cta_click"
      data-growth-placement={placement}
    >
      {children}
      <Arrow diagonal />
    </Link>
  );
}
