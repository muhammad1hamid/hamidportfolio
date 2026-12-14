import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { interactiveCapabilities } from "@/data/interactive-capabilities";
import { InteractiveCapabilitiesList } from "./InteractiveCapabilitiesList";
import styles from "./InteractiveCapabilities.module.css";

export function InteractiveCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className={`wrap ${styles.section}`}
      aria-labelledby="capabilities-showcase-title"
    >
      <header className={styles.header}>
        <div>
          <h2 id="capabilities-showcase-title" className={styles.heading}>
            <span data-reveal>What I build.</span>
            <em data-reveal data-reveal-delay="0.06">
              See it in context.
            </em>
          </h2>
          <p className={styles.intro} data-reveal data-reveal-delay="0.1">
            Each service reveals a visual example or short preview so you can
            see the work in action, not just read about it.
          </p>
        </div>
        <Link href="/services/" className={styles.directory} data-reveal>
          Explore all services <Arrow diagonal />
        </Link>
      </header>
      <InteractiveCapabilitiesList capabilities={interactiveCapabilities} />
    </section>
  );
}
