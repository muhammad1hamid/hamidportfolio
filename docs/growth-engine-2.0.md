# Growth Engine 2.0 implementation

9 December 2026. Implements the supplied 78-section brief on the existing `/growth/` route. The full-page reference sets the composition; the five newer advertising posters replace its superseded workstream illustrations.

## 1. Implemented changes

The former long directory becomes a split editorial hero, concise business problem, 2 + 2 + 1 poster grid, connected customer journey, five-choice diagnostic, practical deliverable rows, compact evidence, business starting points, local information, the canonical FAQ, related resources and an ivory closing CTA. Default desktop content is approximately 8,124px high at 1440px versus the captured 13,732px baseline; the expanded scopes and examples remain available in flow.

## 2. Final page structure

Existing navigation → magnifier/blue-king hero → invisible-business problem and three unboxed issues → five workstreams → customer discovery journey and optional buyer scenarios → diagnostic → deliverables and optional sample audit/delivery formats → actual evidence → three business starting points → Islamabad context and local questions → existing eight-question FAQ → thinking/planning resources → final CTA → existing footer.

The user’s expanded written requirements take precedence over the reference image’s shorter set of supporting sections. No unrelated page was redesigned.

## 3. Created and modified files

| File                                       | Responsibility                                                                                     |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `components/seo/GrowthEngine.tsx`          | Existing service-route adapter and unchanged connected schemas                                     |
| `components/growth/GrowthOverview.tsx`     | Small section components composing the overview                                                    |
| `components/growth/GrowthArtwork.tsx`      | Responsive images, intrinsic dimensions and responsive hero preload                                |
| `components/growth/GrowthWorkstreams.tsx`  | Five native workstream disclosures and fragment enhancement                                        |
| `components/growth/GrowthDiagnostic.tsx`   | Native radio selection, recommendation and safe contact destination                                |
| `components/growth/GrowthCta.tsx`          | Existing Growth enquiry route and action tracking                                                  |
| `components/growth/GrowthInteractions.tsx` | Scoped FAQ/resource interaction events                                                             |
| `components/growth/GrowthPage.module.css`  | Page-scoped visual, responsive and motion styles                                                   |
| `data/growth-engine.ts`                    | Workstream and deterministic diagnostic content                                                    |
| `data/growth-artwork.json`                 | Image dimensions, responsive candidates and byte counts                                            |
| `data/google-analytics.ts`                 | Additional typed Growth event names, preserving existing consent handling                          |
| `data/project-events.ts`                   | Bounded `growth_evidence` entry for the existing project event system                              |
| `scripts/growth-artwork.mjs`               | Manual, non-destructive preparation of the six artwork assets                                      |
| `scripts/qa-growth-overview.mjs`           | Focused production browser and logic checks                                                        |
| `scripts/qa-search-ci.mjs`, `package.json` | Run the new focused checks in the existing production CI pipeline and expose a direct test command |
| `scripts/qa-discovery.mjs`                 | Updated Growth action copy and access to now-collapsed buyer examples                              |
| `.github/workflows/search-quality.yml`     | Retains the new Growth browser reports and screenshots with existing CI evidence                   |
| `docs/growth-engine-2.0-extraction.md`     | Seven-layer reference extraction and composition decisions                                         |
| `docs/growth-engine-2.0-assets.json`       | Source hashes, image inventory and preparation treatment                                           |
| `docs/growth-engine-2.0-hero-prompt.txt`   | Exact generation prompt and saved paths                                                            |
| `public/images/growth-engine/*.webp`       | Six full compositions and eighteen responsive alternatives                                         |

Existing navigation, footer, contact forms, privacy provider, portfolio content and unrelated process/timeline edits were left intact. No dependency was added. Production builds were made in an isolated release export excluding unrelated work.

## 4. Visual assets used

| Artwork                 | Source                                                                   | Base WebP     | 480px candidate |
| ----------------------- | ------------------------------------------------------------------------ | ------------- | --------------- |
| Visibility hero         | Clean matching artwork generated from the top of the full-page reference | 64,388 bytes  | 10,118 bytes    |
| Search Foundations      | Supplied 01_20_08 PM-1 poster                                            | 88,882 bytes  | 16,694 bytes    |
| Answer Readiness        | Supplied 01_20_09 PM-2 poster                                            | 108,248 bytes | 15,210 bytes    |
| AI Discovery            | Supplied 01_20_10 PM-3 poster                                            | 86,368 bytes  | 14,846 bytes    |
| Conversion Paths        | Supplied 01_20_11 PM-4 poster                                            | 115,298 bytes | 17,028 bytes    |
| Measurement & Iteration | Supplied 01_20_13 PM-5 poster                                            | 116,778 bytes | 11,668 bytes    |

All twenty-four files together total **1,089,402 bytes**, including every alternative resolution. A browser chooses one candidate per image. The five posters retain their original aspect ratio and complete composition; no headline, focal object or important visual was cropped away.

## 5. Artwork substitution and generation

The standalone magnifier hero was not attached. A clean matching still-life was generated with the **built-in image_gen tool**, guided by the supplied full-page reference. It preserves the complete lens, cobalt king, black pawns, dark materials and restrained lighting. This is a new matching asset, not a crop claimed to be an original separate attachment.

Generated source: `qa-output/growth-2/hero-source.png`. Production asset: `public/images/growth-engine/hero-visibility.webp`. The final prompt and provenance are in `docs/growth-engine-2.0-hero-prompt.txt` and the asset manifest. No other artwork was replaced or generated. The older glass layers and molecular-sphere illustrations are not rendered.

## 6. Workstream cards

Four equal-width desktop cards precede one spanning Measurement card. Every poster is displayed intact, followed by real HTML service title, description and a single scope action. The fifth uses a deliberate side-by-side desktop composition and stacks normally on mobile. No duplicate visible advertising headline is overlaid on the poster.

Native `<details>` panels contain practical review items, example deliverables, prerequisites, connections to the wider service and a real project-discussion action. Enter, Space and touch work. Exclusive grouping keeps one scope open, with an older-browser fallback. The service content remains in initial HTML and works without JavaScript. Direct detail fragments open the corresponding scope after hydration. No thin new service routes were introduced.

## 7. Diagnostic behavior

The five deterministic choices recommend, respectively: Search Foundations; Answer Readiness + AI Discovery; Conversion Paths; Measurement & Iteration; or an initial Growth Engine review. Recommendation copy and relevant workstream fragment links update immediately. Native radios supply arrow-key behavior and checked state; a polite status message announces changes.

There is no audit request, random score, loading animation, API dependency or email gate. The contact action uses the existing service/source parameters to preselect Growth. The interface explicitly says the diagnostic answer is **not sent** and asks the visitor to mention the starting point in their own note. No form field is filled with private diagnostic data and no submission happens automatically. Without JavaScript, misleading inactive radio options are replaced by a clear workstream/contact fallback.

## 8. Responsive verification

Checked at **320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px**. No horizontal overflow was found. Desktop retains 2 + 2 + 1; narrower viewports stack all five in order. Poster aspect ratios remain accurate. The real service titles and descriptions remain readable even where the poster’s supplementary category label becomes small. Main advertising statements remain visible; the source poster is not reduced to a thumbnail.

Mobile puts copy above the complete hero, converts the customer journey to a vertical sequence, stacks diagnostic controls/output, stacks deliverables and audit rows, and uses the shared FAQ’s charcoal/ivory mobile pattern. Primary controls have at least 44px targets. Existing mobile navigation opens and closes correctly.

## 9. SEO content preservation

The original five workstream IDs, buyer-scenario IDs, audit/delivery IDs, local question IDs and all other meaningful published fragments are retained. Existing portfolio, author, testimonials, crawl/sitemap, planner, educational and related-service destinations remain present. All eight existing FAQs and their answers remain. The existing business categories, output definitions, engagement formats and project delivery method are consolidated into concise visible sections and accessible details.

The existing metadata, canonical `/growth/`, Service, WebPage, BreadcrumbList and organization relationships are preserved. No FAQ rich-result claim, invented rating, fake office or guaranteed outcome was added. The page distinguishes the conceptual ascending blocks and self-directed interface demos from measured SEO results. Pakistan is the factual base, Islamabad is a service market and meetings remain by arrangement.

The existing Google guidance link was checked against its current redirect to the [Google Search generative-AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). Core Search requirements and useful, accessible content remain the basis of the explanation; no invented AI-only schema or promised placement was introduced.

## 10. Accessibility

Semantic headings, lists and definition rows remain independent of artwork. Poster alt text conveys the advertising statement and visual metaphor once. Workstream controls have associated panels and accurate expanded state; no whole-card nested link trap or hover-only disclosure is used. The diagnostic uses native radio semantics, visible focus, explicit output labeling and non-color selected state. The existing FAQ retains its keyboard navigation, aria associations, accessible open/closed content and no-JavaScript fallback.

Focused WCAG A/AA axe scans passed at 1440px and 390px with workstream and sample audit details open. This is an automated accessibility check, not a claim of a complete assistive-technology audit or formal WCAG certification.

## 11. Image delivery

All six compositions use WebP at native or smaller dimensions with 480/768/1100px candidates. Five below-fold poster images are lazy. The hero uses high priority, a matching responsive preload and synchronous eager decoding; explicit dimensions reserve space. No original PNG is requested by the production page. Network verification checks that each picture fetches one candidate without a duplicate base-image request.

Preparation is manual: `node scripts/growth-artwork.mjs --posters "<supplied images folder>" --hero "<clean hero source>"`. Deployment uses committed assets and does not depend on Downloads or the generation directory.

## 12. Motion

Short opacity/translate entrances use the established easing. Existing scroll reveals are reused. Fine-pointer artwork hover is a restrained 1.02 scale; text stays still. Scope and recommendation changes have short transitions, and shared FAQ motion remains. Reduced-motion users receive static visible content and immediate state changes. No new WebGL, particle system, scroll engine or cursor was added.

An actual-wheel test traversed the complete 1440px page and found no visible section left unrevealed. Fresh-visit testing confirmed the existing intro completes and releases the hero. The artwork hover and stationary text were measured in the browser, with no normal-motion runtime errors. The recommendation panel may grow to accommodate a longer selected explanation; it does not overlay adjacent content.

## 13. Analytics and privacy

The existing provider and consent gate are reused. Additional events cover workstream expansion, diagnostic selection/action, relevant resource links and FAQ question indices. Existing Growth CTA, planner and WhatsApp events remain. Real project links use the existing project-event factory with a bounded Growth evidence entry.

Only known public issue/workstream codes, resource paths and numeric FAQ indices enter these events. Tests confirm silence before consent, bounded data after consent and no private query value or diagnostic text. Navigation and diagnostic actions do not emit `generate_lead`. Linux CI exposed a deferred native `toggle` event crossing a consent change; workstream tracking now runs synchronously on summary activation, preserving consent at the time of the action and avoiding programmatic-open events. A deterministic consent-transition regression covers this case.

## 14. Actual verification results

The twelve focused check groups passed: deterministic logic/fallback; metadata/schema/links/fragments; keyboard/grouped scope/direct fragment; all diagnostic outcomes/contact context; buyer examples/local answers/FAQ; ten viewport widths; image delivery; expanded desktop/mobile axe; consent/private tracking; no-JavaScript content; reduced-motion touch/navigation; and no runtime exceptions. The final clean-export CI runner repeated all twelve successfully after the responsive preload change, alongside the SEO and answer-readiness suites. These Growth checks are now part of the existing Search quality CI pipeline.

The production search regression passed for **69 canonical pages, 202 assets and 349 linked same-site fragments**, including the existing 32 answer-readiness responsive combinations. All links and connected schema resolved. All eleven local-service page contexts and their responsive/accessibility portions also passed; that older suite’s later canonical-origin transport fixture terminated with `Route is already handled` and is not claimed as an overall passing suite.

The older broad discovery script remains blocked by its pre-existing Contact label expectation (`Chat on WhatsApp`) before it reaches the Growth assertions. Its affected Growth labels/disclosure access were updated, but its unrelated Contact/planner legacy flow is not marked passed. The new focused test independently verifies the current Growth contact category, empty note field and no automatic transmission.

## 15. Production build

Full `npm run build` preparation, Next 16.5 static build, TypeScript and postbuild passed, generating all 75 routes. The final image-preload change was rebuilt and typechecked. Prettier and changed-file whitespace checks passed. No ESLint configuration/task exists, so no lint pass is claimed. The local parent-lockfile warning remains unchanged. The existing build continues withholding the video sitemap pending verified video publication data.

## 16. Visual diff and limitations

The desktop, tablet and phone renders were opened and compared with the reference. The seven-layer extraction precedes implementation. Hero composition, three problem rows, grid alignment, poster subjects, journey, diagnostic, local context, shared FAQ and ivory CTA match the approved direction. The explicit full-poster and expanded-content requirements account for the taller cards and additional supporting rows versus the older full-page concept.

Layout, typography, color, component geometry, spacing, atmosphere, keyboard controls, image loading, no-overflow and reduced-motion gates passed in the reviewed states. The two-second comprehension principle is a design objective; no user-study success or conversion lift is claimed. The hero is matching generated artwork, not a byte-identical original. Poster category microtext is supplementary on narrow screens; real HTML headings carry the service name.

## 17. Preview and evidence

Local production preview: `http://127.0.0.1:3018/growth/` while the review server is running. To recreate: `npm run build`, then set `PORT` and run `node scripts/serve.mjs`. Run the focused check with `QA_BASE_URL=<preview origin> node scripts/qa-growth-overview.mjs`.

Browser reports, ten-width measurements, baseline/final screenshots, normal-motion captures and performance runs are under ignored `qa-output/growth-2/`. Desktop/mobile evidence is `growth-1440.jpg` and `growth-390.jpg`; card-specific captures are `workstreams-1440.jpg` and `workstreams-390.jpg`.

## 18. Performance measurements

Lighthouse 13.6.0 ran three alternating baseline/redesign mobile simulated navigations, followed by three final navigations after adding a responsive hero preload and explicit eager decode. Production static exports, reduced motion and blocked third-party analytics were used; these are local laboratory diagnostics, not field p75 or INP measurements.

| Median of three runs     | Previous page | Final page |
| ------------------------ | ------------- | ---------- |
| Performance score        | 99            | 92         |
| Largest Contentful Paint | 1.07s         | 3.23s      |
| Cumulative Layout Shift  | 0.0316        | 0.0006     |
| Total Blocking Time      | 147ms         | 134ms      |

The new hero image becomes the largest first-screen element. Its request is discoverable in initial HTML, eager and high priority, and the responsive preload is verified against duplicate-request checks. The final runs ranged from 90 to 96, with LCP from 2.59s to 3.30s. Layout shift is lower than the baseline, but the 2.5s LCP target is not achieved under these simulated mobile conditions. No field INP result or search-ranking improvement is claimed. Raw results and throttling conditions are in `qa-output/growth-2/lighthouse/` and `qa-output/growth-2/lighthouse-tuned/`.

Final publication status is recorded in the release evidence after verification.
