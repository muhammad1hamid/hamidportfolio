# ElevateX Lab — official agency website

Reviewed on 6 December 2026. Hamid confirmed that `https://elevatexlab.org/` is his official agency website. The existing `/work/elevate-x/` project URL is retained; the archive has 20 projects, including eight project stories. Six homepage selections remain in their approved order.

## Evidence and content

The public homepage, web-development and AI-automation service pages, work archive, About and Contact pages were inspected in Chrome. The new homepage/mobile and three service/contact captures show the actual site. Original public GET responses were rendered through Playwright’s HTTP transport because direct Chrome navigation encountered QUIC/reset errors. No HTML, CSS or imagery was redesigned for those captures. Optional analytics was rejected and all outgoing writes were blocked. The source review has its own ignored evidence directory, `qa-output/elevatex/source/`.

The official website presents four service areas, concept-project examples, a restaurant message-to-order-draft illustration, a five-stage process, founder context and enquiry/WhatsApp paths. All four service URLs returned HTTP 200. Following the automation enquiry context selected the matching `ai-automation` option; the form’s POST destination and actual WhatsApp URL were inspected without submitting. Concept projects remain concepts; the restaurant illustration uses fictional sample data and requires confirmation. Hamid’s confirmed role is **agency founder and website owner**. Agency ownership alone does not establish sole design/development credit, a larger team, commercial client history or measured business results.

The case study answers the agency-ownership question directly and uses relevant digital-agency website, web-development, AI-automation and chatbot terms where they describe the actual interface. These are intent choices, not verified keyword-volume or ranking measurements. No rankings, AI citations, email delivery or search-console index status are claimed.

## Changed files

| File | Purpose |
| --- | --- |
| `data/projects.ts` | Refresh the existing agency record, current domain, name, screenshot subject and official-agency classification; remove obsolete unavailable status. |
| `data/project-details.ts` | Dated, answer-first agency walkthrough, confirmed role, design decisions, visitor journey, real captures, visible answers and contextual reading. |
| `app/work/[slug]/page.tsx` | Show a confirmed non-demo role and link this page’s main entity to the existing agency Organization. |
| `data/site.ts`, `data/seo.ts`, `app/about/page.tsx` | Keep agency naming, current domain, founder relation and visible About destination consistent. |
| `components/projects/ProjectLinks.tsx` | Give the official agency its own descriptive story link. |
| `app/case-studies/page.tsx` | Explain the official-agency classification alongside demos and experience notes. |
| `components/curve/projects.ts` | Refresh the agency invitation; retain all frame placement and alternating-wall rules. |
| `public/images/projects/elevate-x*.webp` | Replace current desktop/mobile captures and add actual service/automation/contact evidence; retain the old `-preview` file as history. |
| `public/images/responsive/`, `public/images/curve/` | Build-generated responsive and gallery derivatives of the refreshed images. |
| `data/social-preview-design.json`, `scripts/social/catalog.mjs` | Add a per-route image version override so this story gets a fresh v3 URL without changing unrelated social banners. |
| `data/social-images.json`, `scripts/social/asset-manifest.json`, `public/images/social/hamid-work-elevate-x-v3.jpg` | Generated metadata registry, image manifest and actual 1200 × 630 preview; prior v2 file retained. |
| `scripts/qa-elevatex.mjs` | Verify public ownership/role, schema, metadata, links, images, responsive accessibility and no-JavaScript reading. |
| `scripts/qa.mjs`, `scripts/lib/project-inventory.mjs`, `scripts/qa-curve-recovery.mjs` | Replace obsolete expired-domain expectations with the current official agency classification and live destination. |
| `CONTENT-PUBLISHING.md`, `docs/content/authority-editorial.md`, `public/images/projects/README.md` | Record ownership, evidence boundaries, screenshot provenance and isolated social versioning. |

## Search and entity handling

The story keeps one canonical URL and an indexable server-rendered body. The existing Person and agency Organization identifiers remain connected through the verified founder relation; the agency identifier and URL now use `.org`. The story’s WebPage references that Organization. It does not pretend the agency is a self-directed demo, a commissioned client, a review or a measured-result case study. Sitemap and discovery output reuse the existing route registry. No score-driven FAQPage or other experimental schema was added.

The agency’s own public robots file allows ordinary crawlers and OAI-SearchBot and blocks GPTBot; its sitemap lists its real service and editorial URLs. Search access and model-training access are distinct controls. These external settings were inspected, not changed. Public crawl permissions do not establish that a page is indexed or cited.

## Verification

Tests ran against a clean production export at `http://127.0.0.1:3011`, with this release’s source/assets compared byte for byte before the commit. Unrelated process-section changes are outside this release.

| Check | Actual result |
| --- | --- |
| `npm run build` | Pass: compilation, TypeScript, 63 generated routes, 57 canonical pages and production host assets. |
| `node scripts/qa-elevatex.mjs` | Pass: four groups, nine widths (320, 360, 375, 390, 414, 430, 768, 1024 and 1440), four scoped WCAG A/AA scans with no violations, five decoded images, ownership/role and linked Organization schema, live link, contextual enquiry, archive/story uniqueness and no-JavaScript reading. |
| `node scripts/qa.mjs` | Final isolated run: **43/43**, no browser runtime errors; existing homepage, service links, navigation, contact/planner, archive, project stories, intro and consent-dependent events preserved. |
| `node scripts/qa-seo.mjs` | Pass: **57 pages, 133 assets, zero failures**; server-readable content, metadata, canonical/indexability, service routes, internal links, images and responsive checks. |
| `node scripts/qa-social-preview.mjs` | **6/6**: 57 pages and 58 image resources. The refreshed agency story uses v3; its existing v2 still returns HTTP 200. |
| `node scripts/qa-curve-math.mjs` | Pass: inventory, path/frame geometry, wall normals, responsive projection and state-machine guards. |
| `node scripts/qa-curve.mjs` | Pass: ten viewports from 320 to 1920, six scoped accessibility scans, **20 complete open/chapter/close cycles**, both walls, touch walking/opening/swiping, reverse transitions, history/orientation, reduced motion and no-JavaScript fallback; no runtime errors. |
| `node scripts/qa-curve-recovery.mjs` | Four recovery groups pass, including delayed textures, keyboard/interrupted close, fallback, agency direct-link opening, current live destination and return without intro replay. |

One initial regression expectation omitted the existing `/ Hamid` suffix; the fixture was corrected. A concurrent run also produced one service-navigation timeout. That timeout did not reproduce in ten consecutive keyboard navigation checks; the final isolated full suite passed. No service implementation was changed to conceal it.

Desktop, tablet and mobile story screenshots are in `elevatex-release/qa-output/elevatex-release/`; gallery captures and results are in `elevatex-release/qa-output/elevatex-curve/`. The release uses desktop Chrome and emulated touch viewports; physical phone/Safari testing and field GPU/FPS measurements are not claimed. Source enquiry delivery, external search indexing, rankings and AI citations remain unmeasured. The public apex `.org` host is used throughout; a separate `www` probe returned HTTP 522 during research and is not a portfolio destination.

No new account or secret is required for this portfolio update. The agency’s external backend and settings were not modified. Source contact checks stop before a real submission/security challenge; inbox delivery requires a separate authorized end-to-end check.
