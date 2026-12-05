# RealNet Property portfolio addition

Prepared 5 December 2026. This record concerns the project entry and case study on **itshamid.com**, not changes to the separately hosted demo.

## Identity and evidence

- Owner-supplied source: <https://realnetproperty-itshamid.vercel.app/>.
- Portfolio name: **RealNet Property**. The live interface uses the fictional **Demo Net** brand.
- Owner-confirmed classification: **Self-directed demo**; website **design and development by Hamid**. Confirmation date: 5 December 2026. This is not evidence of a commissioned agency relationship.
- Source inspection covered the delivered HTML, hydrated desktop/mobile interface and public JavaScript modules. The source identifies its people, property records, prices and contact details as fictional; contact destinations are inactive.
- Source `noindex, nofollow` is intentional for this illustrative demo. The portfolio story is a separate, indexable explanation. Source `/robots.txt` and `/sitemap.xml` returned 404 at review; no scanner-skipped result has been treated as a defect.

Six actual browser checks were completed against the public source, with no JavaScript exceptions:

1. Overseas Block + 10 Marla + PKR 3–5 crore returned one illustrative home and a filtered collection URL.
2. Saving The Amber House persisted its saved state after reload in the same browser.
3. The matching property detail opened with the same property, specifications, illustrated price and features.
4. The full eight-step preferences flow reached a local, copyable brief and explicitly stated that nothing had been sent. The selected combination exercised the no-exact-match state.
5. The collection contained six fictional records and supported ascending price sorting.
6. A 390px touch-enabled browser opened the property-detail deep link without document overflow.

No enquiries were transmitted, appointments booked, messages sent or personal details entered during this research. The private local evidence is under `qa-output/realnet/`, including the interaction record and unedited browser captures. Published screenshots are compressed captures of the actual interface, rather than generated mockups.

## Search and visitor experience

The canonical story is `/work/realnet-property/`. Its intent is **real estate website design / property website demo**, for someone assessing Hamid's design and development work. No search-volume dataset or Search Console query data was available; this is an intent-based choice, not a claim of high-volume keywords or achieved rankings.

The page includes a direct opening explanation, precise role and demo labels, desktop/mobile screenshots, four inspectable design decisions, a visitor journey, dated evidence, three additional interface captures and three visible direct answers. It distinguishes browser-only functionality from the delivery, inventory and appointment integrations a real commission would require.

Technical integration includes a descriptive title and search description, canonical URL, page-specific Open Graph/Twitter image, BreadcrumbList and a CreativeWork linked to the existing Hamid Person and WebPage identities. No Offer, RealEstateAgent, rating, FAQPage, Speakable or experimental markup was added. The story enters the existing sitemap with its actual review date and the factual `llms.txt` project overview.

The homepage has a direct contextual link; the archive, demo/story filters, story index and THE CURVE reuse the same project inventory. Existing four selected homepage cards remain intact. Contextual links lead to web development, planning, Hamid's About page, relevant enquiry/search guides and the existing contact flow. Existing project-action analytics attributes are reused; opening a story is not recorded as a successful lead.

This follows Google's emphasis on useful original evidence and normal search foundations for AI features: [generative AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). It does not guarantee indexing, citations or ranking.

## Changed files

| Files                                                                                                                      | Purpose                                                                                                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data/projects.ts`                                                                                                         | Nineteenth project, real URL, screenshot descriptions and truthful classification.                                                                                          |
| `data/demo-projects.json`                                                                                                  | Confirmed design/development role, dated confirmation and explicit limits. Existing confirmation dates are retained.                                                        |
| `data/project-details.ts`                                                                                                  | Original case-study commentary, metadata, reviewed date, evidence captures, answers and reading links. Optional fields preserve existing stories.                           |
| `app/work/[slug]/page.tsx`, `app/projects.css`                                                                             | Render the richer evidence and answers using the existing dark story design, responsive images and functional jump links. Render actual record-specific confirmation dates. |
| `app/work/page.tsx`, `app/case-studies/page.tsx`                                                                           | Inventory-derived counts in metadata and visible descriptions.                                                                                                              |
| `components/projects/Work.tsx`                                                                                             | Homepage link to the new story, with the existing project analytics fields.                                                                                                 |
| `components/curve/projects.ts`, `components/curve/CurveExperience.tsx`                                                     | All 19 frames, dynamic HUD count and bounded frame spacing inside the existing corridor. Existing wall assignments and camera path are preserved.                           |
| `data/seo.ts`, `app/llms.txt/route.ts`                                                                                     | Actual review date for the sitemap and factual, inventory-derived project discovery links.                                                                                  |
| `public/images/projects/realnet-property*.webp`                                                                            | Actual desktop/mobile and interaction screenshots.                                                                                                                          |
| `public/images/responsive/realnet-property*.webp`, `public/images/curve/realnet-property-*.webp`                           | Build-generated responsive and texture assets.                                                                                                                              |
| `public/images/social/hamid-work-realnet-property-v2.jpg`, `data/social-images.json`, `scripts/social/asset-manifest.json` | Dedicated share image and generated registrations.                                                                                                                          |
| `scripts/qa-realnet.mjs`                                                                                                   | Production-page metadata, factual scope, graph, links, screenshots, responsive/accessibility and no-JavaScript checks.                                                      |
| `scripts/lib/project-inventory.mjs`, existing project/curve QA scripts                                                     | Read the real inventory instead of retaining obsolete 18-project/six-story fixture counts. Curve checks use actual frame stations.                                          |
| `CONTENT-PUBLISHING.md`, `docs/content/authority-editorial.md`                                                             | Editorial evidence and maintenance registration.                                                                                                                            |

## Release validation

The release was built and served from the isolated `realnet-release` checkout. Unrelated working changes to the process timeline are excluded. The production destination is <https://itshamid.com/work/realnet-property/>.

| Check                                  | Genuine result                                                                                                                                                                                                                                                                                                               |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run build`                        | Passed: Next 16.5 compilation, TypeScript, 62 exported routes and postbuild output for 56 canonical pages.                                                                                                                                                                                                                   |
| `node scripts/qa-curve-math.mjs`       | Passed: path frames, inward normals, projection and state transitions.                                                                                                                                                                                                                                                       |
| `node scripts/qa-realnet.mjs`          | 8 groups passed; nine widths (320, 360, 375, 390, 414, 430, 768, 1024, 1440), four scoped WCAG A/AA scans without violations, no runtime exceptions. Includes the actual RealNet frame and all eight chapters at 1440px and 390px, exact camera-progress restoration, no-JavaScript content, project filters and real links. |
| `node scripts/qa-seo.mjs`              | 56 canonical pages and 118 assets; no failures. Includes indexability, metadata/schema, internal link/anchor graph, mobile layouts and accessibility.                                                                                                                                                                        |
| `node scripts/qa-social-preview.mjs`   | 6/6 groups passed, covering 56 pages and 57 images.                                                                                                                                                                                                                                                                          |
| `node scripts/qa.mjs`                  | 43/43 existing homepage/archive/contact/intro and project checks passed; no runtime errors. The sandbox initially canceled the contact-brief download; the complete rerun with normal Windows file permissions passed.                                                                                                       |
| `node scripts/qa-curve.mjs`            | 19 full project open/chapter/close cycles passed, retaining camera progress. Complete run at 320, 390, 768 and 1440px with six scoped accessibility scans, history, orientation, wheel isolation, touch walking/chapter swiping, context loss, reduced-motion and no-JavaScript fallbacks.                                   |
| `node scripts/qa-curve-navigation.mjs` | 3 groups passed: navigation movement, endpoint/replay, all 19 HTML projects and seven real story destinations.                                                                                                                                                                                                               |

`node scripts/qa-curve-recovery.mjs` also passed all four groups: 320 × 568 keyboard/focus recovery, unavailable WebGL, delayed textures, direct project hashes and route cleanup, with no runtime errors.

The old gallery fixture assumed development-only renderer instrumentation existed in production. It was corrected to read actual frame stations from the source inventory; the complete cycle run then passed. Production renderer matrices and GPU timings are not exposed, so no production GPU/frame-time measurement is claimed. Camera-path progress was compared explicitly before and after closing every project.

Local screenshots are in `realnet-release/qa-output/realnet-release/`, including `realnet-1440.png`, `realnet-390.png`, tablet captures, and `curve-realnet-1440.png` / `curve-realnet-390.png`. Machine-readable test results remain in the corresponding ignored `qa-output` directories.

Testing used actual headless Chrome on Windows, touch-enabled Chromium emulation and explicit reduced-motion/no-JavaScript configurations. Physical iOS/Safari testing, field Core Web Vitals, Search Console indexing, AI citations and search ranking outcomes have not been verified. No provider or account setup is required to publish this portfolio entry; connecting the fictional property demo to live inventory or delivered enquiries would be separate work.
