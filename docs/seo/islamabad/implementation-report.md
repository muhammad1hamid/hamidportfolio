# Islamabad service implementation report

**READY WITH DOCUMENTED LIMITATIONS · Local release review · 13 December 2026**

The primary decision was to strengthen /web-development/ as a single destination for buyers. The live H1 and canonical already matched this strategy. The exact title, social copy, personal attribution, hiring comparison, project proof and direct homepage links needed work. Buyers can now see the difference between three self-directed demos and the founder’s official agency website before discussing a project. The improved guide and planner make comparing quotes and deciding who will manage the site easier.

The route count stays at 75. Source pages linking to the target increased from 49 to 52. The target moved from two internal hops to one. No new city variants, indexable drafts, business address, price claims or customer results were introduced. The [primary page comparison](primary-page-content-map.md) gives exact metadata, canonical, eligibility, schema, intent, contact and proof changes. See [the complete metadata ledger](metadata-before-after.csv) for all route fields.

## Implementation manifest

Paths are relative to the nested portfolio repository. The candidate includes all of these source files. The report directory stays out of the static export.

| Path | Purpose |
|---|---|
| `app/[service]/page.tsx` | Use the scoped hero and evidence, explanatory links, single accordion and preserved conversion components on the existing URL. |
| `app/about/page.tsx` | Name Muhammad Hamid in the About title. Preserve founder evidence and profile body. |
| `app/case-studies/page.tsx` | Add a contextual path from story interpretation to website scope. |
| `app/content.css` | Fit the five web delivery steps in one row on wide screens. Preserve responsive grids below 1100px. |
| `app/work/page.tsx` | Link the archive introduction to business website development without removing gallery routes. |
| `components/sections/HumanBehindWork.tsx` | Identify the person by full name in the existing homepage biography and retain worldwide scope. |
| `components/seo/ContentPage.tsx` | Allow an explicit hero byline with unchanged default for all other pages. |
| `components/seo/ServiceBuyerGuide.tsx` | Add a hiring checklist shortcut only to the web service navigation. |
| `components/seo/ServiceDecisions.tsx` | Replace repetitive scope prompts with eight checks for choosing a provider and relevant further reading. |
| `components/tools/WebsitePlanner.tsx` | Identify the website readiness checklist in the existing planner. Keep the Growth variant. |
| `data/capability-showcase.ts` | Link the mobile Explore Web action to the canonical service. |
| `data/guides.json` | Improve the current cost guide with an illustrative clinic brief, recurring costs and approval of scope changes. Record the edit date. |
| `data/planner.ts` | Improve the local-use checklist and text download with audience, existing URLs, control, search, performance and support checks. |
| `data/project-events.ts` | Add one bounded project entry source for web development evidence. |
| `data/seo.ts` | Use a dedicated social title and description, point the individual service at the Person, retain all other providers. |
| `data/service-guidance.json` | Clarify launch timing and supplied-design requirements at stable anchors. |
| `data/service-markets.json` | Explain direct work and service area, preserve question IDs and link to background, agency scope and the planner. |
| `data/services.json` | Set title, description and service copy. Add small-business, location, agency and visibility answers with contextual links. |
| `data/services.ts` | Route the shared Web Experiences pillar on the homepage directly to the target. |
| `scripts/postbuild-seo.mjs` | Provide dotted static segment aliases on Windows before compression. Do not modify Linux routing. |
| `scripts/qa-seo.mjs` | Test commercial metadata, initial content, contact selection, incoming URLs, classified evidence, provider and named bot access. |
| `scripts/qa-signature-hero.mjs` | Assert the requested direct Web Experiences destination in hero tests. |
| `scripts/qa-social-preview.mjs` | Assert dedicated OG and matching Twitter fields on the primary service. |
| `scripts/qa.mjs` | Verify keyboard navigation from the hero to the service, then test the service overview independently. |
| `components/seo/WebDevelopmentWork.tsx` | Compose four previews from the shared project catalogue, role data, screenshot, classification and story components. |
| `components/sections/MobileCapabilityStudio.module.css` | Allow the two mobile capability title lines to wrap if enlarged text cannot fit. |
| `scripts/qa-discovery.mjs` | Exercise real native disclosure behavior, validate sanitized analytics location fields, and check rendered counts against the answer catalogue. |
| `docs/seo/intent-register.json` | Align the internal query register with buyer comparison and handover intent. |

## Reporting files

| Relative path under docs/seo/islamabad/ | Purpose |
|---|---|
| [00-executive-summary.md](00-executive-summary.md) | Release decision and evidence index |
| [baseline-audit.md](baseline-audit.md), [before-state.json](before-state.json) | Production and clean-build response evidence |
| [route-inventory.csv](route-inventory.csv) | Canonical pages, utility, endpoints, aliases and error probes |
| [metadata-before-after.csv](metadata-before-after.csv), [internal-link-report.csv](internal-link-report.csv) | Per-field comparison and link counts |
| [primary-page-content-map.md](primary-page-content-map.md) | Heading, content, proof and contact mapping |
| [competitor-gap-matrix.md](competitor-gap-matrix.md), [keyword-intent-map.md](keyword-intent-map.md) | Comparison rationale and query ownership |
| [structured-data-audit.md](structured-data-audit.md), [crawler-access-report.md](crawler-access-report.md) | Entity graph, robots groups, status and scope of checks |
| [content-roadmap.md](content-roadmap.md) | Existing resources and editorial controls |
| [editorial-briefs/hiring.md](editorial-briefs/hiring.md), [cost.md](editorial-briefs/cost.md), [migration.md](editorial-briefs/migration.md), [handover.md](editorial-briefs/handover.md), [realnet.md](editorial-briefs/realnet.md) | Five proposed updates or research briefs, all outside public routing |
| [analytics-event-map.md](analytics-event-map.md), [measurement-plan.md](measurement-plan.md) | Consent, conversion definitions, search filters and decision rules |
| [rank-tracker.csv](rank-tracker.csv), [ai-visibility-tracker.csv](ai-visibility-tracker.csv) | Fixed queries and prompts with unknowns left blank |
| [local-authority-roadmap.md](local-authority-roadmap.md), [90-day-growth-roadmap.md](90-day-growth-roadmap.md) | Genuine contribution options, unsent outreach and checkpoints |
| [performance-report.md](performance-report.md), [test-results.md](test-results.md) | Measured observations, retests and release gates |
| [owner-actions.md](owner-actions.md), [deployment-checklist.md](deployment-checklist.md) | Owner-only decisions, permissions, release and recovery |
| implementation-report.md | This manifest and technical handoff |

## Release boundary

The approved dark layout, typography, illustrations, hero, Work gallery, CTA with dartboard and contact integrations remain. The extra height on the service page comes from the actual previews, buyer questions and scope. Mobile heading wrapping at enlarged font sizes and Windows static route segments were corrected after testing. The older ignored output in the original checkout must not be used for a release.

The [test results](test-results.md) explain the two initial technical defects, test corrections and final findings. The [owner checklist](owner-actions.md) covers public host verification, account access, actual crawler logs, eligibility and consent. No live publication, search submission or commercial result is asserted. Review the next release separately from the unrelated process timeline work.
