import Link from "next/link";
import styles from "./DeliveryEvidence.module.css";

type EvidenceKind = "search" | "website" | "workflow";

const evidence = {
  search: {
    title: "Inspect a dated search-readiness review.",
    attribution: "BeyondSEO-assisted review for Hamid",
    date: "2026-12-18",
    dateLabel: "18 December 2026",
    method:
      "Public HTML checks on 19 of 75 sitemap URLs, with partial browser checks on seven. The record includes scope, counts and the limits of the findings.",
    limit:
      "A technical sample from 15–18 December, before these page improvements. It does not prove indexing, rankings, AI citations or enquiry growth.",
    receipt: "/evidence/search-readiness-2026-12-18.json",
    reading: "/insights/portfolio-search-readiness/",
    readingLabel: "Read the audit method",
  },
  website: {
    title: "See how an enquiry path was checked.",
    attribution: "Hamid portfolio verification record",
    date: "2026-12-01",
    dateLabel: "1 December 2026",
    method:
      "A local production build was checked with controlled CAPTCHA and provider responses: accepted, rejected, unavailable and repeated submissions. The dated record lists the checks and source hashes.",
    limit:
      "Synthetic browser tests demonstrate interface behavior. They do not verify a live inbox or establish client conversion results.",
    receipt: "/evidence/enquiry-form-checks-2026-12-01.json",
    reading: "/insights/measure-whatsapp-enquiries/",
    readingLabel: "Understand enquiry measurements",
  },
  workflow: {
    title: "Inspect duplicate and retry checks.",
    attribution: "Automated verification for Hamid’s portfolio",
    date: "2026-12-18",
    dateLabel: "18 December 2026",
    method:
      "The enquiry endpoint was exercised with an in-memory store and test providers, including simultaneous requests, duplicate receipts and retries. The receipt lists the executed checks and source hashes.",
    limit:
      "Controlled endpoint tests, not a completed client automation result. No real CAPTCHA, email provider or receiving inbox was contacted.",
    receipt: "/evidence/enquiry-server-checks-2026-12-18.json",
    reading: "/insights/first-workflow-to-automate/",
    readingLabel: "Read the workflow test method",
  },
} satisfies Record<
  EvidenceKind,
  {
    title: string;
    attribution: string;
    date: string;
    dateLabel: string;
    method: string;
    limit: string;
    receipt: string;
    reading: string;
    readingLabel: string;
  }
>;

export function DeliveryEvidence({ kind }: { kind: EvidenceKind }) {
  const item = evidence[kind];
  const titleId = `delivery-evidence-${kind}`;
  return (
    <aside
      className={styles.evidence}
      aria-labelledby={titleId}
      data-delivery-evidence={kind}
    >
      <p className={styles.byline}>
        {item.attribution} · <time dateTime={item.date}>{item.dateLabel}</time>
      </p>
      <h2 id={titleId}>{item.title}</h2>
      <p>{item.method}</p>
      <div className={styles.links}>
        <Link href={item.reading}>
          {item.readingLabel} <span aria-hidden="true">↗</span>
        </Link>
        <a href={item.receipt}>
          Inspect the verification record (JSON){" "}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p className={styles.limit}>{item.limit}</p>
    </aside>
  );
}
