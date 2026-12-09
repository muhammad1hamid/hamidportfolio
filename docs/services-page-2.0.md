# Services Page 2.0

Implemented on 9 December 2026 from the supplied 51-section Services Page 2.0 brief. The approved charcoal, ivory and warm orange direction governs the design. Scope is the Services overview, its isolated components, prepared artwork and verification.

## 1. What changed

The old text directory becomes a centered conceptual hero, four equal service faces, a short working process, a HAMID Labs feature and a solid ivory enquiry section. The full eleven-service catalog remains available through native disclosures. Resource links preserve planning, agency collaboration and the existing chatbot/agent/workflow comparison.

## 2. Files

| File                                          | Purpose                                                                       |
| --------------------------------------------- | ----------------------------------------------------------------------------- |
| `app/services/page.tsx`                       | Server page, original metadata and connected CollectionPage schema            |
| `components/services/ServicesOverview.tsx`    | Hero, process, resources, Labs and final enquiry sections                     |
| `components/services/ServiceCategoryGrid.tsx` | Native grouped disclosure, real destinations and consented interaction events |
| `components/services/ServiceArtwork.tsx`      | Responsive picture sources and intrinsic image dimensions                     |
| `components/services/ServiceIcon.tsx`         | Small, consistent outline icons                                               |
| `components/services/ServicesPage.module.css` | Page-scoped layout, interaction, responsive and reduced-motion styles         |
| `data/services-overview.ts`                   | Approved presentation mapped to the existing service catalog                  |
| `data/services-artwork.json`                  | Actual dimensions, sizes and responsive candidates                            |
| `data/google-analytics.ts`                    | Three additional typed event names; existing consent/privacy behavior reused  |
| `scripts/services-artwork.mjs`                | Manual extraction from the supplied artwork sheet                             |
| `scripts/qa-services-overview.mjs`            | Production-browser functional, responsive, accessibility and privacy checks   |
| `docs/services-artwork-manifest.json`         | Source hash, extraction coordinates and output inventory                      |
| `public/images/services/*.webp`               | Six illustrations and thirteen smaller responsive variants                    |

No dependency was added. Unrelated process/timeline edits and assets were excluded from the release export and commit.

## 3. Artwork inventory

All six panels are independently extracted from **Premium Dark Studio Services Asset Grid-3.png**. The production page never loads the composite sheet or the original PNG files. Crops exclude separator lines; no baked webpage text or navigation was used.

| Placement        | Approved subject                             | Native crop | Base WebP    |
| ---------------- | -------------------------------------------- | ----------- | ------------ |
| Hero             | Charcoal cube and illuminated HAMID asterisk | 646 × 389   | 18,560 bytes |
| Web Experiences  | Laptop with mountain website                 | 497 × 389   | 15,974 bytes |
| Growth Engine    | Orange chess king among dark pieces          | 491 × 389   | 13,384 bytes |
| Smart Systems    | Metallic gear with orange interior           | 484 × 335   | 14,050 bytes |
| AI Conversations | Phone and conversation bubbles               | 459 × 335   | 10,714 bytes |
| HAMID Labs       | Angled workflow workspace                    | 690 × 335   | 16,274 bytes |

Nineteen committed WebP files total **215,662 bytes**, including all alternatives. Each browser requests one appropriate candidate for each picture. Extraction never enlarges source pixels.

## 4. Substitutions and reference fidelity

No image substitution or generation was necessary: the specifically requested cube, laptop, chess king, gear, phone and workspace are present in the supplied sheet. The other ten supplied concept images are not substituted for these subjects. No separate whole-page layout reference was present among these eleven attachments; the written composition and approved subject sheet provide the layout and asset instructions.

The laptop/king/gear/phone order, exact service descriptions, Manrope interface text, orange Instrument Serif emphasis, understated thin borders and equal desktop card faces follow the brief. Small decorative controls use actual SVG; page headings, descriptions and destinations are live HTML.

## 5. Hero

The headline, description and two controls are centered. The cube sits in a separate lower/right image region, with smaller tablet and mobile compositions. Desktop hero heights measured **660–668px**; tablet 650px. Mobile sizes adapt between 670px and 730px so the smallest screens retain readable copy and both controls.

`Explore services` targets `#our-services`; `Discuss your project` retains the existing contextual enquiry URL. The original global first-visit HAMID introduction remains in place.

## 6. Service discovery

Three categories use native `<details>` with an exclusive `name` group. Their circular arrow toggles an in-flow list beneath that card. Each control has an accessible name and an associated panel; expanded state is synchronized after hydration. Enter and Space operate the control, Tab reaches the revealed links, and the same circle collapses it. Native disclosure remains usable without JavaScript. A small fallback closes other open categories on older browsers.

Growth Engine links directly to `/growth/`. All eleven published detail URLs, all four pillar fragment IDs and the agency fragment ID remain stable. No new competing category URLs were created.

## 7. Responsive behavior

Verified at **320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px**. The desktop grid has two columns; it becomes one before the text/art split gets cramped. Typical wider phones retain the landscape composition, while narrow phones place copy above imagery. Card faces have equal heights at each width, all circular controls are 48 × 48px, and no horizontal overflow or description/action collision was detected.

The process becomes a vertical timeline on phones. Labs copy precedes the image there. The ivory enquiry banner changes from three desktop regions to a mobile stack. Existing navigation, mobile dialog and footer are reused.

## 8. Motion

The hero uses short opacity/translate entrances. Existing page reveals handle below-fold elements. Fine-pointer artwork hover is limited to a 4px lift and 1.025 scale, and controls have modest feedback. There is no new animation dependency, WebGL scene or scroll engine.

Reduced-motion users receive static, visible content and immediate interactions. A normal-motion wheel audit traversed the full page at 1440, 768 and 390px: no visible section remained hidden, and all headings finished at full opacity. The first normal-motion inspection recorded 18 animated elements.

## 9. Image and loading optimization

Explicit image dimensions reserve layout space. Responsive `<picture>` candidates use preprocessed WebP. The hero is eager with high fetch priority, following measurement of its contribution to Largest Contentful Paint; five below-fold pictures are lazy. No duplicate base/variant fetches were observed in the cold mobile navigation test. Assets can be rebuilt manually with `node scripts/services-artwork.mjs --source "<approved sheet path>"`; deployment builds use committed files and do not depend on Downloads.

The actual Labs destination remains the existing browser-based planning/simulation tools. A short visible note and descriptive alt text identify the artwork as a workflow concept.

## 10. Search preservation

The original Services title, meta description, canonical, social metadata and URL are retained through `pageMeta`. CollectionPage schema connects to the existing website/organization and breadcrumb entities. One H1, ordered service headings, useful alt text, SSR links and stable IDs are preserved. No rankings or client outcomes are invented.

The production search regression passed for **69 canonical pages, 197 assets and 351 linked fragments**. Connected schema and 32 existing answer-readiness responsive combinations passed with no runtime errors. Service links remain in HTML before client execution.

## 11. Functional checks

All **nine Services check groups passed**: metadata and destinations; keyboard/grouped disclosure; ten viewport widths; image delivery; closed and open WCAG A/AA axe scans; consented private analytics; native no-JavaScript behavior; reduced motion/touch/mobile navigation; and no client runtime exceptions. Run with a built static preview and `QA_BASE_URL=<origin> node scripts/qa-services-overview.mjs`.

Interaction analytics reuse the existing consent boundary. Category, service and resource values are allowlisted from the page data. No enquiry text or personal information is sent. Navigation clicks do not emit `generate_lead`; existing Contact/WhatsApp/agency/planner tracking is preserved.

## 12. Production checks

The full `npm run build` lifecycle passed in a clean release export, including asset preparation, Next 16.5 static generation, TypeScript and postbuild host/search files. All 75 generated routes completed. A separate TypeScript check and Prettier check passed. The repository has no configured ESLint command; no lint result is claimed.

The existing build warning about the parent workspace lockfile remains a local export condition. The video sitemap continues to be withheld by the existing pipeline because verified video publication data is not supplied.

## 13. Visual review and limits

Two visual review rounds were completed. Final desktop, tablet and phone screenshots were opened and reviewed, along with 320px card crops and a normal-motion scroll capture. The final reduced-motion geometry inspection returned **0 failures and 4 style warnings**. Its remaining warnings are expected from the approved design: responsive brand type sizes, compact 15px descriptive copy, no requested video, and intentionally compact left-aligned resource links. Existing smaller footer text is retained to honor the unchanged global footer requirement.

The normal-motion inspector's synthetic instant-scroll-plus-wheel sequence does not track Lenis like real wheel input. Its forced pointer-event hit test also treats the existing fully transparent route-transition veil as a covering element. These are documented diagnostic limitations, not reasons to alter global navigation/motion. Geometry was therefore independently checked using the site's supported reduced-motion preference; real wheel scrolling was tested separately without changing page code. First-visit intro and repeat-visit page states are distinguished using the existing session marker.

### Design critique

ROUND 1

Seen in one second: HAMID builds websites, search visibility and useful systems.

Idea (one sentence): The illuminated HAMID asterisk introduces four tangible commissioning choices.

Live thing: Native service disclosure with real destinations.

Layout words by section: hero=centered editorial / services=equal two-column faces / process=connected steps / Labs=split feature / CTA=ivory three-region field.

Scores: design 8.0 · usability 8.0 · creativity 8.0 · content 8.5 → overall 8.1.

Caps applied: Reference fidelity and truthful conceptual imagery take priority over novel composition; no independent user study is claimed.

Top three problems: the 430px AI description approached its control; the tablet sculpture crowded the secondary CTA; image tops showed a rectangular seam. Fixes increased the phone face spacing, reduced tablet sculpture size and added neutral edge masks. Small page labels were also raised to 13px.

ROUND 2

Seen in one second: Four clear service choices with distinctive studio illustrations and a direct enquiry route.

Idea (one sentence): HAMID's orange light connects a restrained service overview to practical business work.

Live thing: One expandable category at a time, equally usable by keyboard and touch.

Layout words by section: hero=centered editorial / services=balanced visual grid / process=horizontal-to-vertical sequence / Labs=cinematic split / CTA=solid ivory field.

Scores: design 8.7 · usability 8.8 · creativity 8.3 · content 8.7 → overall 8.6.

Caps applied: These are implementation self-review scores, not user-study or conversion results.

Top three remaining tradeoffs: 320px screens require taller text-above-art cards; sheet-extracted images have finite native resolution; the existing footer retains its smaller global text. The checks found no blocking collision, broken destination or accessibility violation in the reviewed Services states.

## 14. Preview and evidence

Local production preview: `http://127.0.0.1:3017/services/`.

Full desktop and mobile captures: `qa-output/services-2/services-1440.jpg` and `qa-output/services-2/services-390.jpg`. Focused card captures, no-JavaScript capture, ten-width measurements and interaction checks are in the same ignored output folder. The immutable source/crop inventory is committed in `docs/services-artwork-manifest.json`.

### Performance comparison

Lighthouse 13.6.0 used local production exports, mobile simulated throttling, reduced motion and blocked third-party analytics. Three baseline/redesign pairs were run in alternating order; after the hero priority adjustment, three additional redesigned-page navigations verified the final delivery behavior.

| Median of three runs     | Old directory | Final visual page |
| ------------------------ | ------------- | ----------------- |
| Performance score        | 97            | 96                |
| Largest Contentful Paint | 0.91s         | 2.78s             |
| Cumulative Layout Shift  | 0             | 0.0017            |
| Total Blocking Time      | 203ms         | 47ms              |

The richer hero image becomes the largest first-screen element, replacing the baseline's text-only LCP. Giving it high priority improved the initial redesigned median from 2.94s to 2.78s. The new page retains a strong overall lab score and very low layout shift, while its simulated mobile LCP remains above the 2.5s good threshold. These are local lab diagnostics, not measured field p75 or INP. The independent ten-width layout test measured zero unexpected shift in its reduced-motion interaction sessions. Raw runs are in `qa-output/services-2/lighthouse/` and `qa-output/services-2/lighthouse-high-priority/`.

Publication verification follows the authorized repository push.
