# Structured data report — 10 December 2026

All 69 canonical pages were checked in initial HTML, with local graph/reference checks and the existing search CI assertions. JSON-LD parses, global/page subject references resolve, article author/date fields remain factual, and breadcrumbs match their canonical routes. `JsonLd.tsx` escapes `<` before inserting serialized JSON. This is an implementation/structure result, not an external validator certificate.

## Factual graph

| Identity                                | Meaning and retained boundary                                                                                                              |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `https://itshamid.com/#person`          | Muhammad Hamid / Hamid, verified Pakistan base, existing natural portrait, supplied personal LinkedIn/Instagram, actual role and expertise |
| `https://itshamid.com/#organization`    | Hamid's independent practice, actual project enquiry contact, founder Person; not a claim of a registered/staffed office                   |
| `https://elevatexlab.org/#organization` | Separate owner-confirmed official agency, ElevateX / ElevateX Lab, founder Person; no invented agency profiles/address                     |
| `https://itshamid.com/#website`         | Portfolio published by the independent practice, English language                                                                          |
| Canonical page `#webpage`               | Actual URL, page identity, website membership and subject; existing breadcrumb/image relationships retained                                |

This release centralizes the existing role/expertise in `data/site.ts` and adds Person `affiliation` pointing to the **existing** ElevateX identity. The reciprocal founder relation already existed. No existing stable ID/provider relationship is replaced. [Schema.org affiliation](https://schema.org/affiliation) is suitable for the factual connection; it is not a new credential or client partnership.

## Page coverage

Initial top-level schema nodes across the 69-page sample include: Person, Organization and WebSite on all pages; 60 WebPage, seven CollectionPage, one AboutPage and one ContactPage; 67 BreadcrumbList; 12 Service (eleven service URLs plus agency support); 19 BlogPosting; 18 top-level CreativeWork; one WebApplication. These are type-occurrence counts, not unique companies, ratings or rich-result eligibility counts. Project subject markup may also be nested; all twenty project stories remain real existing routes with truthful scope/proof classifications.

Home/About describe the person; service and agency pages identify their actual offer/provider; articles reference the verified author and actual publication/review data; project pages preserve interface/demonstration boundaries. The noindex studio is deliberately excluded from the canonical sitemap. No schema is added just to maximize a scanner's field count.

## Intentionally withheld

- No self-serving AggregateRating, fake review score, award, price range, office address, coordinates, opening hours or invented experience years.
- No FAQPage rich-result promise for this portfolio, speculative Speakable, fictitious SearchAction or AI-specific schema.
- VideoObject/video sitemap wait for verified thumbnails and actual publication dates. Existing recordings/context remain accessible; review transcripts before adding them.
- No new LocalBusiness/GBP entity is invented from the Islamabad service area or a meeting by arrangement.

## Three distinct validation levels

1. **JSON and graph integrity — verified locally:** parsing, IDs, references, canonical subject/author/provider/breadcrumb relationships, content present in initial HTML. Reusable commands: `npm run test:search-ci`, `npm run seo:audit` against a public production export.
2. **Schema.org semantics — vocabulary reviewed; automated coverage is bounded:** existing types and the new affiliation relationship match their actual purpose. Owner/reviewer should save [Schema.org Validator](https://validator.schema.org/) outputs for representative live pages after authorization/deployment. A locally checked reference graph is not a complete vocabulary/domain/range validator.
3. **Search feature eligibility — externally unverified:** run [Google Rich Results Test](https://search.google.com/test/rich-results) for supported types and review the actual property in Search Console. Valid Schema.org markup alone does not qualify every type for a Google feature or guarantee display. [Google's structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) require truthful page-relevant content.

External tool approvals, selected indexing/canonicals and actual AI citations remain owner-account measurements. No such success is claimed by this report.
