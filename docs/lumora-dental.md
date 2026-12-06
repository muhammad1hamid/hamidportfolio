# Lumora Dental Clinic — project evidence and release

Reviewed 6 December 2026. Source: [the owner-supplied Lumora demo](https://dental-projeect-itshamid-com.vercel.app/). The owner explicitly confirmed **Self-directed demo — design and development by Hamid**. The project name is taken from the actual website; the deployment slug is retained only as its source URL.

## What is being published

A dental clinic website design case study at `/work/lumora-dental/`, with an answer-first introduction, actual role, dated review, four observable design decisions, a visitor journey, five real screenshots, four visible project answers and contextual links to web development, planning, relevant guides and the existing contact flow.

The project is included in the 20-project archive, demo/story filters, eight-story case-study index and THE CURVE. The gallery retains its strict alternating wall sequence and bounded path stations. The six homepage selections and their scrolling previews remain as approved.

The shared story template had a property-specific answer heading. It now accepts an optional question-section title: Lumora has a dental-specific heading and RealNet retains its existing property heading. Other project stories keep their current content and routes.

## Source findings

- Blue-and-white visual identity with an oversized Lumora wordmark, supplied tooth/instrument illustration, featured service card and appointment action.
- Four service pages: teeth cleaning, cavity treatment, dental implants and orthodontics. The implant page separates overview, consultation stages, expandable questions, further ADA reading and a contextual booking action. This report discusses the website’s information architecture, not treatment advice.
- A goal-based treatment guide within the native “Find the right treatment” disclosure. Selecting “Replace a missing tooth” reveals the implant content and its matching links.
- A four-stage appointment demo: Service → Time → Details → Review. The `service=dental-implants` value preselects the corresponding service. Dates and times are explicitly illustrative.
- A separate contact form, first-visit guidance and patient-story pages. The patient stories explicitly identify themselves as fictional; supplied clinic images are concept visuals.
- Both forms disclose local thank-you behavior only. No secure patient intake, calendar connection, delivery integration or real appointment confirmation is established.

Public raw HTML is saved under ignored `qa-output/dental/server.html`; inspected pages, control inventories, captures and interaction evidence are under `qa-output/dental/source/`. Browser review used dummy details only. No real patient information, medical records or clinician credentials were collected or invented.

### Indexing distinction

The source demo deliberately publishes `noindex, nofollow`, `robots.txt` disallows `/`, and its sitemap is empty. Those controls are appropriate to a demonstration and were not altered. The new portfolio story on **itshamid.com** uses the portfolio’s normal indexable canonical URL and sitemap registration. This task changes the portfolio repository; it does not change or claim to optimize the separate dental deployment itself.

## Search and answer intent

Primary phrase: **dental clinic website design**. Supporting topics used where relevant: **dentist website development**, **dental website design demo**, **responsive dental website**, **patient enquiry experience**, **service pages** and **appointment form design**. These describe the real portfolio example and the commissioning question. No keyword-volume, difficulty, first-page position or AI-citation data was available; these are intent choices, not “high-ranking keyword” claims.

The page answers who built the project, what it demonstrates, whether it books a real visit and what a commissioned practice website would need. It uses semantic headings, readable server HTML, descriptive image alternatives, original interface evidence and genuine links. UX/SXO work here means clear next steps, inspectable evidence, keyboard/mobile access and accurate outcomes. No additional protocol or acronym-specific badge was added.

The existing Person, Organization, WebSite and WebPage identity graph is reused. A factual CreativeWork references Hamid as creator and the actual portfolio page as its primary page; breadcrumbs describe the real navigation. No Dentist/MedicalClinic entity, medical procedure, fabricated review, aggregate rating, FAQPage, Speakable or experimental markup was added. The four answers are normal visible content.

Metadata includes a distinct title/description, canonical, Open Graph/Twitter card and a versioned 1200×630 image generated from the actual screenshot. The sitemap uses the actual review date. The existing optional `llms.txt` inventory is kept accurate as a maintenance aid; it is not described as a Google ranking factor.

This follows [Google’s generative AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): useful original evidence, normal technical SEO, an accessible page experience and accurate content. Inclusion, rankings and citations remain outcomes to measure after publication, not promises made by the implementation.

## Files

| File                                                                                               | Purpose                                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `data/projects.ts`                                                                                 | Twentieth project, real source URL, screenshot context and demo classification                                 |
| `data/demo-projects.json`                                                                          | Confirmed role/date, answer-first summary and explicit scope/production requirements                           |
| `data/project-details.ts`                                                                          | Dental case-study commentary, metadata, dated review, four decisions/answers and evidence captions             |
| `app/work/[slug]/page.tsx`                                                                         | Project-specific question-section heading                                                                      |
| `components/curve/projects.ts`                                                                     | All 20 projects, preserved alternating sequence, dental invitation and bounded spacing                         |
| `public/images/projects/lumora-dental*.webp`                                                       | Five actual source screenshots, using dummy appointment details                                                |
| `public/images/responsive/lumora-dental*.webp`                                                     | Generated responsive screenshot variants                                                                       |
| `public/images/curve/lumora-dental-*.webp`                                                         | Generated small/full gallery textures                                                                          |
| `public/images/social/hamid-work-lumora-dental-v2.jpg`                                             | Actual project share image                                                                                     |
| `data/social-images.json`, `scripts/social/asset-manifest.json`                                    | Generated social registrations                                                                                 |
| `scripts/qa-dental.mjs`                                                                            | New story metadata/graph, screenshots, responsive/accessibility, discovery, no-JS and own gallery-frame checks |
| `scripts/qa.mjs`, `scripts/qa-realnet.mjs`                                                         | New live URL in inventory coverage; demo-filter count derives from current data                                |
| `CONTENT-PUBLISHING.md`, `docs/content/authority-editorial.md`, `public/images/projects/README.md` | Evidence register and capture provenance                                                                       |

## Validation

The release is built from a clean archive of the repository under `../dental-release`, excluding unrelated pre-existing process-timeline edits. The build validates project/story classification, generates real responsive/share assets, exports the new route and updates canonical search files.

Completed checks:

- `npm run build`: production compile and TypeScript passed, 63 routes exported, 57 canonical pages and 318 precompressed assets prepared.
- `qa-curve-math.mjs`: geometry normals, projection, guarded transitions, alternating placement and curved-wall artwork attachment passed with all 20 inventory entries.
- `qa-dental.mjs`: six groups passed with no runtime errors. Nine widths from 320 to 1440px, four scoped WCAG A/AA scans, five decoded screenshots, genuine share image, canonical/indexability/entity graph, factual disclosure, keyboard navigation, contextual links, filters and no-JavaScript content. Lumora’s own frame opens all eight chapters on 1440px and 390px and restores exact camera progress on close.
- `qa-social-preview.mjs`: 6/6 groups passed, 57 pages and 58 images. Initial metadata, dimensions, public crawlability, private-route exclusions and social-client requests checked.
- `qa.mjs`: 43/43 site regression checks passed, with no runtime errors. Covers the approved six homepage cards, all 20 archive entries, story classifications, screenshot dialogs, consent-aware project events, contact/planner behavior, FAQ, navigation, intro and mobile layouts.
- `qa-seo.mjs`: 57 canonical pages and 130 referenced assets checked, zero failures. Includes metadata, crawlability, internal destinations, anchor/route graph, responsive content and accessibility checks.
- `qa-curve.mjs`: all 20 full project open/chapter/close cycles passed. Four screen sizes, six scoped accessibility scans, hover/wheel, history, orientation, endpoint/replay, touch walking and horizontal swiping, context-loss recovery, reduced motion and JavaScript-disabled fallbacks passed. Every close restored the exact camera path progress. No runtime errors; production does not expose renderer-matrix or GPU timing diagnostics.
- Public-source checks: native treatment disclosure and goal selection, contextual service preselection, all four appointment stages using dummy data, editing retained values and the explicit local thank-you state. Zero outgoing form writes. Mobile hero was recaptured after its actual image decoded; the final capture has no horizontal overflow.

Structured production results and desktop/tablet/mobile screenshots are under `../dental-release/qa-output/dental-release/`. Source-review evidence and raw files remain under ignored `qa-output/dental/source/` in the main checkout. Preliminary source fixtures were adjusted to open the native disclosure and wait for decoded images. Restricted local-server processes were interrupted by an unrelated blocked telemetry request; successful regression runs used a stable preview with normal process permissions. Only completed successful runs are counted above.

Screenshots and browser fixtures use actual Windows Chrome, including touch emulation, reduced motion and JavaScript-disabled reading. This is not a claim of physical iPhone/Safari testing, field Core Web Vitals, medical-data compliance, Search Console indexing, keyword rankings or AI citations. Publishing the portfolio entry requires no new account configuration. A real clinic launch would require the separate content, privacy, delivery and scheduling setup described in the story.
