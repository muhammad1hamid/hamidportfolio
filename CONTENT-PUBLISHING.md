# Content maintenance

## Editorial standard

Apply the ElevateX AI Visibility Master Prompt to content for Hamid's portfolio. Give each page a distinct buyer question, a direct opening answer, useful examples, relevant service and reading links, and source links for factual claims. Keep the portfolio's name, domain and verified contact details consistent. Label illustrative examples and self-directed demos clearly. Publish case results, client quotes and business facts only with evidence and permission.

For an insight, add the record in `data/insights.json` and a matching 1200 × 675 WebP cover in `public/images/insights/`. Include meaningful alt text, the actual publication or review date, approved source links and a topic-specific WhatsApp message. Illustrated covers can use concise poster text. Evidence captures should carry a factual caption and can use an empty `poster` array to preserve the original screenshot. The existing template builds the article route, responsive cover, social card, related reading, schema and sitemap entry.

Use the [brief and proof register](docs/content/authority-editorial.md) before drafting a new article. The [90-day calendar](docs/content/editorial-calendar.csv) tracks the evidence and review needed for each piece.

## Sources of truth

- `data/experience-pages.json`: metadata/share-card/sitemap registration for the answer library, tools, watch pages and content standards.
- `data/answers.json`: the visible buyer questions and contextual destinations, including search and AI visibility. Avoid publishing separate URLs for near-identical questions.
- `data/guides.json`: additional decision guides with optional comparison tables and internal references; merged with existing articles by `data/articles.ts`.
- `data/insights.json`: original editorial articles with cover art, next reads, and a contextual WhatsApp action. Existing `/blog/` URLs remain stable.
- `data/demo-projects.json`: owner-confirmed self-directed demo status, development role and visible interface commentary. Do not relabel demos as client results.
- `data/testimonial-pages.ts`: watch-page slugs and optional verified transcripts/video metadata. VideoObject and video-sitemap output wait for actual thumbnail/publication data.
- `data/planner.ts` and `data/enquiry-demo.ts`: transparent planning and demo rules. Changes to these rules require meaningful interaction/edge-case checks.

- `data/services.json`: eleven service scopes, with display names, conventional descriptors and a pillar assignment. `data/services.ts` groups the catalog for the homepage and Services index. Growth Engine uses its own scope and delivery sections at `/growth/`. Preserve published slugs when editing service copy.
- `data/articles.json`: articles with stable slugs, actual publication/update dates, category, introduction, sections and source links. Categories are maintained in `data/articles.ts`; empty categories do not produce indexable pages.
- `data/projects.ts`: supplied website names, links, descriptions and captures. `data/project-details.ts` adds a publishable experience overview. Detail pages are generated only for entries with actual notes. Optional dated interface reviews, evidence captures, direct answers and related reading support deeper walkthroughs.
- `data/site.ts`: factual identity, contact links, canonical origin and staging setting.
- `data/seo.ts`: shared metadata, entity graph and the sitemap's canonical route registry. New service/article/detail entries feed this registry automatically.

After an edit, run `npm run build`. This regenerates the static pages, metadata, sitemap, page share images, responsive images, llms overview and host rules. There is no runtime CMS or dynamic server to update an already-deployed export. Publish a fresh build when appropriate. `npm run dev` is for editing; production search files and host rules should be checked against `npm start` after a build.

Social previews use `data/social-preview-design.json`, `scripts/social/catalog.mjs` and `scripts/social-assets.mjs`. The build refreshes `data/social-images.json` and `scripts/social/asset-manifest.json` before Next resolves metadata. A new article or public route must have a corresponding catalog entry and genuine supporting visual. Increment the social design version when changing already-published images; retain their prior files. See [the social preview implementation](docs/social-preview-system.md) and run `npm run test:social` before publishing.

Informative images need concise alternatives describing the actual visible content in context. Use relevant project/service terms naturally; do not append keyword lists. Keep decorative or redundant artwork empty and explicitly hidden or inside its named group/control. `data/projects.ts` requires `screenSubject`; `projectScreenshotAlt` shares accurate device descriptions across project views. Supply actual intrinsic dimensions and ensure every `srcset` width matches its file. The build generates `image-sitemap.xml` from informative images in canonical public HTML and advertises it in robots.txt; private exports remove it. Run `npm run test:image-seo` against the production preview, or use the integrated `test:search-ci` suite. See [the image verification and inventory](docs/seo/image-seo-verification.md).

For a single refreshed page, `pageVersions` in the social design file overrides the shared version without invalidating unrelated banners. ElevateX Lab uses `/work/elevate-x/` with a v3 preview. It is Hamid’s owner-confirmed official agency website at `https://elevatexlab.org/`, classified as `own-agency-website`; his confirmed role is agency founder and website owner. The agency’s own concept projects and illustrative workflows retain their separate proof boundaries.

## Search intent map

For a new public article, add its distinct reader question and focus topic to `docs/seo/intent-register.json` and the keyword intent map. The integrated search audit checks that every canonical route has an assignment. Optional `sections[].codeBlocks` render copyable examples through `ArticleCodeBlock`; run `npm run test:article-toolkit` when changing its clipboard or scrolling behavior.

On 7 December 2026 the owner confirmed design and development of thirteen additional self-directed demos: Classic Detailers, Aurelia, Carpe Diem, Dylan Photography, Fortress, Infinity, Defence Marquee, Bespoke Tailors, The Luxury Florist, Iron Lodge, Davis, M. Hamid Design Services and LuxWatch. Their records are in `data/demo-projects.json`; the portfolio now has 18 demos, one interface-notes project and the official agency website. All 20 projects have documented routes. Fresh public-interface captures support the dated walkthroughs; sample business details, media and credentials are not measured client results. See [the project search-intent and release record](docs/project-stories-dec07.md).

| Route                              | Primary visitor need                                 | Related topics                                                                  |
| ---------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------- |
| `/`                                | Identify Hamid and assess the work                   | Independent developer, Pakistan, remote collaboration                           |
| `/web-development/`                | Commission a business website                        | Responsive design, website brief, enquiries                                     |
| `/for-agencies/`                   | Scope a white-label agency collaboration             | Approved designs, technical delivery, client communication, review and handover |
| `/landing-page-development/`       | Launch a focused offer/campaign page                 | Messaging, genuine proof, enquiry measurement                                   |
| `/ai-automation/`                  | Scope AI-assisted operational work                   | Documents, approved replies, evaluation                                         |
| `/whatsapp-ai-chatbot/`            | Plan customer conversations on WhatsApp              | Approved FAQs, leads, human handover                                            |
| `/restaurant-whatsapp-automation/` | Structure restaurant enquiries/order requests        | Menu source, availability, staff confirmation                                   |
| `/ai-receptionist/`                | Route front-desk enquiries                           | Callbacks, appointment requests, channel feasibility                            |
| `/website-chatbot/`                | Help visitors find answers and enquire               | Knowledge source, accessibility, existing site                                  |
| `/ai-agents/`                      | Assess bounded tool-using AI                         | Permissions, human approvals, pilot evaluation                                  |
| `/workflow-automation/`            | Connect a predictable process                        | Forms, routing, duplicate checks, retries                                       |
| `/business-dashboards/`            | See operational information clearly                  | Data definitions, roles, freshness                                              |
| `/work/`                           | Inspect supplied website examples                    | Live demos, mobile/desktop captures                                             |
| `/case-studies/`                   | Read verified experience notes                       | Features and visitor journeys                                                   |
| `/blog/`                           | Make project-planning decisions                      | Website briefs, agents/workflows, lead handling                                 |
| `/insights/`                       | Learn from practical website and automation articles | Enquiry design, measurement, launch QA, workflow selection, project evidence    |

Pakistan is the factual base. On 7 December 2026 the owner confirmed in-person client meetings as well as remote work. Islamabad is a service market, with meetings by arrangement; no public office address, opening hours or Google Business Profile is verified. Keep this distinction in visible copy and schema. Do not create near-duplicate city pages or invent an office. The current programme and evidence are in `docs/seo/`; `data/service-markets.json` owns the service-specific local buying guidance.

Phase 6 adds `data/service-guidance.json` for the web/AI commissioning comparisons and planning answers. Keep the published question IDs in that file and `data/service-markets.json` stable when revising wording. Reuse the established service URLs and link to useful answer fragments. Run `npm run test:search-ci` after a production build to check all-page SEO, connected schema and internal fragment targets. The incremental audit and account dependencies are in `docs/seo/phase-6/`.

## Verified case-study template

The December 10 search-engineering review adds [the current intent map](docs/seo/keyword-intent-map.md), [the evidence-gated editorial roadmap](docs/seo/editorial-roadmap.md) and [the implementation report](docs/seo/implementation-report.md). Run `npm run seo:audit` against a local production server (or set `QA_BASE_URL`) for the read-only route/metadata/link inventory. Do not mistake an audit pass for indexing, rankings or AI citations. New drafts in this programme require evidence review and editorial approval before publication. Deployment is a separate authorized step.

This template is for future editorial use, not an unfinished public page. Omit sections whose facts are unavailable.

1. **Project identity:** approved name, live URL, permission to publish, date if verified.
2. **Challenge:** the client's actual brief or problem, with its source.
3. **Role and scope:** exactly what Hamid contributed; distinguish design, development, integration and collaboration.
4. **Solution:** decisions made and why they addressed that brief.
5. **Implementation:** verified tools, architecture and integration behaviour. Never infer a stack from a screenshot.
6. **Screenshots:** actual desktop/mobile captures with descriptive text alternatives.
7. **Result:** demonstrable outcome. Include numbers only with the baseline, measurement period and evidence. Otherwise describe a verified functional outcome.
8. **Lessons:** a real implementation lesson supplied by the builder, not invented personal experience.
9. **Author and related service:** link to Hamid's About page and the most relevant service.
10. **CTA:** a natural invitation to discuss a similar need.

The project overviews cover visible features and visitor journeys. Owner-confirmed self-directed contributions and their confirmation dates are recorded in `data/demo-projects.json`; design and development roles remain distinct. RealNet Property uses fictional Demo Net branding and local-only enquiry previews, reviewed on 5 December 2026. Lumora Dental Clinic is a self-directed design/development concept reviewed on 6 December 2026: supplied concept imagery, fictional patient stories and local-only form outcomes. Do not present it as an operating clinic, clinical advice or delivered appointments. AI service examples and workflow illustrations are not labelled as completed client projects. Video captions/transcripts should be added only from the supplied recordings and reviewed for accuracy.
