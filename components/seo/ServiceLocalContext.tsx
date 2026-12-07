import Link from "next/link";
import markets from "@/data/service-markets.json";

/** Buyer information on the existing service URL, using the site's design system. */
export function ServiceLocalContext({ slug }: { slug: string }) {
  const market = markets[slug as keyof typeof markets];
  if (!market) return null;
  return (
    <section
      className="content-section service-local-context"
      aria-labelledby="service-market-title"
    >
      <h2 id="service-market-title">{market.heading}</h2>
      <p>{market.summary}</p>
      <h3 id="quote-factors">What shapes the quote?</h3>
      <p>{market.costFactors}</p>
      {market.questions.map(({ id, question, answer }) => (
        <div key={id}>
          <h3 id={id}>{question}</h3>
          <p>{answer}</p>
        </div>
      ))}
      <div className="related-links">
        {market.evidence.map(({ label, href }) => (
          <Link key={href} href={href}>
            {label} ↗
          </Link>
        ))}
      </div>
    </section>
  );
}
