# Portfolio case studies and corridor refinement — 7 December 2026

All 20 portfolio projects now have a documented story. Twelve missing project routes were added and five earlier walkthroughs were expanded; the recently published Lumora, RealNet and official ElevateX Lab stories remain intact. The inventory consists of 18 owner-confirmed self-directed demos, one interface-notes project and Hamid’s official agency website. The six homepage selections retain their order and hover behaviour.

## Project intent and proof

The following are descriptive search targets based on the actual projects and visitor questions. They are not keyword-volume measurements or a ranking forecast. Each route addresses a specific example rather than duplicating the main web-development service page.

| Existing project URL | Primary topic | Evidence classification |
| --- | --- | --- |
| `/work/lumora-dental/` | Dental clinic website design demo | Self-directed design/development demo |
| `/work/realnet-property/` | Real estate website design demo | Self-directed design/development demo |
| `/work/bridal-house/` | Bridal website design | Self-directed development demo |
| `/work/ink-grail/` | Tattoo studio website experience | Interface notes; no additional role asserted |
| `/work/qadeer-jewellers/` | Jewellery showroom website design | Self-directed development demo |
| `/work/classic-detailers/` | Car detailing website design | Self-directed design/development demo |
| `/work/aurelia-beauty/` | Beauty salon website design | Self-directed design/development demo |
| `/work/carpe-diem/` | Barbershop website design | Self-directed design/development demo |
| `/work/dylan-seedin/` | Photography portfolio website | Self-directed design/development demo |
| `/work/fortress-events/` | Wedding venue website design | Self-directed design/development demo |
| `/work/infinity-salon/` | Hair salon website design | Self-directed design/development demo |
| `/work/defence-marquee/` | Wedding marquee website design | Self-directed design/development demo |
| `/work/bespoke-tailors/` | Bespoke tailor website design | Self-directed design/development demo |
| `/work/luxury-florist/` | Florist and gifting website design | Self-directed design/development demo |
| `/work/iron-lodge/` | Gym website design | Self-directed design/development demo |
| `/work/davis-portfolio/` | Designer portfolio website | Self-directed design/development demo with a fictional persona |
| `/work/editing-julian/` | Video editor portfolio website | Self-directed development demo; no video-editing credit asserted |
| `/work/hamid-design-services/` | Graphic design services website | Self-directed design/development demo; legacy offer text is illustrative |
| `/work/luxwatch/` | Watch storefront website design | Self-directed design/development demo |
| `/work/elevate-x/` | Official digital agency website | Official agency site; founder/website-owner role |

The owner confirmed thirteen additional design/development roles on 7 December 2026, recorded in `data/demo-projects.json`. Earlier confirmation dates and narrower development-only roles were preserved. Demo pricing, biographies, ratings, awards, stock, testimonials, credentials and business results were not republished as verified facts. No lead, booking, payment or order was submitted during source research.

Each story has its own search title and description, a direct opening, visible project questions, distinct decisions and journey, real screenshots, a review date, relevant reading and working enquiry/planner destinations. All twenty routes use the existing canonical, social metadata, sitemap and server-rendered content system. Confirmed demos reuse the Person → CreativeWork → WebPage relationship. No FAQPage, Review, AggregateRating, Product, fabricated business entity or experimental AI markup was introduced.

This follows the emphasis on original evidence and useful, accessible content in [Google’s AI-search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). Queries were researched for context; no authenticated Search Console property, keyword-volume dataset, rankings or AI citations were available to measure. Pakistan remains Hamid’s actual base; locations displayed inside demos do not establish his offices or clients.

## Source and screenshot review

Seventeen public project sites returned HTTP 200 and were inspected at 1440×960 and 390×844. Their source, headings, links, fields and viewport observations are recorded in ignored `qa-output/case-studies-dec07/review.json`. The release refreshes 34 opening desktop/mobile images and adds 34 discovery/journey screenshots. Skip/Decline controls were used normally to avoid intros and cookie panels obscuring the captures. No source HTML or CSS was changed for the screenshots.

Carpe Diem and Bespoke Tailors emitted React hydration warnings in the external source review. Their visible interfaces were documented; their remote application code was not changed. The portfolio release has its own runtime and accessibility tests. Source demonstrations and their commercial integrations are distinct from the portfolio’s publishing implementation.

Editing Julian’s additional captures show consent placeholders for embedded videos and an external calendar. Captions identify these exact pre-consent states; playback, calendar availability and completed bookings were not verified.

Existing social banners whose rendered bytes changed receive new per-route image versions. Previous image files are retained. Twelve new story routes receive their first banners in the established design system. The current route registry, image manifest and actual JPEG dimensions are checked together.

## Floor alignment and mobile gallery

The previous inscriptions were positioned 3.2 world units before their frames. Floor seams used an independent 4.3-unit desktop / 6.4-unit mobile interval, while project spacing was approximately 3.85 units. These independent positions caused titles to appear in another project’s floor section.

Each frame now supplies one floor bay: its centre is exactly the frame station, and its boundaries are the midpoints to its neighbours. The title/tagline uses that centre. An inset outline follows the curved corridor within those same bounds. The existing 2.4-unit inscription depth fits inside every bay, so the corridor does not need extra length. Inscriptions fade as they pass under the camera, preventing cropped foreground titles from obscuring the controls. Left/right alternation, camera path and reverse transitions are retained.

On phones a clear HTML card identifies the nearby frame, its wall and invitation, with a decoded project thumbnail and explicit tap-to-preview action. It shares the active station with the progress counter. Close restores focus to that control when visible and to the existing frame control after a layout change. Touch gestures beginning on controls do not also move the camera. Wall textures use bounded hardware anisotropy and mobile rendering uses up to 2× device pixel ratio, preserving the existing adaptive slowdown/fallback safeguards. Small perspective-mounted website text is inspected in the front-facing preview; distant wall screenshots are not presented as fully readable documents.

The longer stories exposed a keyboard-accessibility defect in the immersive chapter panels: overflowing text was not focusable. Each text region now has a named focus target and visible focus outline. Vertical arrow and page keys scroll that text, while horizontal arrow keys retain chapter navigation. The wheel also scrolls overflowing introduction text before advancing chapters. Return-layer copies stay out of the tab sequence.

## Changed source files

| File | Implementation |
| --- | --- |
| `data/projects.ts` | Publish the twelve missing detail destinations and apply confirmed demo classifications and factual summaries. |
| `data/demo-projects.json` | Thirteen new dated confirmations, contribution, scope and production considerations. |
| `data/project-details.ts` | Twelve new walkthroughs, five enriched stories, distinct metadata and questions, original screenshot commentary and contextual reading. |
| `app/about/page.tsx`, `app/editorial-policy/page.tsx` | Explain the current evidence categories and confirmed roles consistently. |
| `data/social-preview-design.json` | Fresh per-route versions only where existing banner imagery changed. |
| `components/curve/projects.ts` | Shared frame and floor-bay coordinates. |
| `components/curve/gallery-art.ts` | Curve-following inset floor-bay outline geometry. |
| `components/curve/architecture.ts` | Place titles at their frame station and replace unrelated floor seams with project bays. |
| `components/curve/textures.ts`, `components/curve/scene.ts` | Sharper bounded texture sampling, mobile pixel ratio and floor-layout diagnostics. |
| `components/curve/CurveExperience.tsx`, `app/curve.css` | Mobile project identity/preview control, shared active index, touch isolation and focus restoration. |
| `components/curve/CaseStudy.tsx` | Named focusable long-text regions and vertical keyboard/wheel scrolling without losing chapter navigation. |
| `public/images/projects/` | Sixty-eight new or refreshed actual project screenshot assets; historical previews retained. |
| `public/images/responsive/`, `public/images/curve/` | Generated responsive and gallery derivatives. |
| `data/social-images.json`, `scripts/social/asset-manifest.json`, `public/images/social/` | Generated route metadata, banner manifests and versioned real previews. |
| `scripts/qa-project-stories.mjs` | All-story publication, metadata, evidence, responsive, accessibility, schema and no-JavaScript checks. |
| `scripts/qa-curve-floor.mjs`, `scripts/qa-curve-math.mjs` | Floor-bay geometry and mobile identity/rendering/touch/reverse checks. |
| `scripts/qa.mjs`, `scripts/qa-dental.mjs`, `scripts/qa-elevatex.mjs` | Inventory-aware expectations and social-version checks without obsolete eight-story/empty-filter assumptions. |
| `CONTENT-PUBLISHING.md`, `docs/content/authority-editorial.md`, `public/images/projects/README.md` | Confirmation dates, evidence boundaries and capture provenance. |

## Production verification

The clean release excludes the pre-existing, unrelated process-section edits. The local production lifecycle was executed with the installed asset generators, Next production build (including TypeScript) and postbuild script. Browser checks ran against the resulting static export on port 3012.

| Check | Verified result |
| --- | --- |
| Production build and TypeScript | Pass: 75 generated routes, 69 canonical pages, 366 precompressed assets. |
| `qa-project-stories.mjs` | Pass: 20/20 stories, 80 responsive combinations at 320/390/768/1440px, 20 scoped accessibility scans, original image decoding, unique metadata, truthful roles, internal links, sitemap/overview and no-JavaScript content. |
| `qa-seo.mjs` | Pass: 69 pages, 191 image assets, no reported failures. |
| `qa-social-preview.mjs` | Pass: 6/6 groups, 69 pages and 70 current images; crawler-style requests, crop checks and public image access. |
| `qa-curve-math.mjs` | Pass: all 20 floor centres coincide with their frame stations, contiguous bays contain the title footprint, and curved outline geometry remains on the floor. Existing camera/projection/state invariants also pass. |
| `qa-curve-floor.mjs` | Pass: 320/390/768/1440px, 4 scoped accessibility scans, no overflow, decoded mobile thumbnails, bounded retina DPR, correct nearby identity, tap/close/exact progress and focus return. Long text scrolls by keyboard at 320/390px. |
| `qa-curve.mjs` | Pass: 10 viewport widths, all 20 project open/chapter/close cycles, 6 scoped accessibility scans, wheel isolation, history navigation, touch walking and horizontal chapter swipes, orientation changes, context-loss fallback, reduced motion and no-JavaScript links; zero recorded runtime errors. Production omits development-only matrix/renderer diagnostics; those branches do not constitute performance measurements. |
| `qa-curve-polish.mjs` | Pass: 30 preview layouts across 10 widths, centred action labels, comfortable targets, all existing wall/end artwork responses and responsive screenshots; no recorded runtime errors. |
| `qa-curve-recovery.mjs` | Pass: 4 recovery groups covering short-phone keyboard controls, interrupted/repeated close, view persistence, unavailable WebGL, delayed high-resolution images, direct project hash and route return without intro replay. |
| `qa.mjs` | Pass: 43/43 groups, zero runtime errors. Covers the homepage at 11 widths, six selected previews, mobile menu, archive filters and images, all 20 stories, contextual project links, consent-gated analytics, brief download and intro/fallback behaviour. |

Screenshots were saved in the clean release’s `qa-output/project-stories/`, `qa-output/curve-floor/`, `qa-output/curve-3/` and `qa-output/curve-polish/after/` folders. Desktop/mobile floor compositions and representative stories were visually inspected. Fifty-seven previously published social-banner files retain their exact bytes; twelve new story previews and nine refreshed existing previews use separate image URLs.

Desktop Chrome and emulated mobile checks do not constitute physical phone, Safari, field-performance or search-ranking measurements. No enquiry, booking or purchase was sent during these checks. The initial gallery accessibility run exposed unfocusable long text; the fix described above passed the subsequent complete gallery run. The final content pass explicitly labels Editing Julian’s pre-consent captures rather than implying verified video playback or available appointments.

After publication, the owner can use the existing Search Console property to inspect the new canonical URLs and monitor `/work/` queries, impressions and clicks. Qualified enquiries require actual delivery and business review; clicks and demo states are separate events. Indexing requests and changed search performance are not claimed by this implementation.
