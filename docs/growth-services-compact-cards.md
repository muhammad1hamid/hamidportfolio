# Growth and Services card polish

10 December 2026. A focused revision of the published pages following the owner's request to make the Growth cards poster-height, move their copy into an expandable panel, soften artwork edges and match the homepage FAQ.

## Direction and scope

- **Product:** Hamid's website, search and automation services for businesses considering a project.
- **Character:** Considered, direct, material.
- **World:** The existing charcoal studio, orange navigation accents, cobalt chess pieces and lime measurement blocks.
- **Moments:** The five supplied conceptual posters and the four existing Services object compositions.
- **Signature:** The existing circular diagonal arrow becomes the bottom-right disclosure cue on every Growth poster.

The work uses Unslop in polish mode, Taste's single-section exception (no new direction draw), and Awwwards Sections' image-gallery and accordion principles. The approved hero, navigation, typefaces, palette, section sequence and real content are retained. The owner's explicit compact-card and fade instructions take precedence over generic skill prohibitions on image grids or neutral image masks. No new image or dependency is required.

Unslop method attribution: [Damir Sokolovsky / @heydamir](https://heydamir.design/unslop), CC BY 4.0. No skill source or story video is copied into the website.

## Audit and page read

The visitor needs to understand the service, inspect its scope and reach the existing contact form. The main objections are unclear scope, difficulty choosing a starting point and uncertainty about evidence. Existing scopes, the deterministic diagnostic and the factual demo links answer these in the current order.

The actionable defects were duplicated poster/HTML copy producing tall closed cards; a separate footer action adding more height; an asymmetric Measurement composition with a hard join; Services artwork fading on only some edges; and a Growth FAQ constrained inside two width wrappers and overriding the shared homepage styles.

Subject inventory: Hamid's wordmark and asterisk, the existing Manrope/Instrument Serif pairing, charcoal studio surface, orange arrow, cobalt king, ivory answer tile, blue business profile, orange conversion maze, lime measurement blocks, service object artwork, Islamabad service information and actual self-directed portfolio examples.

Argument and section sequence remain: visibility problem → five visual scopes → customer journey → diagnostic → practical deliverables → actual interface evidence → business/local context → shared FAQ → resources/contact. This revision changes the cards and FAQ inside that sequence.

## Implementation

Growth uses native grouped `details` with the complete poster as its `summary`. A 48px circular arrow sits 12–16px inside the bottom-right corner. The original service heading, description, review items, prerequisites, output and contact link appear in the expanded panel and remain in initial HTML. Keyboard activation, no-JavaScript behavior, stable IDs, contact context and consent-at-activation tracking survive. Direct workstream fragments open the matching panel.

The fifth poster now uses the same natural proportions and width as its siblings, centered in the last desktop row. This removes the split and avoids making a full-width 16:9 image twice as tall. All five stack at narrow widths.

Growth poster masks are restrained at the outer edges. Services object images use one consistent two-axis mask, covering the left/top join and the right/bottom edges without changing the hero. These are neutral alpha treatments, not added colored lighting. The existing image files, original aspect ratios, intrinsic dimensions, responsive candidates and lazy loading remain.

The Growth FAQ no longer sits in the content-width container. It reuses the homepage surface and desktop spacing through the shared component; Growth's general heading/body rules exclude the FAQ so the shared typography can apply. Its eight answers, accessibility behavior and tracking context remain unchanged. Other FAQ contexts are untouched.

## Verification

The isolated production build and TypeScript passed for all 75 routes. Twelve Growth check groups and nine Services check groups passed. They include keyboard/Space/Enter activation, one-open grouping, all five diagnostic choices, consent timing, mobile taps, no-JavaScript scopes, responsive image delivery, original SEO metadata/fragments, expanded desktop/mobile axe checks and no runtime exceptions. The Growth layout checks now assert that closed cards end at the image edge, the corner target is at least 44px, the fifth card is centered, and the FAQ matches the homepage's computed background, heading size and inner padding at desktop and phone widths.

| Viewport | Previous first four cards | Compact first four cards | Measurement before → after |
| -------- | ------------------------- | ------------------------ | -------------------------- |
| 1440px   | 582px each                | 351px each               | 465px → 351px              |
| 390px    | 410–436px                 | 198px each               | 413px → 198px              |

Card heights include the border and are rounded to whole pixels. Every original poster keeps its complete 1672:941 composition. The FAQ reaches x=0 and the full viewport width at all ten tested widths, 320–1920px. No horizontal overflow was recorded. No new performance or search-ranking result is claimed.

Taste's initial unmodified inspector captured the existing first-visit intro and could not advance its synthetic desktop scroll through the smooth-scroll controller. Its reports also flag existing approved brand choices such as the three-line hero, asterisk, rules, mixed serif emphasis and small metadata. These reports are retained, not presented as passing. The focused browser suite uses the actual page and separately checks keyboard, touch, reduced motion, initial HTML and real layout geometry. The polish does not expand into a redesign of the approved hero or unrelated sections to satisfy generic house rules.

The subsequent Taste run uses a local adapter that sends real wheel input and visits as a returning reader. It does not change website CSS, visibility, content or motion preference. Its remaining `covered-text` flag was traced to the inspector temporarily forcing `pointer-events:auto` on the opacity-zero `origin-route-veil`. An independent native hit-test reaches the actual heading on both pages; the instrumented test instead reaches that fully transparent layer. This proof is saved in `qa-output/compact-cards/taste-hit-proof.json`. The raw report and style-lint findings remain available, with existing brand conventions explicitly documented as exceptions.

## Final visual critique

ROUND 2

Seen in one second: the cobalt king, followed by a compact gallery of the supplied advertising posters.

Idea (one sentence): Hamid's five conceptual posters become the service index; each corner arrow opens its real scope.

Live thing: grouped scope disclosures, the existing five-choice diagnostic and the original Services category controls.

Layout words by section: hero=split / problem=editorial / workstreams=poster gallery / journey=flow / diagnostic=chooser / deliverables=rows / evidence=list / local=editorial / FAQ=full-width split / close=band.

Scores: design 7.5 · usability 8 · creativity 6.8 · content 7.5 → overall 6.5 under the strict Taste house-style cap (weighted score 7.51 before that cap). This is an internal critique, not an external award or user-study result.

Caps applied: approved serif emphasis, tracked labels and rules remain part of the existing brand. The transparent-layer detector finding is a tool limitation verified separately, not a concealed overlap.

Top three problems, each with the screenshot and correction:

1. `before-growth/desktop-page-01.jpg`: duplicate copy and footer controls made every poster into a tall tile. The copy now appears only in the native expanded panel.
2. Previous Measurement card: the split showed the poster as an inset rectangular asset. The fifth complete poster is centered at the same width and aspect ratio as its siblings, with restrained edge blending.
3. Previous inset Growth FAQ: nested width rules separated it from the homepage system. It now uses the full viewport and the shared homepage typography, surface and spacing.

No found stock image, bundled photograph, sample business claim, new footage or generated replacement is introduced. All nine card compositions use the existing supplied artwork. Publication evidence and the final screenshot links are recorded in the release report after deployment.
