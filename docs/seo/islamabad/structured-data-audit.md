# Structured data

The shared graph in `data/seo.ts` resolves the website, the professional brand, Muhammad Hamid and ElevateX Lab separately. The local audit parsed the 75 initial responses and the linked-page checks found no unresolved required page, breadcrumb or service relationships.

| Subject | Relationship checked | Disposition |
|---|---|---|
| https://itshamid.com/#person | Muhammad Hamid, public About URL, real portrait, existing LinkedIn and Instagram sameAs, Pakistan home country | Retain. Reconfirm public profile ownership before adding others. |
| https://itshamid.com/#organization | Independent practice, Person founder, published public contact point | Site publisher retained. No address, opening hours or map coordinates added. |
| https://elevatexlab.org/#organization | Distinct agency, same founder, Person affiliation | Retain separate organization. No agency-as-person sameAs. |
| /web-development/#webpage | WebPage about and mainEntity point to /web-development/#service | HTML and canonical stay aligned. |
| /web-development/#service | Web development, provider changed to /#person, reciprocal mainEntityOfPage and areaServed City Islamabad, Pakistan and remote reach | Individual is visible in the hero. Service area does not establish office location. |
| /about/ and articles | Visible professional identity and existing attribution | Preserve original writers, dates and permissions. The revised cost guide has a separate modified date. |
| BreadcrumbList and WebSite | Canonical hierarchy, publisher and public site identity | Reuse existing nodes. |

No rating, invented review, estimated price, unrelated profile, location schema or FAQ markup added. Check the rendered candidate with [Schema.org Validator](https://validator.schema.org/) and applicable types in [Rich Results Test](https://search.google.com/test/rich-results) after authorized release. Those external checks were not run. [Service](https://schema.org/Service) supports a person provider. Follow [Google’s structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) for visible, accurate statements. Search features remain discretionary.
