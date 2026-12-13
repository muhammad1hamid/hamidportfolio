# Homepage services reference extraction

Approved source is the supplied 1448 × 1086 section mockup. This is one desktop section, with a header, four service cards and a footer link. All lettering is readable. The ZIP supplies feathered artwork crops with alpha. The reference governs the implementation.

| Layer | Reference measurements and implementation |
|---|---|
| Grid | Header starts near x80, cards near x48 and x738. Equal cards about 666 × 309, 24px vertical and horizontal gaps. Reuse the site's 1280px content width and gutters, scale card proportions to the available container. |
| Type | Use existing Manrope for the bold first heading, titles and body. Existing Instrument Serif italic for the second heading line. Heading about 68px and tight line height. Card titles about 38px, eyebrows 16px, body about 21px in the large reference. Scale to about 34px and 18px at the actual site card width. |
| Color | Background near #101112, matte card near #191a1b, neutral border near #555452. Ivory #f4e9da title and #d2cbc2 body. Orange marker and footer from the reference near #ff7800. Existing site accent remains the control state. Blue is confined to the source art. |
| Space | About 36px card inset in reference, 12px eyebrow/title gap, 12px title/body gap, 48px header/grid gap and 36px grid/footer gap. Arrow about 50px with 22px inset. |
| Components | One semantic H2, a list of four single-link cards with H3 titles, decorative artwork, outlined circle and SVG arrow. No nested controls, cropped copy or image lettering. H uses the existing geometry with a matte material and the supplied static fallback. |
| Atmosphere | Local object lighting and shadows already exist in the crops. No new scene glow, noise overlay, glass or colorful surface. Use natural alpha compositing and a slight edge mask only if a seam remains. |
| Responsive and motion | Two landscape columns on desktop, two portrait columns where readable on mobile, one landscape column on narrow screens. All four remain visible. A fine pointer can scale artwork 1.025 and fill the arrow. Reuse scroll reveal. Reduced motion removes transitions and uses the H still. |

The source artwork is 317–379px wide, about 14–20KB per service WebP. Display it at card size and retain all focal objects. It cannot promise high-density full-resolution render quality on a large monitor.

## Implementation and verification

The existing section remains in `components/sections/Capabilities.tsx` after Selected Work. It now uses `Capabilities.module.css`, the shared `servicePillars` catalogue, `ResponsiveImage`, `Arrow` and the existing `ChromeMark`. The former mobile carousel is no longer rendered by this section. Its source remains available for other reuse.

## Files and assets

| File | Change |
|---|---|
| components/sections/Capabilities.tsx | One server-rendered heading, exact introduction, four cards and directory link at every width. Each whole card is one named link with a description. |
| components/sections/Capabilities.module.css | Scoped matte surfaces, ivory editorial type, feathered artwork, adaptive grid, focus outlines and fine-pointer hover states. |
| components/hero/ChromeMark.tsx | Existing H geometry uses a warm nonmetallic material, softer lighting and a small procedural relief texture. The supplied H image covers reduced motion, no JavaScript and WebGL unavailability. |
| scripts/qa-capabilities.mjs | Replaces carousel-specific tests with layout, semantic links, artwork, focus, touch, zoom, no-JavaScript and accessibility checks. |
| scripts/qa-discovery.mjs | The existing Growth journey starts by clicking the visible Growth card. Analytics assertions remain. |
| public/images/services/editorial/*.webp | The five supplied WebP files, extracted unchanged from the ZIP. |
| docs/design/home-services-editorial.md | Reference measurements, decisions and verification evidence. |

| Artwork | Native size | Bytes |
|---|---|---:|
| web-experiences.webp | 374 × 301 | 20,220 |
| growth-engine.webp | 379 × 302 | 13,872 |
| smart-systems.webp | 317 × 309 | 17,498 |
| ai-conversations.webp | 370 × 309 | 19,316 |
| hamid-monogram.webp | 365 × 226 | 10,798 |

No PNG masters or full reference composite are shipped. The four service images total 70,906 bytes. All five total 81,704 bytes. Explicit width and height, async decoding and lazy loading reuse the current image component. Empty alt and aria-hidden avoid announcing illustrations that repeat the nearby text. Assets have no preload and no duplicate requests in the recorded desktop and phone sessions.

## Layout and interaction

The header uses the existing Manrope and Instrument Serif fonts. Its first line is bold and second line italic, both ivory. Two equal landscape columns remain from tablet through desktop. At 1440px the cards measured about 623 × 288px, with 22px gaps and 28px radii. Tablet cards allow extra height for their text. The actual site retains its 1280px content maximum.

At 390px two portrait columns measure about 166 × 362px. Below 380px a single column gives long names and complete descriptions room. Those cards measured 280 × 260px at 320px. Enlarged text can cause the two-column layout to become one column. Artwork flows after text in the portrait layout, preserving separation as copy grows. The corner arrow remains a decorative part of the whole-card link.

A fine pointer changes the border and circular arrow to the site accent and scales artwork 1.025 with a 3px lift. The card itself stays still. Focus has an outline outside the card. Touch uses normal anchor navigation. Reduced motion removes those transitions and the animated H. The existing section reveal system handles the heading, cards and footer without hiding initial HTML.

| Service | Preserved destination |
|---|---|
| Web Experiences | /web-development/ |
| Growth Engine | /growth/ |
| Smart Systems | /services/#smart-systems |
| AI Conversations | /services/#ai-conversations |
| Explore all services | /services/ |

No page metadata, canonical rules, robots policy, route registry, enquiry integration, navigation or footer was changed. Shared data still provides the exact approved card names, eyebrows and descriptions. The older unused carousel code does not enter this section’s component tree.

## Rendered reference comparison

The supplied reference and the rendered desktop, laptop, tablet and phone captures were visually reviewed. The following checks passed at the intended site scale.

| Category | Result |
|---|---|
| Layout | Correct section order, left header, upper-right H, equal desktop grid and left footer action. Site container preserved. |
| Typography | Existing local fonts loaded, bold sans first line, italic serif second line, readable complete card titles and body. |
| Colors | Near-black background, charcoal surface, ivory copy, graphite border, orange markers and footer. |
| Components | Rounded landscape cards, one outlined circular arrow per card, artwork anchored on the right. No nested controls. |
| Spacing | Consistent card inset, 22px desktop grid gap and controlled header-to-grid spacing. Responsive rules preserve the copy. |
| Atmosphere | Supplied matte objects retain their local shadows. Edge masking blends the top of the crops. No new glow, glass or background texture. |
| Interaction | Restrained hover, visible focus, touch navigation, back navigation, reduced motion and 200% root text size tested. |

This is a faithful implementation within the existing site container. The reference is a desktop-only image. Mobile layout and scaled tablet proportions follow the written brief. The extracted crops contain scene backgrounds and modest-resolution source material. They may appear softer on a high-density display. No alternative imagery or image generation was used.

## Browser evidence

The isolated candidate is in the sibling `services-editorial-preview` checkout, built from commit `9f58638` plus the files above. Separate process timeline edits and process assets stay outside this build.

Optimized preview is available locally at http://127.0.0.1:3032/#services while the local server is running. Production screenshots are under `../services-editorial-preview/qa-output/services-editorial/`.

- section-1440.png, section-1280.png, section-820.png, section-390.png and section-320.png cover the full section.
- text-zoom-390.png records enlarged text reflow.
- hover.png records pointer feedback.
- results.json records all 11 viewport layouts and runtime checks.

The fixed global navigation and mobile contact control are hidden only for the cropped comparison screenshots. They remain functional in the page and the full homepage browser suite.

## Performance observations

A small local comparison loaded the old and candidate production exports in fresh Chrome contexts at 390 and 1440px, with reduced motion, external requests blocked, and a short observation before and after scrolling to Services. It is a diagnostic sample rather than a field performance score.

| Width | Baseline JS bytes | Candidate JS bytes | Baseline resource transfer | Candidate resource transfer |
|---|---:|---:|---:|---:|
| 390 | 335,449 | 341,976 | 1,013,928 | 993,003 |
| 1440 | 358,644 | 344,906 | 1,141,518 | 1,209,723 |

Resource transfer includes same-origin image, script, stylesheet and prefetch activity after the scroll. The desktop total grew by roughly 68KB, reflecting the supplied artwork. Each of the five assets was requested once. The short observed CLS sums were equal across before and after, about 0.00009 on mobile and 0.00222 on desktop. Runtime errors were empty. Timing varied during local testing, and the initial mobile baseline did not produce a comparable LCP within the short window. No LCP, INP, Lighthouse or real-user speed improvement is claimed. Raw observations are in `qa-output/services-editorial/performance.json`.

## Verification

- Production build and TypeScript passed in the isolated checkout.
- `node scripts/qa-capabilities.mjs` passed at 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440 and 1920px. Four scoped WCAG A/AA scans had no violations. All artwork loaded, text stayed visible, and no horizontal overflow was observed.
- `npm run test:browser` passed 43 checks.
- `npm run test:discovery` passed seven groups and 20 demo cases.
- A read-only UI review with 21st reported zero errors and warnings. The informational color suggestions were retained as scoped tokens to match the approved palette.
- There is no registered lint command. Existing dependencies and deployment configuration were preserved.
- Initial browser fixture errors came from attempts to use session storage in opaque provider frames. The test initialization now guards that access. The production card suite then passed without runtime errors.
- `npm run test:search-ci` passed. Its checks covered 75 pages and 226 assets, all 75 initial/rendered comparisons, image discovery, search policy, 18 search UX groups, 404 linked fragments, responsive answers, Growth and About. There were no failed checks. The existing Work opening warning remains because the interactive archive changes its initial text after hydration.
- After the final animated-H material refinement, the production build, TypeScript and affected card checks passed again. Console errors from same-origin code and failed artwork responses were empty. The final log paths are `services-final-build.log`, `services-final-types.log` and `services-final-cards.log` inside the isolated checkout. An unresponsive final browser attempt was stopped and rerun with progress output. All checks completed on the rerun.

The owner authorized a GitHub push after implementation and review. Production deployment has not been verified.
