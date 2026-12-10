# About Page 2.0

The supplied 10 December 2026 full-page reference is the locked direction. This implementation keeps Manrope, the existing charcoal/orange identity, authentic portrait, navigation, footer and project evidence. It uses the latest supplied conceptual images only for the role, service cards, hero ribbon and shared conversion banner.

## Composition and copy

1. The person behind the work: authentic existing transparent `hamid-hero-warm.webp`, graded with CSS only; three factual identity items replace the unverified experience claim. Orange italic sans-serif `work.` and three heading lines follow the approved reference.
2. My role: supplied orange king, large on the left, practical builder copy on the right. More about me points to `#independent-practice`, not the same page URL.
3. Build, improve, support: three supplied colorful images in equal cards; web development, Growth Engine and agency routes remain real destinations.
4. Practical approach: compact principles, agreed support, Islamabad meetings by arrangement, remote work and verified profile links.
5. Real work: reuse the existing Work card/gallery and actual project records, screenshots, proof labels and dialogs. No fabricated client results.
6. Canonical warm ivory project conversion banner: one dartboard asset, unchanged contact context and WhatsApp destinations. Migrate equivalent banners; preserve specialized forms, tools and corridor navigation.

## Design checks

The idea is to pair Hamid's actual face and published work with the supplied conceptual art, so visitors can judge the person, approach and output together. Existing project previews are the interactive element; no unrelated playground or new animation library is added.

The user reference takes precedence over Taste's default prohibitions on eyebrows, hairlines, orange accent words, rounded cards, subtle banner gradients, three-line display type and purple within supplied artwork. The current global navigation/footer and signature intro are preserved. No random direction draw or external stock artwork replaces the approved design. Catalogue references were reviewed; none was adopted because they conflicted with the locked composition.

## Implementation

| Area                                                                | Files                                                                                                   |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| About route, metadata and connected entity                          | `app/about/page.tsx`                                                                                    |
| Portrait composition                                                | `components/about/AboutHero.tsx`                                                                        |
| Role, services, approach and portfolio disclosure                   | `components/about/AboutSections.tsx`, `AboutArtwork.tsx`, `AboutPage.module.css`                        |
| Three real service destinations                                     | `data/about-services.ts`                                                                                |
| Shared project card gallery and preview dialog                      | `components/projects/Work.tsx`                                                                          |
| Bounded About project-click context                                 | `data/project-events.ts`                                                                                |
| Canonical conversion component and styling                          | `components/shared/ProjectConversionCTA.tsx`, `ProjectConversionCTA.module.css`                         |
| Compatibility export for existing content pages                     | `components/seo/ContentPage.tsx`                                                                        |
| Homepage migration, retained private brief dialog and contact links | `components/sections/Contact.tsx`, `Contact.module.css`                                                 |
| Existing standalone final banners                                   | `components/growth/GrowthOverview.tsx`, `components/services/ServicesOverview.tsx`, `app/work/page.tsx` |
| Removed obsolete generic banner styling                             | `app/content.css`                                                                                       |
| Asset preparation and provenance                                    | `scripts/about-artwork.mjs`, `docs/about-2-artwork.json`                                                |
| Production browser checks and CI integration                        | `scripts/qa-about-overview.mjs`, `scripts/qa-search-ci.mjs`, `package.json`                             |

The About variant selects Lumora Dental, RealNet Property and ElevateX Lab from `data/projects.ts`. It reuses the original screenshots, proof labels, descriptions, story/live links, desktop/mobile dialogs, focus return and hover scrolling. Card crops are scoped to the visible grid, leaving mobile dialogs in their original portrait proportions. The homepage still has its six selected projects, with Lumora in the former detailing position.

## Authentic portrait and approved artwork

The existing transparent `/images/hamid-hero-warm.webp` and its responsive derivatives are reused. CSS applies grayscale and a small contrast adjustment. No face, body, hair or skin texture was generated or retouched. The social portrait remains the existing natural photograph.

| Supplied source                                 | Production use                                     |
| ----------------------------------------------- | -------------------------------------------------- |
| `ChatGPT Image Dec 10, 2026, 01_41_08 PM-1.png` | `public/images/about/hero-orange-ribbon*.webp`     |
| `ChatGPT Image Dec 10, 2026, 01_41_09 PM-2.png` | `public/images/about/role-chess-king*.webp`        |
| `ChatGPT Image Dec 10, 2026, 01_41_10 PM-3.png` | `public/images/about/web-development*.webp`        |
| `ChatGPT Image Dec 10, 2026, 01_41_12 PM-4.png` | `public/images/about/search-visibility*.webp`      |
| `ChatGPT Image Dec 10, 2026, 01_41_13 PM-5.png` | `public/images/about/agency-support*.webp`         |
| `ChatGPT Image Dec 10, 2026, 01_47_56 PM.png`   | `public/images/shared/project-cta-dartboard*.webp` |

All six sources are user-supplied conceptual illustrations. No external stock assets or catalogue component code were used. No replacement artwork was generated. The curved ribbon is clipped into the approved diagonal silhouette using CSS, as permitted by the brief. The dartboard's real alpha channel is preserved. Asset dimensions, SHA-256 hashes and output sizes are in the artwork manifest. The existing portrait is the only photographic person on the page; the other drawings are concepts, not evidence of delivered business outcomes.

Run asset preparation manually with `node scripts/about-artwork.mjs <directory-with-approved-originals>`. The Downloads directory is not required by the production build.

## Website-wide CTA migration

The canonical component now renders on **61 public routes**. The complete route list is [about-2-cta-routes.json](about-2-cta-routes.json), generated by fetching every canonical page and checking its actual server HTML. It covers the homepage, About, Services, Growth Engine, Work archive, all 20 project stories, all 11 service routes, blog/guides, all 13 insight articles, answers, case-study index, enquiry demo and testimonial pages.

Context is preserved through the component's existing-compatible props:

- Home: `/contact/?source=home`.
- Services: the existing enquiry URL with its source context.
- Growth: `/contact/#growth-enquiry`, `growth_cta_click`, `closing` placement and `growth_engine` WhatsApp context.
- Individual services and projects: their existing service/project query parameters.
- Insights: existing topic-specific WhatsApp message remains the primary action; contact details remain secondary. Its visual composition, artwork and button treatment use the same canonical component.

The global header CTA, contact/agency enquiry forms, booking links, planner/tool launch and download actions, project navigation and immersive corridor end-wall interaction are specialized and remain intact. Pages without an equivalent final project banner do not gain one. Homepage brief preparation still downloads a local file and sends nothing. No contact form was submitted as part of verification.

The old generic `.content-cta` styling was removed. Existing page callers retain a compatibility export, so future visual updates belong in one shared component and stylesheet.

## Responsive, accessibility and motion

Verified widths: **320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px**. All About artwork loads and there is no unintended horizontal overflow. The reference's portrait split becomes text, identity information and portrait on phones. Service cards stack with large image regions. The last tablet project card is centered. The banner keeps its full-width composition at desktop/tablet and places large dartboard artwork after the controls on phones.

The page has one H1, logical section headings, visible keyboard focus, meaningful image alternatives, decorative artwork hidden from assistive technology and real link cards without nested controls. Primary and secondary banner targets are at least 44px. Existing skip navigation and footer remain intact. Desktop/mobile WCAG A/AA axe checks on the About main content pass without violations.

Hero arrival uses brief transforms/opacity, with no continuous portrait motion. Existing one-time scroll reveals are reused. Card feedback scales artwork, without moving text or aggressive tilt. All motion has a reduced-motion fallback. No new motion dependency was added.

## SEO and truth boundaries

Canonical `/about/`, title/description, existing Open Graph asset, the AboutPage-to-Person relationship and breadcrumb graph remain connected. Biography anchors `#working-together`, `#independent-practice` and `#portfolio-proof` remain available. Verified social URLs, ElevateX identity, Pakistan base, Islamabad meetings by arrangement and worldwide remote work remain in readable HTML. The unverified "8+ years" reference claim was replaced with independent-builder/founder information. No ranking guarantee, invented office, credential or client outcome was added.

## Verification evidence

- Production build: **passed**, 75 generated static outputs / 69 canonical pages.
- TypeScript check: **passed**.
- New About/CTA browser suite: **8/8 groups passed**, including ten widths, 61 route banners, desktop/mobile preview switching, keyboard close/focus return, no-JavaScript biography/schema, contextual links, private brief download, axe checks and reduced motion. Mobile dialog proportions have an explicit regression assertion.
- Existing all-page SEO: **69 pages / 206 assets / zero failures**.
- Existing answer readiness: **69 pages / 350 fragment targets / 32 responsive checks / zero failures**.
- Existing Growth browser regression: **12/12 groups passed**.
- Existing Services browser regression: **9/9 groups passed**.
- Normal wheel-scroll verification: headings receive real hit tests and the complete final banner reveals on About, Services and Growth.
- Client runtime exceptions: **none** in the browser suites.

The new browser suite is included in `test:search-ci`. It can also run with `npm run test:about-overview` against the default static server at port 3018, or a `QA_BASE_URL` override. Production evidence is in `qa-output/about-2/production/`; Services evidence is in `qa-output/about-2/services-regression/`.

### Visual critique

ROUND 1

Seen in one second: a real independent builder, with concrete service and project evidence.
Idea: the authentic portrait and published work establish the person; the approved chess and dartboard assets express approach and next action.
Live thing: actual project screen previews and device switching, with direct story/live links.
Layout words by section: hero=portrait split / role=cinematic reverse split / services=editorial intro and image cards / approach=compact principles / work=real gallery / close=ivory illustrated banner.
Scores: design 7 · usability 7 · creativity 7 · content 8 → overall 7.1 before corrections.
Top three problems: desktop portrait hair was cropped; tablet service heading ran together; the unbroken mobile heading caused overflow. Corrected portrait containment, restored line breaks and confirmed widths in the next round.

ROUND 2

Seen in one second: coherent portrait, diagonal orange art and bold editorial hierarchy.
Idea and live thing: unchanged, tied to the actual person and work.
Layout words by section: the approved sequence remains intact.
Scores: design 8 · usability 8 · creativity 7 · content 8 → overall 7.8 reference-fit self-review, not an external jury score.
Top three refinements: raise supporting-card readability, normalize only grid image crops, and preserve the separate mobile-dialog aspect ratio. All addressed in the final release.

ROUND 3

The final browser checks find no critical layout, accessibility or interaction issue. Reference-fit self-review remains 7.8. There is no independently randomized art direction or seed: the supplied screenshot is the design specification.

Taste's final inspector reports **0 FAIL / 7 WARN with documented reference exceptions**. Its raw lint still flags the explicitly required gradients/masks, eyebrow labels, check glyphs and hairlines. Three-line headings, accent italics, warm ivory banner and outlined cards are retained because the user locked those devices. Navigation glow/blur, small preview-bar/footer labels and the existing intro also remain by request. A strict unmodified house-style rubric would cap this design at 6.5 for those approved devices; it is not a reason to override the user's reference.

The inspector's first-fold pictures include the preserved intro, and its fast smooth-scroll sampling repeats a desktop project view. Its early-title/covered-text and final-gap/pin warnings are therefore not used as evidence of actual content loss. Separate normal-wheel checks verify visible headings and banner reveals; unobstructed production screenshots are the layout evidence. The remaining style warnings are the required italic emphasis/ivory surface, preserved global chrome, varied caption sizes, and absence of unrequested video. No field Core Web Vitals or ranking result is claimed.

## Preview and delivery

Use `npm run build`, then `npm start` for the static production export. `PORT=3018` selects the port used above. The verified isolated release directory is `D:\Hamid\hamid portfolio\growth-2-release`; unrelated in-progress timeline edits in the main checkout were excluded.

Desktop, tablet and mobile screenshots are saved as `qa-output/about-2/production/about-1440.png`, `about-768.png` and `about-390.png`; hero and banner crops are beside them. Normal-motion images are `normal-about.png`, `normal-services.png` and `normal-growth.png` in the same folder. The complete route inventory and asset manifest are committed with this report.

No known critical regression remains. The established intro and longer mobile layout are intentional; the page preserves required biography and portfolio transparency. Publication status is verified separately against the deployment for the release commit.
