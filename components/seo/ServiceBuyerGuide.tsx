import Link from "next/link";
import guidance from "@/data/service-guidance.json";

/** Practical decisions on the service URL; reuses the existing editorial table. */
export function ServiceBuyerGuide({ slug }: { slug: string }) {
  const guide = guidance[slug as keyof typeof guidance];
  if (!guide) return null;
  return (
    <>
      <section
        className="content-section service-buyer-guide"
        aria-labelledby="compare-approaches"
      >
        <h2 id="compare-approaches">{guide.comparisonHeading}</h2>
        <p>{guide.comparisonAnswer}</p>
        <div
          className="comparison-table"
          role="region"
          aria-labelledby="compare-approaches"
          tabIndex={0}
        >
          <table aria-labelledby="compare-approaches">
            <thead>
              <tr>
                {guide.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guide.rows.map(([approach, use, boundary]) => (
                <tr key={approach}>
                  <th scope="row">{approach}</th>
                  {[use, boundary].map((cell, index) => (
                    <td key={index}>
                      <span className="comparison-label" aria-hidden="true">
                        {guide.headers[index + 1]}
                      </span>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link className="text-link" href={guide.reading.href}>
          {guide.reading.label} ↗
        </Link>
      </section>
      <section
        className="content-section service-buyer-guide"
        aria-labelledby="buyer-questions"
      >
        <h2 id="buyer-questions">Before we agree the scope.</h2>
        {guide.questions.map((question) => (
          <div key={question.id}>
            <h3 id={question.id}>{question.question}</h3>
            <p>{question.answer}</p>
            <Link className="text-link" href={question.href}>
              {question.label} ↗
            </Link>
          </div>
        ))}
      </section>
    </>
  );
}

export function ServiceSectionLinks({ slug }: { slug: string }) {
  if (!(slug in guidance)) return null;
  return (
    <nav
      className="service-section-links related-links"
      aria-label="On this service page"
    >
      {slug === "web-development" && (
        <a href="#scope-decisions">Hiring checklist</a>
      )}
      <a href="#service-market-title">Working in Islamabad</a>
      <a href="#quote-factors">Quote factors</a>
      <a href="#compare-approaches">Compare approaches</a>
      <a href="#buyer-questions">Planning questions</a>
      <a href="#project-examples">Examples and evidence</a>
    </nav>
  );
}
