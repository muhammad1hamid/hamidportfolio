import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ResponsiveImage } from "@/components/seo/ResponsiveImage";
import { Arrow } from "@/components/ui/Arrow";
import { outreachName, outreachPath } from "@/data/client-outreach";
import { pageMeta, pageSchema } from "@/data/seo";
import { ToolExample } from "./ToolExample";
import styles from "./Labs.module.css";

export const metadata = pageMeta(
  "HAMID LABS — Practical Business Tools",
  "Explore free planning tools by Muhammad Hamid. Design a business automation workflow or research a prospect and prepare a personal outreach message.",
  "/labs/",
);

const tools = [
  {
    name: "Automation Architect",
    description:
      "Map a repetitive task, test different outcomes, and see where a person needs to step in.",
    action: "Plan a workflow",
    href: "/labs/automation-architect/",
    art: "systems",
    alt: "An enquiry connected to a document and an approval step",
    example: {
      title: "A table for four at 7 pm",
      intro:
        "A guest wants to book dinner tonight. Change the table availability to see where the request goes.",
      group: "Table availability",
      options: [
        {
          label: "Table available",
          result: (
            <ol className={styles.steps}>
              <li>Collect the party size and time.</li>
              <li>Check availability for four at 7 pm.</li>
              <li>Send the request to the host for confirmation.</li>
            </ol>
          ),
        },
        {
          label: "Fully booked",
          result: (
            <ol className={styles.steps}>
              <li>Collect the party size and time.</li>
              <li>No table is free at 7 pm.</li>
              <li>Ask the host to suggest another time.</li>
            </ol>
          ),
        },
      ],
      note: "This is a simulation. No booking has been made.",
    },
  },
  {
    name: outreachName,
    description:
      "Research a business, find one way to help, and draft a personal message and follow-up.",
    action: "Plan outreach",
    href: outreachPath,
    art: "conversations",
    alt: "A phone with orange and ivory chat bubbles representing a client conversation",
    example: {
      title: "Northline Bike Repair",
      intro:
        "A local bike shop offers tune-ups for commuters. See how a specific observation can start a conversation.",
      group: "Outreach stage",
      options: [
        {
          label: "What I noticed",
          result: (
            <>
              <strong>Mobile booking</strong>
              The repair page lists tune-ups, but the booking link is on a
              separate contact page. A link next to each repair option would
              save a step.
            </>
          ),
        },
        {
          label: "Draft message",
          result: (
            <>
              <strong>First message</strong>
              Hi Northline team, I saw you offer tune-ups for commuters. On my
              phone I had to leave the repairs page to book one. Would you like
              to see a quick mockup with a booking link next to each service?
            </>
          ),
        },
      ],
      note: "This is a fictional example. No message has been sent.",
    },
  },
];

export default function LabsPage() {
  return (
    <main id="main" className={styles.page}>
      <header className={styles.intro}>
        <Breadcrumbs items={[{ label: "HAMID LABS", href: "/labs/" }]} />
        <h1>
          What are you <em>working on?</em>
        </h1>
        <p>
          Two free tools to plan a workflow or write your first message to a
          client.
        </p>
      </header>
      <section aria-label="Planning tools" className={styles.tools}>
        {tools.map((tool) => {
          const image = `/images/capability-art/${tool.art}`;
          const action = (
            <Link className={styles.primary} href={tool.href}>
              {tool.action} <Arrow diagonal />
            </Link>
          );
          return (
            <article key={tool.href} className={styles.card}>
              <div className={styles.art}>
                <ResponsiveImage
                  src={`${image}-960.webp`}
                  srcSet={`${image}-480.webp 480w, ${image}-960.webp 960w`}
                  sizes="(max-width: 730px) 35vw, (max-width: 1050px) 310px, 420px"
                  alt={tool.alt}
                  width={960}
                  height={640}
                  loading="eager"
                />
              </div>
              <div className={styles.copy}>
                <h2>{tool.name}</h2>
                <p>{tool.description}</p>
                <div className={styles.actions}>
                  {action}
                  <ToolExample tool={tool.name} {...tool.example}>
                    {action}
                  </ToolExample>
                </div>
              </div>
            </article>
          );
        })}
      </section>
      <ul className={styles.notes}>
        <li>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="m8 12 3 3 5-6" />
          </svg>
          No sign-up
        </li>
        <li>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="13" rx="2" />
            <path d="M7 21h10m-5 0v-4" />
          </svg>
          Saved in your browser
        </li>
        <li>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M13 2H5v20h14V8l-6-6v6h6M8 13h8m-8 4h5" />
          </svg>
          Export as PDF
        </li>
      </ul>
      <div className={styles.help}>
        <p>Need help putting your plan into action?</p>
        <Link href="/contact/">
          Talk to Hamid <Arrow diagonal />
        </Link>
      </div>
      <JsonLd
        data={pageSchema(
          "/labs/",
          "HAMID LABS",
          "Browser-based business automation and client outreach planning tools by Hamid.",
          { breadcrumb: true },
        )}
      />
    </main>
  );
}
